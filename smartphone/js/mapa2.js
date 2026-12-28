'use strict';

const $ = (id) => document.getElementById(id);

// Sempre textContent: os dados podem vir de contribuições externas.
function el(tag, props = {}, ...filhos) {
  const no = Object.assign(document.createElement(tag), props);
  no.append(...filhos.filter(Boolean));
  return no;
}

// Ícones desenhados para este projeto (traços simples em uma grade 24x24).
const ICONES = {
  'saude': 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  'educacao': 'M2 9l10-5 10 5-10 5zM6 11.5V17c3 3 9 3 12 0v-5.5M22 9v6',
  'assistencia-social': 'M3 11l9-8 9 8M5 10v11h14V10M12 18l-3-3a2 2 0 013-3 2 2 0 013 3z',
  'servicos-publicos': 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',
  'cultura-lazer': 'M12 3a6 6 0 00-4 10c1 1 2 2 4 2s3-1 4-2a6 6 0 00-4-10zM12 15v6M8 21h8',
  'seguranca': 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z',
  'locais-em-verificacao': 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  busca: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',
  local: 'M12 21s7-6 7-12a7 7 0 00-14 0c0 6 7 12 7 12zM12 7a2 2 0 100 4 2 2 0 000-4z',
  rota: 'M3 11l18-8-8 18-2-8z',
  telefone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4a2 2 0 01-2 2C10 21 3 14 3 5a2 2 0 012-2z',
  som: 'M4 9v6h4l5 4V5L8 9zM16 9c2 1.5 2 4.500 0 6M19 6c4 3 4 9 0 12',
  voltar: 'M20 12H4M10 6l-6 6 6 6',
  relogio: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  relevo: 'M2 19l7-12 4 7 3-4 6 9z',
};
function icone(nome) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'icone');
  svg.setAttribute('aria-hidden', 'true');
  const traco = document.createElementNS(ns, 'path');
  traco.setAttribute('d', ICONES[nome]);
  svg.append(traco);
  return svg;
}
const comIcone = (botao, nome, texto) => (botao.replaceChildren(icone(nome), el('span', { textContent: texto })), botao);

const link = (href, texto, classe = 'botao') =>
  el('a', { href, textContent: texto, className: classe, target: href.startsWith('tel:') ? '_self' : '_blank', rel: 'noopener' });
