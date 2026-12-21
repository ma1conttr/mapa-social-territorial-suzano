'use strict';

const PENDENTE = 'Informação pendente';
const $ = (id) => document.getElementById(id);

// Cria elementos sempre com textContent: os dados podem vir de contribuições externas.
function el(tag, props = {}, ...filhos) {
  const no = Object.assign(document.createElement(tag), props);
  no.append(...filhos.filter((f) => f !== null && f !== undefined));
  return no;
}

const normalizar = (texto) => (texto || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const numero = (n) => n.toLocaleString('pt-BR');
const dataBR = (iso) => (iso ? iso.split('-').reverse().join('/') : PENDENTE);
const linkSeguro = (url, texto) =>
  /^https?:\/\//.test(url || '') ? el('a', { href: url, textContent: texto, target: '_blank', rel: 'noopener' }) : el('span', { textContent: texto });

const mapa = L.map('mapa').setView([-23.58, -46.31], 11);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contribuidores',
}).addTo(mapa);
const camadaPontos = L.layerGroup().addTo(mapa);

let categorias = [];
let equipamentos = [];
let territorios = null;
let selecionado = null;
const marcadores = new Map();

async function carregar(caminho) {
  const resposta = await fetch(caminho);
  if (!resposta.ok) throw new Error(`${caminho}: ${resposta.status}`);
  return resposta.json();
}

const categoriaDe = (id) => categorias.find((c) => c.id === id);
const territorioDe = (id) => territorios.territorios.find((t) => t.id === id);

// A busca por bairro também encontra o CRAS de referência daquele bairro.
function textoDeBusca(p) {
  const bairrosAtendidos = p.subcategoria === 'CRAS'
    ? (territorioDe(p.territorio_cras)?.bairros || []).map((b) => b.nome)
    : [];
  return normalizar([p.nome, p.subcategoria, p.endereco, p.bairro, categoriaDe(p.categoria)?.nome,
    ...(p.servicos || []), ...bairrosAtendidos].join(' '));
}

function filtrados() {
  const termo = normalizar($('busca').value.trim());
  const territorio = $('territorio').value;
  const ativas = new Set([...document.querySelectorAll('#categorias input:checked')].map((i) => i.value));
  return equipamentos.filter(({ properties: p }) =>
    ativas.has(p.categoria)
    && (!territorio || p.territorio_cras === territorio)
    && (!termo || textoDeBusca(p).includes(termo)));
}

