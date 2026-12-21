'use strict';

const $ = (id) => document.getElementById(id);

// Sempre textContent: os dados podem vir de contribuições externas.
function el(tag, props = {}, ...filhos) {
  const no = Object.assign(document.createElement(tag), props);
  no.append(...filhos.filter(Boolean));
  return no;
}
const link = (href, texto, classe = 'botao') =>
  el('a', { href, textContent: texto, className: classe, target: href.startsWith('tel:') ? '_self' : '_blank', rel: 'noopener' });
const normalizar = (t) => (t || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const dataBR = (iso) => iso.split('-').reverse().join('/');

// Palavras simples para cada categoria.
const NECESSIDADES = {
  'saude': ['🏥', 'Saúde'],
  'educacao': ['🏫', 'Escola e creche'],
  'assistencia-social': ['🤝', 'CRAS e ajuda social'],
  'servicos-publicos': ['📄', 'Documentos e serviços'],
  'cultura-lazer': ['⚽', 'Praça, cultura e esporte'],
  'seguranca': ['🛡️', 'Segurança'],
};
const CORES_AREA = { 'boa-vista': '#e66100', 'casa-branca': '#1a85ff', 'centro': '#d41159', 'gardenia-azul': '#5d3a9b', 'palmeiras': '#117733' };

const mapa = L.map('mapa').setView([-23.58, -46.31], 11);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(mapa);
const camadaRelevo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
  maxZoom: 17,
  subdomains: 'abc',
  attribution: 'Relevo: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (SRTM) · &copy; OpenStreetMap',
});
let relevoAtivo = false;
mapa.createPane('areas').style.zIndex = 350; // abaixo dos pontos
const camadaPontos = L.layerGroup().addTo(mapa);
let camadaAreas;
let marcadorEu;

let categorias = [];
let equipamentos = [];
let territorios;
let eu = null;
const estado = { categoria: null, tipo: null, termo: '' };