function iconeApp(nome) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 32 32');
  svg.setAttribute('class', `icone-app icone-app-${nome}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const formas = {
    google: [
      ['rect', { x: '2', y: '2', width: '28', height: '28', rx: '7', fill: '#fff' }],
      ['path', { d: 'M16 5.1a7.1 7.1 0 00-7.1 7.1c0 4.8 7.1 13.2 7.1 13.2s7.1-8.4 7.1-13.2A7.1 7.1 0 0016 5.1Z', fill: '#4285f4' }],
      ['path', { d: 'M8.9 12.2a7.1 7.1 0 015.1-6.8v7.2l-5.7 3.8a10.2 10.2 0 01.6-4.2Z', fill: '#34a853' }],
      ['path', { d: 'M16 5.1a7.1 7.1 0 017.1 7.1c0 1.4-.7 3.2-1.7 5l-6.3-4.5V5.1Z', fill: '#fbbc04' }],
      ['path', { d: 'M16 5.1a7.1 7.1 0 017.1 7.1c0 .8-.2 1.7-.6 2.7L16 11.2V5.1Z', fill: '#ea4335' }],
      ['circle', { cx: '16', cy: '12.2', r: '2.7', fill: '#fff' }],
    ],
    waze: [
      ['rect', { x: '2', y: '2', width: '28', height: '28', rx: '7', fill: '#31c5f3' }],
      ['path', { d: 'M7.5 13.1c0-3.8 2.8-6.1 7-6.1h4.1c3.5 0 5.8 2.4 5.8 5.9v5.5c0 2.3-1.7 4-4 4H12c-2.5 0-4.3-1.8-4.3-4.2v-3.4c-2 .2-3.2-.5-3.2-1.6 0-1.2 1.1-1.8 3-1.5Z', fill: '#fff', stroke: '#111820', 'stroke-width': '1.2', 'stroke-linejoin': 'round' }],
      ['circle', { cx: '12', cy: '23.2', r: '2.2', fill: '#111820' }],
      ['circle', { cx: '20.5', cy: '23.2', r: '2.2', fill: '#111820' }],
      ['circle', { cx: '13', cy: '12.8', r: '1', fill: '#111820' }],
      ['circle', { cx: '19.7', cy: '12.8', r: '1', fill: '#111820' }],
      ['path', { d: 'M13.3 16c1.5 1.4 4.2 1.4 5.8 0', fill: 'none', stroke: '#111820', 'stroke-width': '1.4', 'stroke-linecap': 'round' }],
    ],
    apple: [
      ['rect', { x: '2', y: '2', width: '28', height: '28', rx: '7', fill: '#e9eef5' }],
      ['path', { d: 'M2.5 8.2 10.8 5l7 3.1 11.7-3v20l-11.7 3-7-3.1-8.3 3.1V8.2Z', fill: '#79d77c' }],
      ['path', { d: 'M2.5 8.2 10.8 5v20l-8.3 3.1M10.8 5l7 3.1v20l-7-3.1M17.8 8.1l11.7-3v20l-11.7 3', fill: 'none', stroke: '#fff', 'stroke-width': '1.2' }],
      ['path', { d: 'M4 20c4.5-6.2 7.2 3.2 12-3.6 3.1-4.4 6.1-4.1 11.5-4.6', fill: 'none', stroke: '#2684ff', 'stroke-width': '2.3', 'stroke-linecap': 'round' }],
      ['circle', { cx: '16', cy: '16', r: '8.4', fill: '#fff', stroke: '#d5dde6', 'stroke-width': '1.2' }],
      ['circle', { cx: '16', cy: '16', r: '6.6', fill: '#2385f8' }],
      ['path', { d: 'm16 10.5 4 9.1-4-2.5-4 2.5 4-9.1Z', fill: '#fff' }],
    ],
  }[nome] || [];
  formas.forEach(([tipo, atributos]) => {
    const forma = document.createElementNS(ns, tipo);
    Object.entries(atributos).forEach(([chave, valor]) => forma.setAttribute(chave, valor));
    svg.append(forma);
  });
  return svg;
}
const linkApp = (href, texto, nome) => {
  const ancora = link(href, '', 'botao secundario app-link');
  ancora.append(iconeApp(nome), el('span', { textContent: texto }));
  return ancora;
};
const normalizar = (t) => (t || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const dataBR = (iso) => iso.split('-').reverse().join('/');

// Palavras simples para cada categoria.
const NECESSIDADES = {
  'saude': 'Saúde',
  'educacao': 'Escola e creche',
  'assistencia-social': 'CRAS e ajuda social',
  'servicos-publicos': 'Documentos e serviços',
  'cultura-lazer': 'Praça, cultura e esporte',
  'seguranca': 'Segurança',
  'locais-em-verificacao': 'Locais em verificação',
};
const CORES_AREA = { 'boa-vista': '#e66100', 'casa-branca': '#1a85ff', 'centro': '#d41159', 'gardenia-azul': '#5d3a9b', 'palmeiras': '#117733' };

const celular = window.matchMedia('(max-width: 759px)');
const telaLarga = () => window.innerWidth >= 1000;
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
const mapa = L.map('mapa', { zoomControl: false, zoomAnimation: !semMovimento.matches }).setView([-23.58, -46.31], 11);
L.control.zoom({ position: 'topleft', zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(mapa);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(mapa);
// Um toque no meio do voo interrompe a animação num zoom quebrado, que desalinha os pontos.
mapa.getContainer().addEventListener('pointerdown', () => {
  const zoom = mapa.getZoom();
  if (Number.isInteger(zoom)) return;
  mapa.stop();
  mapa.setView(mapa.getCenter(), Math.round(zoom), { animate: false });
}, true);
// De longe os ícones ficam menores, para não virarem uma mancha só.
const ajustarIcones = () => mapa.getContainer().classList.toggle('de-longe', mapa.getZoom() < 14);
mapa.on('zoomend', ajustarIcones);
ajustarIcones();
mapa.createPane('areas').style.zIndex = 350; // abaixo dos pontos
const camadaPontos = L.layerGroup().addTo(mapa);
let marcadoresVisiveis = true;
function definirMarcadoresVisiveis(visiveis) {
  marcadoresVisiveis = visiveis;
  const botao = $('marcadores');
  if (marcadoresVisiveis) {
    camadaPontos.addTo(mapa);
    marcadorSelecionado?.remove();
    marcadorSelecionado = null;
  } else {
    mapa.removeLayer(camadaPontos);
    manterMarcadorSelecionado(estado.id ? porId(estado.id) : null);
  }
  if (botao) {
    botao.title = marcadoresVisiveis ? 'Locais visíveis' : 'Locais ocultos';
    botao.setAttribute('aria-pressed', String(marcadoresVisiveis));
  }
}
const controleMarcadores = L.control({ position: 'topright' });
controleMarcadores.onAdd = () => {
  const botao = el('button', { type: 'button', id: 'marcadores', title: 'Locais visíveis' },
    icone('local'), el('small', { textContent: 'Locais' }));
  botao.setAttribute('aria-label', 'Locais no mapa');
  botao.setAttribute('aria-pressed', 'true');
  botao.addEventListener('click', () => {
    definirMarcadoresVisiveis(!marcadoresVisiveis);
  });
  const caixa = el('div', { className: 'leaflet-control leaflet-bar caixa-marcadores' }, botao);
  L.DomEvent.disableClickPropagation(caixa);
  return caixa;
};
controleMarcadores.addTo(mapa);
function posicionarControleMarcadores() {
  const controle = document.querySelector('.caixa-marcadores');
  const mapaDireita = document.querySelector('#mapa .leaflet-top.leaflet-right');
  if (!controle || !mapaDireita) return;
  (celular.matches ? $('controles') : mapaDireita).append(controle);
}
posicionarControleMarcadores();
celular.addEventListener('change', posicionarControleMarcadores);
let camadaAreas;
let marcadorEu;
let destaque;
let marcadorSelecionado;
let voltando = false;
let voltandoAoInicio = false;

let categorias = [];
let equipamentos = [];
let territorios;
let eu = null;

// O que está na tela fica no histórico do navegador, para o botão “voltar” do celular funcionar.
const INICIO = { categoria: null, tipo: null, termo: '', id: null, nivel: 0 };
let estado = { ...INICIO };
let rolagemLista = 0;

async function carregar(caminho) {
  const r = await fetch(caminho, { cache: 'no-cache' });
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  return r.json();
}

const categoriaDe = (id) => categorias.find((c) => c.id === id);
const territorioDe = (id) => territorios.territorios.find((t) => t.id === id);
const porId = (id) => equipamentos.find((e) => e.properties.id === id);
const emLista = (s) => Boolean(s.categoria || s.termo);

function distancia(e) {
  if (!eu || !e.geometry) return Infinity;
  const [lon, lat] = e.geometry.coordinates;
  return mapa.distance(eu, [lat, lon]);
}

/* ---------- painel e enquadramento ---------- */

function alturaPainel(altura) {
  document.body.dataset.altura = altura;
  $('alca').setAttribute('aria-expanded', String(altura !== 'baixo'));
  $('alca-texto').textContent = { baixo: 'Ver mais', meio: 'Ver tudo', cheio: 'Ver o mapa' }[altura];
}

// No celular o painel tem sempre a altura máxima; o que sobra fica abaixo da tela (padding-bottom).
const escondido = () => parseFloat(getComputedStyle($('painel')).paddingBottom) || 0;

function arrastarAlca() {
  const painel = $('painel');
  const alca = $('alca');
  const ordem = ['baixo', 'meio', 'cheio'];
  let inicio = null;
  let base = 0;
  let passo = 0;
  let arrastou = false;
  const baixoPx = () => 8.5 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const posicao = () => Math.max(0, Math.min(base + passo, painel.offsetHeight - baixoPx()));
  const soltar = () => {
    inicio = null;
    painel.classList.remove('arrastando');
    painel.style.transform = painel.style.paddingBottom = '';
  };

  alca.addEventListener('pointerdown', (ev) => {
    if (!celular.matches || !ev.isPrimary || ev.button !== 0) return;
    inicio = ev.clientY;
    base = escondido();
    passo = 0;
    arrastou = false;
    alca.setPointerCapture(ev.pointerId);
  });
  alca.addEventListener('pointermove', (ev) => {
    if (inicio === null) return;
    passo = ev.clientY - inicio;
    if (!arrastou && Math.abs(passo) < 8) return;
    arrastou = true;
    painel.classList.add('arrastando');
    painel.style.paddingBottom = '0px';
    painel.style.transform = `translateY(${posicao()}px)`;
  });
  alca.addEventListener('pointerup', () => {
    if (inicio === null || !arrastou) return void (inicio = null);
    const cheio = painel.offsetHeight;
    const visivel = cheio - posicao();
    const niveis = { baixo: baixoPx(), meio: (cheio + 76) * 0.52, cheio };
    const atual = document.body.dataset.altura;
    let alvo = ordem.reduce((a, b) => (Math.abs(niveis[b] - visivel) < Math.abs(niveis[a] - visivel) ? b : a));
    // Um empurrão curto também vale: passa para a altura seguinte.
    if (alvo === atual && Math.abs(passo) > 40) alvo = ordem[ordem.indexOf(atual) + (passo < 0 ? 1 : -1)] || atual;
    soltar();
    alturaPainel(alvo);
  });
  alca.addEventListener('pointercancel', soltar);
  celular.addEventListener('change', soltar);
  alca.addEventListener('click', (ev) => {
    // O clique que o navegador gera depois de arrastar não conta (teclado tem detail 0).
    if (arrastou && ev.detail) return void (arrastou = false);
    alturaPainel({ baixo: 'meio', meio: 'cheio', cheio: 'baixo' }[document.body.dataset.altura]);
  });
}

function entrar(no) {
  if (semMovimento.matches) return;
  no.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
}

// Espaço coberto por busca e painel: o que for escolhido precisa aparecer fora dele.
function margens() {
  const painel = $('painel');
  return celular.matches
    ? (document.body.classList.contains('servicos-abertos')
      ? { paddingTopLeft: [painel.offsetWidth + 18, 76], paddingBottomRight: [72, 42] }
      : { paddingTopLeft: [18, 76], paddingBottomRight: [72, 24] })
    : { paddingTopLeft: [painel.offsetWidth + 40, 80], paddingBottomRight: [30, 30] };
}

function enquadrar(limites, opcoes = {}, animar = true) {
  const o = { ...margens(), ...opcoes };
  if (animar && !semMovimento.matches) mapa.flyToBounds(limites, { ...o, duration: 0.6 });
  else mapa.fitBounds(limites, { ...o, animate: false });
}
const focar = (ponto, zoom) => enquadrar(L.latLngBounds([ponto, ponto]), { maxZoom: zoom });
const verTudo = (animar) => enquadrar(camadaAreas.getBounds(), {}, animar);
const verArea = (id) => camadaAreas.eachLayer((c) => c.feature.properties.id === id && enquadrar(c.getBounds()));

// Dois toques seguidos em “Voltar” não podem tirar a pessoa do site.
function voltarPassos(passos) {
  if (voltando) return;
  voltando = true;
  history.go(-passos);
  setTimeout(() => (voltando = false), 1000);
}

/* ---------- navegação ---------- */

function ir(mudanca, empilhar) {
  const novo = { ...estado, ...mudanca };
  if (empilhar) novo.nivel = estado.nivel + 1;
  history[empilhar ? 'pushState' : 'replaceState'](novo, '');
  mostrar(novo);
}

const abrirFicha = (id) => ir({ id }, !estado.id);

function escolher(categoria, termo = '') {
  // Só cria um passo novo no histórico saindo da tela inicial.
  if (categoria === 'locais-em-verificacao') definirMarcadoresVisiveis(true);
  ir({ categoria, termo, tipo: null, id: null }, !emLista(estado) && !estado.id);
  if (celular.matches) alturaPainel('meio');
  if (categoria === 'assistencia-social') $('legenda').open = telaLarga();
  $('titulo').focus({ preventScroll: true });
}

function comecar() {
  $('busca').value = '';
  if (estado.nivel) {
    if (voltando) return;
    voltandoAoInicio = true;
    voltarPassos(estado.nivel);
    return;
  }
  ir({ ...INICIO }, false);
  enquadrarInicio();
}

function enquadrarInicio() {
  requestAnimationFrame(() => {
    if (celular.matches) alturaPainel('meio');
    const aguardarTransicao = celular.matches && !semMovimento.matches ? 320 : 0;
    setTimeout(() => {
      mapa.invalidateSize({ pan: false });
      verTudo(false);
    }, aguardarTransicao);
  });
}

function mostrar(novo) {
  const antes = estado;
  estado = novo;
  const mudouLista = antes.categoria !== novo.categoria || antes.termo !== novo.termo || antes.tipo !== novo.tipo;
  if (!antes.id && novo.id) rolagemLista = $('conteudo').scrollTop;
  if (mudouLista) atualizar();

  const e = novo.id ? porId(novo.id) : null;
  $('inicio').hidden = Boolean(e) || emLista(novo);
  $('resultados').hidden = Boolean(e) || !emLista(novo);
  if (!e && (mudouLista || antes.id)) entrar(emLista(novo) ? $('resultados') : $('inicio'));
  mostrarFicha(e);
  if (e) return;

  $('conteudo').scrollTop = antes.id && !mudouLista ? rolagemLista : 0;
  if (antes.id) {
    const botao = document.querySelector(`#lista button[data-id="${CSS.escape(antes.id)}"]`);
    (botao || $('painel')).focus({ preventScroll: true });
  }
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
    linkApp(`https://www.google.com/maps/dir/?api=1&destination=${alvo}`, 'Google Maps', 'google'),
    linkApp(d.coord ? `https://waze.com/ul?ll=${alvo}&navigate=yes` : `https://waze.com/ul?q=${alvo}&navigate=yes`, 'Waze', 'waze'),
    linkApp(`https://maps.apple.com/?daddr=${alvo}`, 'Mapas (iPhone)', 'apple'));
  return [el('div', { className: 'grupo-rotas' },
    el('p', { className: 'rotulo-rotas', textContent: 'Abrir rota com' }), apps)];
}