function mostrarFicha(equipamento, focar) {
  const ficha = $('ficha');
  selecionado = equipamento?.properties.id ?? null;
  document.querySelectorAll('#lista button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.id === selecionado)));
  ficha.hidden = !equipamento;
  if (!equipamento) return ficha.replaceChildren();

  const p = equipamento.properties;
  const dl = el('dl');
  const linha = (rotulo, valor) => dl.append(
    el('dt', { textContent: rotulo }),
    el('dd', {}, valor ? valor : el('span', { className: 'pendente', textContent: PENDENTE })),
  );
  linha('Categoria', `${categoriaDe(p.categoria)?.nome} · ${p.subcategoria}`);
  linha('Endereço', p.endereco);
  linha('Bairro ou localidade', p.bairro);
  linha('Território de referência', territorioDe(p.territorio_cras) && `CRAS ${territorioDe(p.territorio_cras).nome}`);
  linha('Telefone', p.telefone);
  linha('Serviços oferecidos', p.servicos?.length && el('ul', {}, ...p.servicos.map((s) => el('li', { textContent: s }))));
  linha('Fonte', p.fonte && linkSeguro(p.fonte.url, p.fonte.nome));
  linha('Consultado em', p.data_consulta && dataBR(p.data_consulta));
  linha('Situação do dado', p.status);
  linha('Localização no mapa', equipamento.geometry ? p.coordenada_precisao : null);
  if (p.observacao) linha('Observação', p.observacao);
  ficha.replaceChildren(el('h3', { textContent: p.nome }), dl);

  const marcador = marcadores.get(p.id);
  if (marcador) mapa.setView(marcador.getLatLng(), Math.max(mapa.getZoom(), 14));
  if (focar) ficha.focus();
}

function mostrarTerritorio() {
  const caixa = $('info-territorio');
  const t = territorioDe($('territorio').value);
  caixa.hidden = !t;
  if (!t) return caixa.replaceChildren();

  const soma = t.bairros.reduce((total, b) => total + b.populacao_censo_2022, 0);
  const tabela = el('table', {},
    el('thead', {}, el('tr', {}, el('th', { textContent: 'Bairro' }), el('th', { textContent: 'Moradores (Censo 2022)' }))),
    el('tbody', {}, ...t.bairros.map((b) => el('tr', {},
      el('td', { textContent: b.nome }), el('td', { textContent: numero(b.populacao_censo_2022) })))),
    el('tfoot', {}, el('tr', {}, el('th', { textContent: 'Soma dos bairros' }), el('th', { textContent: numero(soma) }))));

  caixa.replaceChildren(
    el('h3', { textContent: `Território CRAS ${t.nome}` }),
    tabela,
    el('p', { className: 'nota', textContent:
      `A soma foi calculada por este projeto e não é um número oficial do território. Município inteiro: ${numero(territorios.populacao_municipio)} moradores.` }),
    t.distrito_ibge ? el('p', {},
      `Outro recorte: o distrito ${t.distrito_ibge.nome} (IBGE) tem ${numero(t.distrito_ibge.populacao_censo_2022)} moradores no Censo 2022. Distrito e território do CRAS não são a mesma área. Fonte: `,
      linkSeguro(t.distrito_ibge.fonte.url, t.distrito_ibge.fonte.nome), `. Consultado em ${dataBR(t.distrito_ibge.data_consulta)}.`) : null,
    el('p', { className: 'nota', textContent: territorios.ressalva }),
    el('p', { className: 'nota' }, 'Fonte: ', linkSeguro(territorios.fonte.url, territorios.fonte.nome),
      `. Consultado em ${dataBR(territorios.data_consulta)}.`),
  );
}

function atualizar() {
  const visiveis = filtrados();
  camadaPontos.clearLayers();
  marcadores.clear();

  $('lista').replaceChildren(...visiveis.map((e) => {
    const p = e.properties;
    const cor = categoriaDe(p.categoria)?.cor;
    if (e.geometry) {
      const [lon, lat] = e.geometry.coordinates;
      const marcador = L.circleMarker([lat, lon], { radius: 9, color: '#fff', weight: 2, fillColor: cor, fillOpacity: 1 })
        .bindTooltip(el('span', { textContent: p.nome }))
        .on('click', () => mostrarFicha(e, true))
        .addTo(camadaPontos);
      marcadores.set(p.id, marcador);
    }
    const botao = el('button', { type: 'button' },
      el('strong', { textContent: p.nome }),
      el('small', { textContent: e.geometry ? p.endereco || PENDENTE : `${p.endereco || PENDENTE} (localização pendente no mapa)` }));
    botao.dataset.id = p.id;
    botao.style.borderLeftColor = cor;
    botao.addEventListener('click', () => mostrarFicha(e, true));
    return el('li', {}, botao);
  }));

  $('contagem').textContent = visiveis.length
    ? `${visiveis.length} de ${equipamentos.length} cadastrados`
    : 'Nenhum equipamento encontrado com esses filtros. O cadastro ainda está incompleto.';

  if (!visiveis.some((e) => e.properties.id === selecionado)) mostrarFicha(null);
  else mostrarFicha(visiveis.find((e) => e.properties.id === selecionado));
}

async function iniciar() {
  const [cats, pontos, terr, limite] = await Promise.all([
    carregar('data/categorias.json'),
    carregar('data/equipamentos.geojson'),
    carregar('data/territorios.json'),
    carregar('data/limite-suzano.geojson'),
  ]);
  categorias = cats;
  equipamentos = pontos.features;
  territorios = terr;

  const contorno = L.geoJSON(limite, { style: { color: '#0b3d5c', weight: 2, fillOpacity: 0.04 }, interactive: false }).addTo(mapa);
  mapa.fitBounds(contorno.getBounds());

  $('categorias').append(...categorias.map((c) => {
    const total = equipamentos.filter((e) => e.properties.categoria === c.id).length;
    const ponto = el('span', { className: 'ponto' });
    ponto.style.background = c.cor;
    return el('label', {},
      el('input', { type: 'checkbox', value: c.id, checked: true }), ponto, c.nome,
      el('span', { className: 'qtd', textContent: total ? String(total) : 'pendente' }));
  }));
  $('territorio').append(...territorios.territorios.map((t) => el('option', { value: t.id, textContent: `CRAS ${t.nome}` })));

  $('formulario').addEventListener('submit', (ev) => ev.preventDefault());
  $('busca').addEventListener('input', atualizar);
  $('categorias').addEventListener('change', atualizar);
  $('territorio').addEventListener('change', () => { mostrarTerritorio(); atualizar(); });
  atualizar();
}

iniciar().catch((erro) => {
  console.error(erro);
  $('contagem').textContent = 'Não foi possível carregar os dados. Recarregue a página.';
});