async function carregar(caminho) {
  const r = await fetch(caminho, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  return r.json();
}

const categoriaDe = (id) => categorias.find((c) => c.id === id);
const territorioDe = (id) => territorios.territorios.find((t) => t.id === id);
const cras = (id) => equipamentos.find((e) => e.properties.id === `cras-${id}`);

function distancia(e) {
  if (!eu || !e.geometry) return Infinity;
  const [lon, lat] = e.geometry.coordinates;
  return mapa.distance(eu, [lat, lon]);
}

/* ---------- rotas e telefone ---------- */

function telefoneDe(texto) {
  if (texto === '192') return { href: 'tel:192', mostrar: '192' };
  if (/^0800/.test(texto || '')) return { href: `tel:${texto.replace(/\D/g, '')}`, mostrar: texto };
  const m = /(?:\(?(\d{2})\)?\s*)?(?<!\d)(\d{4,5})[-\s]?(\d{4})(?!\d)/.exec(texto || '');
  if (!m || (m[2].length === 5 && m[2][0] !== '9')) return null;
  const ddd = m[1] || '11';
  return { href: `tel:+55${ddd}${m[2]}${m[3]}`, mostrar: `(${ddd}) ${m[2]}-${m[3]}` };
}

// Posição aproximada ou ausente: manda o endereço escrito para o aplicativo.
// Sem ponto e ainda por confirmar: não mandar ninguém a um endereço que pode estar errado.
const enderecoIncerto = (e) => !e.geometry && e.properties.status === 'pendente';

function destinoDe(e) {
  const p = e.properties;
  if (enderecoIncerto(e)) return null;
  if ((!e.geometry || p.posicao_aproximada) && p.endereco) {
    return { texto: `${p.endereco}, ${p.bairro ? `${p.bairro}, ` : ''}Suzano - SP` };
  }
  if (!e.geometry) return null;
  const [lon, lat] = e.geometry.coordinates;
  return { coord: `${lat},${lon}` };
}

function botoesDeRota(e) {
  const d = destinoDe(e);
  if (!d) return null;
  const alvo = encodeURIComponent(d.coord || d.texto);
  const apps = el('div', { className: 'apps' },
    link(`https://www.google.com/maps/dir/?api=1&destination=${alvo}`, 'Google Maps', 'botao secundario'),
    link(d.coord ? `https://waze.com/ul?ll=${alvo}&navigate=yes` : `https://waze.com/ul?q=${alvo}&navigate=yes`, 'Waze', 'botao secundario'),
    link(`https://maps.apple.com/?daddr=${alvo}`, 'Mapas (iPhone)', 'botao secundario'));
  apps.hidden = true;
  const abrir = el('button', { type: 'button', textContent: '🧭 Como chegar' });
  abrir.setAttribute('aria-expanded', 'false');
  abrir.addEventListener('click', () => {
    apps.hidden = !apps.hidden;
    abrir.setAttribute('aria-expanded', String(!apps.hidden));
  });
  return [abrir, apps];
}

/* ---------- ficha ---------- */

function mostrarFicha(e) {
  const ficha = $('ficha');
  window.speechSynthesis?.cancel();
  ficha.hidden = !e;
  if (!e) return ficha.replaceChildren();

  const p = e.properties;
  const tel = telefoneDe(p.telefone);
  const area = territorioDe(p.territorio_cras);
  const rota = botoesDeRota(e);
  const acoes = el('div', { className: 'acoes' }, ...(rota || []), tel && link(tel.href, `📞 Ligar ${tel.mostrar}`));

  const alerta = enderecoIncerto(e) ? 'Endereço ainda não confirmado. Confirme antes de ir.' : '';
  const frase = [p.nome, alerta, p.endereco ? `Endereço: ${p.endereco}` : '', p.bairro ? `Bairro: ${p.bairro}` : '',
    tel ? `Telefone: ${tel.mostrar}` : '', p.horario ? `Horário: ${p.horario}` : ''].filter(Boolean).join('. ');
  let ouvir = null;
  if (window.speechSynthesis) {
    ouvir = el('button', { type: 'button', className: 'secundario', textContent: '🔊 Ouvir' });
    ouvir.addEventListener('click', () => {
      speechSynthesis.cancel();
      speechSynthesis.speak(Object.assign(new SpeechSynthesisUtterance(frase), { lang: 'pt-BR' }));
    });
  }

  // Só o que a pessoa precisa saber fica à vista; notas técnicas vão em “Mais detalhes”.
  const avisoSimples = ['Acolhimento', 'SAMU', 'Poupatempo'].includes(p.subcategoria) && p.observacao;
  const dl = el('dl');
  const linha = (rotulo, valor) => valor && dl.append(el('dt', { textContent: rotulo }), el('dd', {}, valor));
  linha('Tipo', p.subcategoria);
  linha('Observação', !avisoSimples && p.observacao);
  linha('Serviços', p.servicos.join(', '));
  linha('CRAS da região', area && (p.subcategoria === 'CRAS' ? `CRAS ${area.nome}` : `CRAS ${area.nome} (calculado pela posição no mapa)`));
  linha('Telefone como está na fonte', p.telefone);
  linha('Fonte', el('a', { href: /^https:\/\//.test(p.fonte.url) ? p.fonte.url : '#', textContent: p.fonte.nome, target: '_blank', rel: 'noopener' }));
  linha('Consultado em', dataBR(p.data_consulta));
  linha('Situação do dado', p.status);
  linha('Posição no mapa', e.geometry ? p.coordenada_precisao : 'Sem ponto no mapa');

  const fechar = el('button', { type: 'button', className: 'secundario', textContent: '✖ Fechar' });
  fechar.addEventListener('click', () => { mostrarFicha(null); $(estado.categoria || estado.termo ? 'titulo' : 'painel').focus(); });

  ficha.replaceChildren(...[
    fechar,
    el('h3', { textContent: p.nome }),
    p.subcategoria !== 'SAMU' && el('p', { textContent: p.endereco ? `📌 ${p.endereco}${p.bairro ? ` – ${p.bairro}` : ''}` : '📌 Endereço não publicado' }),
    p.horario && el('p', { textContent: `🕒 ${p.horario}` }),
    alerta && el('p', {}, el('strong', { textContent: `⚠️ ${alerta}` })),
    avisoSimples && el('p', { textContent: p.observacao }),
    acoes,
    ouvir,
    el('details', {}, el('summary', { textContent: 'Mais detalhes' }), dl),
  ].filter(Boolean));
  if (e.geometry) {
    const [lon, lat] = e.geometry.coordinates;
    mapa.setView([lat, lon], Math.max(mapa.getZoom(), 15));
  }
  ficha.scrollIntoView({ block: 'start' });
  ficha.focus({ preventScroll: true });
}

/* ---------- lista e mapa ---------- */

function selecionados() {
  const termo = normalizar(estado.termo);
  if (!estado.categoria && !termo) return [];
  return equipamentos.filter(({ properties: p }) => {
    if (estado.categoria && p.categoria !== estado.categoria) return false;
    if (estado.tipo && p.subcategoria !== estado.tipo) return false;
    if (!termo) return true;
    return normalizar([p.nome, p.subcategoria, p.endereco, p.bairro, categoriaDe(p.categoria)?.nome,
      NECESSIDADES[p.categoria]?.[1], ...p.servicos].join(' ')).includes(termo);
  });
}

function desenharPontos(lista) {
  camadaPontos.clearLayers();
  lista.filter((e) => e.geometry).forEach((e) => {
    const p = e.properties;
    const [lon, lat] = e.geometry.coordinates;
    L.circleMarker([lat, lon], { radius: 10, color: '#fff', weight: 3, fillColor: categoriaDe(p.categoria).cor, fillOpacity: 1, bubblingMouseEvents: false })
      .bindTooltip(el('span', { textContent: p.nome }))
      .on('click', () => mostrarFicha(e))
      .addTo(camadaPontos);
  });
}

function atualizar() {
  const emResultados = Boolean(estado.categoria || estado.termo);
  $('inicio').hidden = emResultados;
  $('resultados').hidden = !emResultados;
  mostrarFicha(null);
  if (!emResultados) return desenharPontos(equipamentos.filter((e) => e.properties.subcategoria === 'CRAS'));

  const lista = selecionados();
  // CRAS primeiro; depois por distância (se conhecida) e nome.
  lista.sort((a, b) => (distancia(a) - distancia(b) || 0)
    || (b.properties.subcategoria === 'CRAS') - (a.properties.subcategoria === 'CRAS')
    || a.properties.nome.localeCompare(b.properties.nome, 'pt-BR'));

  $('titulo').textContent = estado.categoria ? NECESSIDADES[estado.categoria][1] : `Busca: ${estado.termo}`;
  const tipos = estado.categoria
    ? [...new Set(equipamentos.filter((e) => e.properties.categoria === estado.categoria).map((e) => e.properties.subcategoria))]
    : [];
  $('tipos').replaceChildren(...(tipos.length > 1 ? [null, ...tipos] : []).map((t) => {
    const b = el('button', { type: 'button', textContent: t || 'Todos' });
    b.setAttribute('aria-pressed', String(estado.tipo === t));
    b.addEventListener('click', () => { estado.tipo = t; atualizar(); });
    return b;
  }));

  $('contagem').textContent = lista.length
    ? `${lista.length} ${lista.length === 1 ? 'lugar encontrado' : 'lugares encontrados'}. Toque em um para ver.`
    : 'Nada encontrado. Tente outra palavra.';
  $('lista').replaceChildren(...lista.map((e) => {
    const p = e.properties;
    const d = distancia(e);
    const longe = d === Infinity ? '' : ` • a ${d < 1000 ? `${Math.round(d / 10) * 10} m` : `${(d / 1000).toFixed(1).replace('.', ',')} km`} em linha reta`;
    const b = el('button', { type: 'button' },
      el('strong', { textContent: p.nome }),
      el('small', { textContent: `${p.endereco || 'Endereço não publicado'}${longe}` }));
    b.style.borderLeftColor = categoriaDe(p.categoria).cor;
    b.addEventListener('click', () => mostrarFicha(e));
    return el('li', {}, b);
  }));
  desenharPontos(lista);
}

function escolher(categoria, termo = '') {
  Object.assign(estado, { categoria, termo, tipo: null });
  atualizar();
  if (categoria === 'assistencia-social') $('legenda').open = window.innerWidth > 760;
  if (categoria || termo) $('titulo').focus();
}

function pedirLocalizacao() {
  const botao = $('perto');
  if (!navigator.geolocation) return void ($('contagem').textContent = 'Este aparelho não informa a localização.');
  botao.textContent = '📍 Procurando…';
  navigator.geolocation.getCurrentPosition((pos) => {
    // A localização fica só no aparelho: nada é enviado.
    eu = [pos.coords.latitude, pos.coords.longitude];
    marcadorEu?.remove();
    marcadorEu = L.circleMarker(eu, { radius: 8, color: '#000', weight: 3, fillColor: '#ffd400', fillOpacity: 1 }).bindTooltip('Você está aqui').addTo(mapa);
    botao.textContent = '📍 Mostrando os mais perto';
    atualizar();
    mapa.setView(eu, 14);
  }, () => {
    botao.textContent = '📍 Mostrar os mais perto de mim';
    $('contagem').textContent = 'Não foi possível saber onde você está. Escreva o nome do seu bairro na busca.';
  }, { timeout: 10000 });
}

/* ---------- áreas dos CRAS ---------- */

function blocoCras(id, abertura) {
  const t = territorioDe(id);
  const ver = el('button', { type: 'button', textContent: `Ver o CRAS ${t.nome}` });
  ver.addEventListener('click', () => mostrarFicha(cras(id)));
  return el('div', {}, el('p', {}, `${abertura} `, el('strong', { textContent: `CRAS ${t.nome}` }), '.'), ver);
}

function montarAreas(limites) {
  camadaAreas = L.geoJSON(limites, {
    pane: 'areas',
    style: (f) => ({ color: CORES_AREA[f.properties.id], weight: 3, fillColor: CORES_AREA[f.properties.id], fillOpacity: 0.18 }),
    onEachFeature: (f, camada) => {
      const id = f.properties.id;
      camada.bindTooltip(`CRAS ${territorioDe(id).nome}`, { sticky: true, className: 'rotulo-area' });
      camada.on('click', (ev) => {
        const balao = blocoCras(id, 'Aqui o atendimento é pelo');
        L.popup().setLatLng(ev.latlng).setContent(balao).openOn(mapa);
      });
    },
  }).addTo(mapa);

  $('cores').replaceChildren(...territorios.territorios.map((t) => {
    const cor = el('span', { className: 'cor' });
    cor.style.background = CORES_AREA[t.id];
    const b = el('button', { type: 'button' }, cor, `CRAS ${t.nome}`);
    b.addEventListener('click', () => {
      camadaAreas.eachLayer((c) => c.feature.properties.id === t.id && mapa.fitBounds(c.getBounds()));
      mostrarFicha(cras(t.id));
    });
    return el('li', {}, b);
  }));
  $('ver-areas').addEventListener('change', (ev) => (ev.target.checked ? camadaAreas.addTo(mapa) : camadaAreas.remove()));
  $('legenda').hidden = false;
  $('legenda').open = window.innerWidth > 760;
}

async function iniciar() {
  const [cats, pontos, terr, limites] = await Promise.all([
    carregar('data/categorias.json'),
    carregar('data/equipamentos.geojson'),
    carregar('data/territorios.json'),
    carregar('data/territorios-limites.geojson'),
  ]);
  categorias = cats;
  equipamentos = pontos.features;
  territorios = terr;

  montarAreas(limites);
  mapa.fitBounds(camadaAreas.getBounds());

  $('botoes').append(...categorias.map((c) => {
    const [icone, nome] = NECESSIDADES[c.id];
    const b = el('button', { type: 'button' }, el('span', { className: 'icone', textContent: icone, ariaHidden: 'true' }), nome);
    b.style.borderColor = c.cor;
    b.addEventListener('click', () => escolher(c.id));
    return b;
  }));

  const bairros = territorios.territorios.flatMap((t) => t.bairros.map((b) => [b.nome, t.id])).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  $('bairro').append(...bairros.map(([nome, id]) => el('option', { value: id, textContent: nome })));
  $('bairro').addEventListener('change', (ev) => {
    const id = ev.target.value;
    if (!id) return $('resposta').replaceChildren();
    $('resposta').replaceChildren(blocoCras(id, 'Seu bairro é atendido pelo'));
    camadaAreas.eachLayer((c) => c.feature.properties.id === id && mapa.fitBounds(c.getBounds()));
  });

  $('formulario').addEventListener('submit', (ev) => { ev.preventDefault(); const t = $('busca').value.trim(); if (t) escolher(null, t); });
  $('voltar').addEventListener('click', () => { $('busca').value = ''; escolher(null); mapa.fitBounds(camadaAreas.getBounds()); });
  $('perto').addEventListener('click', pedirLocalizacao);
  $('relevo').addEventListener('click', (ev) => {
    relevoAtivo = !relevoAtivo;
    if (relevoAtivo) camadaRelevo.addTo(mapa);
    else camadaRelevo.remove();
    ev.currentTarget.setAttribute('aria-pressed', String(relevoAtivo));
    ev.currentTarget.textContent = relevoAtivo ? '🗺️ Ver ruas' : '⛰️ Ver relevo';
    $('estado-relevo').textContent = relevoAtivo ? 'Relevo sombreado (2D)' : 'Mapa de ruas';
  });
  $('letra').addEventListener('click', (ev) => {
    const ligado = document.documentElement.classList.toggle('grande');
    ev.target.setAttribute('aria-pressed', String(ligado));
    ev.target.textContent = ligado ? 'Letra normal' : 'Letra maior';
    mapa.invalidateSize();
  });

  $('aviso').hidden = true;
  atualizar();
}

iniciar().catch((erro) => {
  console.error(erro);
  $('aviso').textContent = 'Não foi possível carregar. Recarregue a página.';
});