/* ---------- ficha ---------- */

function mostrarFicha(e) {
  const ficha = $('ficha');
  ficha.hidden = !e;
  destaque?.remove();
  manterMarcadorSelecionado(marcadoresVisiveis ? null : e);
  if (!e) return ficha.replaceChildren();

  const p = e.properties;
  const tel = telefoneDe(p.telefone);
  const area = territorioDe(p.territorio_cras);
  const rota = botoesDeRota(e);
  const ligar = tel && comIcone(link(tel.href, ''), 'telefone', `Ligar ${tel.mostrar}`);
  const acoes = el('div', { className: 'acoes' }, ...(rota || []), ligar);

  let alerta = '';
  if (enderecoIncerto(e)) alerta = 'Endereço ainda não confirmado. Confirme antes de ir.';
  else if (p.status === 'estimado') alerta = 'Local informado por morador; não é oficial. Confirme antes de ir.';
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

  const fechar = comIcone(el('button', { type: 'button', className: 'secundario' }), 'voltar', 'Voltar');
  fechar.addEventListener('click', () => voltarPassos(1));

  const comSimbolo = (nome, texto) => el('p', {}, icone(nome), el('span', { textContent: texto }));
  ficha.replaceChildren(...[
    fechar,
    el('h3', { textContent: p.nome }),
    p.subcategoria !== 'SAMU' && comSimbolo('local', p.endereco ? `${p.endereco}${p.bairro ? ` – ${p.bairro}` : ''}` : 'Endereço não publicado'),
    p.horario && comSimbolo('relogio', p.horario),
    alerta && el('p', {}, el('strong', { textContent: `⚠️ ${alerta}` })),
    avisoSimples && el('p', { textContent: p.observacao }),
    acoes,
    el('details', {}, el('summary', { textContent: 'Mais detalhes' }), dl),
  ].filter(Boolean));

  if (celular.matches) alturaPainel('meio');
  $('conteudo').scrollTop = 0;
  mapa.closePopup();
  if (e.geometry) {
    const [lon, lat] = e.geometry.coordinates;
    focar([lat, lon], Math.max(Math.round(mapa.getZoom()), 15));
    destaque = L.marker([lat, lon], {
      interactive: false,
      keyboard: false,
      icon: L.divIcon({ className: 'destaque', html: '<span></span>', iconSize: [30, 30] }),
    }).addTo(mapa);
  }
  entrar(ficha);
  ficha.focus({ preventScroll: true });
}

/* ---------- lista e mapa ---------- */

function selecionados() {
  const termo = normalizar(estado.termo);
  return equipamentos.filter(({ properties: p }) => {
    if (estado.categoria === 'locais-em-verificacao') {
      if (!['pendente', 'estimado'].includes(p.status)) return false;
    } else if (estado.categoria && p.categoria !== estado.categoria) return false;
    if (estado.tipo && p.subcategoria !== estado.tipo) return false;
    if (!termo) return true;
    return normalizar([p.nome, p.subcategoria, p.endereco, p.bairro, categoriaDe(p.categoria)?.nome,
      NECESSIDADES[p.categoria], ...p.servicos].join(' ')).includes(termo);
  });
}

// Um desenho por categoria, o mesmo dos botões.
const iconesDePonto = {};
function iconeDoPonto(id) {
  if (!iconesDePonto[id]) {
    const bola = el('span', {}, icone(id));
    bola.style.background = categoriaDe(id).cor;
    iconesDePonto[id] = L.divIcon({ className: 'marcador', html: bola.outerHTML, iconSize: [30, 30] });
  }
  return iconesDePonto[id];
}

function manterMarcadorSelecionado(e) {
  marcadorSelecionado?.remove();
  marcadorSelecionado = null;
  if (marcadoresVisiveis || !e?.geometry) return;
  const [lon, lat] = e.geometry.coordinates;
  marcadorSelecionado = L.marker([lat, lon], {
    interactive: false,
    keyboard: false,
    icon: iconeDoPonto(e.properties.categoria),
    zIndexOffset: 2000,
  }).addTo(mapa);
}

function desenharPontos(lista) {
  camadaPontos.clearLayers();
  lista.filter((e) => e.geometry).forEach((e) => {
    const p = e.properties;
    const [lon, lat] = e.geometry.coordinates;
    // Teclado e leitor de tela usam a lista; centenas de pontos no “Tab” atrapalhariam.
    L.marker([lat, lon], { icon: iconeDoPonto(p.categoria), keyboard: false, zIndexOffset: p.subcategoria === 'CRAS' ? 1000 : 0 })
      .bindTooltip(el('span', { textContent: p.nome }))
      .on('click', () => abrirFicha(p.id))
      .addTo(camadaPontos);
  });
}

function atualizar() {
  if (!emLista(estado)) return desenharPontos(equipamentos);

  const lista = selecionados();
  // Por distância (se conhecida), depois CRAS primeiro e nome.
  lista.sort((a, b) => (distancia(a) - distancia(b) || 0)
    || (b.properties.subcategoria === 'CRAS') - (a.properties.subcategoria === 'CRAS')
    || a.properties.nome.localeCompare(b.properties.nome, 'pt-BR'));

  $('titulo').textContent = estado.categoria ? NECESSIDADES[estado.categoria] : `Busca: ${estado.termo}`;
  const tipos = estado.categoria
    ? [...new Set(equipamentos.filter((e) => e.properties.categoria === estado.categoria).map((e) => e.properties.subcategoria))]
    : [];
  $('tipos').replaceChildren(...(tipos.length > 1 ? [null, ...tipos] : []).map((t) => {
    const b = el('button', { type: 'button', textContent: t || 'Todos' });
    b.setAttribute('aria-pressed', String(estado.tipo === t));
    b.addEventListener('click', () => {
      if (!t) definirMarcadoresVisiveis(true);
      ir({ tipo: t }, false);
    });
    return b;
  }));

  $('contagem').textContent = lista.length
    ? `${lista.length} ${lista.length === 1 ? 'lugar encontrado' : 'lugares encontrados'}. Toque em um para ver.`
    : 'Nada encontrado. Tente outra palavra.';
  $('lista').replaceChildren(...lista.map((e) => {
    const p = e.properties;
    const d = distancia(e);
    const longe = d === Infinity ? '' : ` • a ${d < 1000 ? `${Math.round(d / 10) * 10} m` : `${(d / 1000).toFixed(1).replace('.', ',')} km`} em linha reta`;
    const ponto = el('span', { className: 'ponto' });
    ponto.style.background = categoriaDe(p.categoria).cor;
    const estadoPendencia = p.status === 'pendente' ? ' • Confirmação pendente' : p.status === 'estimado' ? ' • Posição estimada' : '';
    const b = el('button', { type: 'button' }, ponto, el('span', {},
      el('strong', { textContent: p.nome }),
      el('small', { textContent: `${p.endereco || 'Endereço não publicado'}${longe}${estadoPendencia}` })));
    b.dataset.id = p.id;
    b.addEventListener('click', () => abrirFicha(p.id));
    return el('li', {}, b);
  }));
  desenharPontos(lista);
}

function pedirLocalizacao() {
  const botao = $('perto');
  if (!navigator.geolocation) return void ($('contagem').textContent = 'Este aparelho não informa a localização.');
  comIcone(botao, 'local', 'Procurando…');
  navigator.geolocation.getCurrentPosition((pos) => {
    // A localização fica só no aparelho: nada é enviado.
    eu = [pos.coords.latitude, pos.coords.longitude];
    marcadorEu?.remove();
    marcadorEu = L.circleMarker(eu, { radius: 9, color: '#000', weight: 3, fillColor: '#ffd400', fillOpacity: 1 }).bindTooltip('Você está aqui').addTo(mapa);
    comIcone(botao, 'local', 'Mostrando os mais perto');
    atualizar();
    focar(eu, 14);
  }, () => {
    comIcone(botao, 'local', 'Mostrar os mais perto de mim');
    $('contagem').textContent = 'Não foi possível saber onde você está. Escreva o nome do seu bairro na busca.';
  }, { timeout: 10000 });
}

/* ---------- áreas dos CRAS ---------- */

function blocoCras(id, abertura) {
  const t = territorioDe(id);
  const ver = el('button', { type: 'button', textContent: `Ver o CRAS ${t.nome}` });
  ver.addEventListener('click', () => abrirFicha(`cras-${id}`));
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
        const m = margens();
        L.popup({ autoPanPaddingTopLeft: m.paddingTopLeft, autoPanPaddingBottomRight: m.paddingBottomRight })
          .setLatLng(ev.latlng).setContent(blocoCras(id, 'Aqui o atendimento é pelo')).openOn(mapa);
      });
    },
  }).addTo(mapa);

  $('cores').replaceChildren(...territorios.territorios.map((t) => {
    const cor = el('span', { className: 'cor' });
    cor.style.background = CORES_AREA[t.id];
    const b = el('button', { type: 'button' }, cor, `CRAS ${t.nome}`);
    b.addEventListener('click', () => {
      if (!telaLarga()) $('legenda').open = false;
      abrirFicha(`cras-${t.id}`);
      verArea(t.id);
    });
    return el('li', {}, b);
  }));
  $('ver-areas').addEventListener('change', (ev) => (ev.target.checked ? camadaAreas.addTo(mapa) : camadaAreas.remove()));
  $('legenda').hidden = false;
  $('legenda').open = false;
}

async function iniciar() {
  alturaPainel('meio');
  const abrirServicos = $('abrir-servicos');
  const fecharServicos = $('fechar-servicos');
  const definirServicosAbertos = (aberto) => {
    document.body.classList.toggle('servicos-abertos', aberto);
    abrirServicos.setAttribute('aria-expanded', String(aberto));
    fecharServicos.setAttribute('aria-expanded', String(aberto));
    (aberto ? fecharServicos : abrirServicos).focus({ preventScroll: true });
  };
  abrirServicos.addEventListener('click', () => definirServicosAbertos(true));
  fecharServicos.addEventListener('click', () => definirServicosAbertos(false));
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && document.body.classList.contains('servicos-abertos')) definirServicosAbertos(false);
  });
  const controleTema = $('tema');
  const preferenciaTema = window.matchMedia('(prefers-color-scheme: dark)');
  const temaSalvo = localStorage.getItem('tema-mapa-suzano');
  const aplicarTema = (escuro, salvar = false) => {
    document.body.classList.toggle('tema-escuro', escuro);
    controleTema.setAttribute('aria-pressed', String(escuro));
    controleTema.setAttribute('aria-label', escuro ? 'Tema escuro; ativar tema claro' : 'Tema claro; ativar tema escuro');
    controleTema.querySelector('span').textContent = escuro ? '☾' : '☼';
    if (salvar) localStorage.setItem('tema-mapa-suzano', escuro ? 'escuro' : 'claro');
  };
  aplicarTema(temaSalvo ? temaSalvo === 'escuro' : preferenciaTema.matches);
  controleTema.addEventListener('click', () => aplicarTema(!document.body.classList.contains('tema-escuro'), true));
  preferenciaTema.addEventListener('change', (evento) => { if (!localStorage.getItem('tema-mapa-suzano')) aplicarTema(evento.matches); });
  comIcone($('voltar'), 'voltar', 'Voltar');
  comIcone($('perto'), 'local', 'Mostrar os mais perto de mim');
  $('procurar').append(icone('busca'));

  const [cats, pontos, terr, limites] = await Promise.all([
    carregar('data/categorias.json'),
    carregar('data/equipamentos.geojson?v=16'),
    carregar('data/territorios.json'),
    carregar('data/territorios-limites.geojson'),
  ]);
  categorias = cats;
  equipamentos = pontos.features;
  territorios = terr;

  montarAreas(limites);

  $('botoes').append(...categorias.map((c) => {
    const bola = el('span', { className: 'bola' }, icone(c.id));
    bola.style.background = c.cor;
    const b = el('button', { type: 'button' }, bola, el('span', { textContent: NECESSIDADES[c.id] }));
    b.addEventListener('click', () => escolher(c.id));
    return b;
  }));

  const bairros = territorios.territorios.flatMap((t) => t.bairros.map((b) => [b.nome, t.id])).sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'));
  $('bairro').append(...bairros.map(([nome, id]) => el('option', { value: id, textContent: nome })));
  $('bairro').addEventListener('change', (ev) => {
    const id = ev.target.value;
    if (!id) return $('resposta').replaceChildren();
    $('resposta').replaceChildren(blocoCras(id, 'Seu bairro é atendido pelo'));
    if (celular.matches) alturaPainel('meio');
    verArea(id);
    $('resposta').scrollIntoView({ block: 'nearest' });
  });

  $('formulario').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const t = $('busca').value.trim();
    if (!t) {
      if (celular.matches) {
        const aberto = $('formulario').classList.toggle('busca-aberta');
        $('procurar').setAttribute('aria-label', aberto ? 'Buscar' : 'Abrir busca');
        if (aberto) $('busca').focus();
        else $('busca').blur();
      }
      return;
    }
    $('busca').blur(); // fecha o teclado do celular
    $('formulario').classList.remove('busca-aberta');
    escolher(null, t);
  });
  $('voltar').addEventListener('click', comecar);
  $('perto').addEventListener('click', pedirLocalizacao);
  arrastarAlca();
  // A legenda agora fica abaixo dos resultados no painel, fora da área do mapa.
  $('legenda').addEventListener('toggle', () => {
    if (celular.matches && $('legenda').open) {
      alturaPainel('cheio');
      requestAnimationFrame(() => $('legenda').scrollIntoView({ block: 'nearest', behavior: semMovimento.matches ? 'auto' : 'smooth' }));
    }
  });
  // O Safari só mostra o efeito de toque se existir um ouvinte.
  document.addEventListener('touchstart', () => {}, { passive: true });
  // Quem navega por teclado não fica preso num painel fechado.
  $('conteudo').addEventListener('focusin', () => {
    if (celular.matches && document.body.dataset.altura === 'baixo') alturaPainel('meio');
  });
  $('letra').addEventListener('click', (ev) => {
    const ligado = document.documentElement.classList.toggle('grande');
    ev.currentTarget.setAttribute('aria-pressed', String(ligado));
  });
  window.addEventListener('popstate', (ev) => {
    voltando = false;
    mostrar(ev.state || { ...INICIO });
    if (!estado.id && !emLista(estado)) $('busca').value = '';
    if (voltandoAoInicio) {
      voltandoAoInicio = false;
      enquadrarInicio();
    }
  });

  $('aviso').hidden = true;
  // Recarregar a página volta ao começo.
  history.replaceState({ ...INICIO }, '');
  $('inicio').hidden = false;
  atualizar();
  verTudo(false);
}

iniciar().catch((erro) => {
  console.error(erro);
  $('aviso').textContent = 'Não foi possível carregar. Recarregue a página.';
});
