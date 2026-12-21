/* Mapa Social e Territorial de Suzano - aplicação principal */
(function () {
  'use strict';

  // Centro aproximado do município de Suzano (apenas para posicionar a vista inicial).
  var CENTRO_SUZANO = [-23.5425, -46.3108];
  var ZOOM_INICIAL = 12;

  var estado = {
    categorias: [],
    territorios: [],
    equipamentos: [],
    categoriasAtivas: new Set(),
    territorio: '',
    busca: ''
  };

  var mapa, camadaMarcadores, marcadoresPorId = {};

  function $(id) { return document.getElementById(id); }

  function normalizar(texto) {
    return String(texto || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  }

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto !== undefined) e.textContent = texto;
    return e;
  }

  function carregarJSON(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('Falha ao carregar ' + url + ' (' + r.status + ')');
      return r.json();
    });
  }

  function iniciarMapa() {
    mapa = L.map('mapa').setView(CENTRO_SUZANO, ZOOM_INICIAL);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(mapa);
    camadaMarcadores = L.layerGroup().addTo(mapa);
  }

  function corDaCategoria(id) {
    var c = estado.categorias.find(function (x) { return x.id === id; });
    return c ? c.cor : '#555555';
  }

  function nomeDaCategoria(id) {
    var c = estado.categorias.find(function (x) { return x.id === id; });
    return c ? c.nome : id;
  }

  function nomeDoTerritorio(id) {
    var t = estado.territorios.find(function (x) { return x.id === id; });
    return t ? t.nome : null;
  }

  function montarFiltros() {
    var box = $('lista-categorias');
    estado.categorias.forEach(function (c) {
      estado.categoriasAtivas.add(c.id);
      var label = el('label', 'cat-item');
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = true;
      input.addEventListener('change', function () {
        if (input.checked) estado.categoriasAtivas.add(c.id);
        else estado.categoriasAtivas.delete(c.id);
        atualizar();
      });
      var cor = el('span', 'cat-cor');
      cor.style.background = c.cor;
      label.appendChild(input);
      label.appendChild(cor);
      label.appendChild(document.createTextNode(c.nome));
      box.appendChild(label);
    });

    var sel = $('filtro-territorio');
    estado.territorios.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t.id;
      o.textContent = t.nome;
      sel.appendChild(o);
    });
    sel.addEventListener('change', function () {
      estado.territorio = sel.value;
      atualizar();
    });

    $('busca').addEventListener('input', function (e) {
      estado.busca = normalizar(e.target.value);
      atualizar();
    });
  }

  function montarListaTerritorios() {
    var ul = $('lista-territorios');
    estado.territorios.forEach(function (t) {
      var li = el('li');
      li.appendChild(el('strong', null, t.nome));
      var status = t.status === 'confirmado' ? 'área validada' : 'área de abrangência pendente de validação';
      li.appendChild(el('span', 'selo', status));
      ul.appendChild(li);
    });
  }

  function passaNosFiltros(f) {
    var p = f.properties || {};
    if (!estado.categoriasAtivas.has(p.categoria)) return false;
    if (estado.territorio && p.territorio !== estado.territorio) return false;
    if (estado.busca) {
      var alvo = normalizar([p.nome, p.bairro, p.endereco, (p.servicos || []).join(' ')].join(' '));
      if (alvo.indexOf(estado.busca) === -1) return false;
    }
    return true;
  }

  function campo(dl, rotulo, valor) {
    dl.appendChild(el('dt', null, rotulo));
    var dd = el('dd');
    if (valor === null || valor === undefined || valor === '' || (Array.isArray(valor) && !valor.length)) {
      dd.className = 'pendente';
      dd.textContent = 'Informação pendente';
    } else {
      dd.textContent = Array.isArray(valor) ? valor.join(', ') : valor;
    }
    dl.appendChild(dd);
  }

  function criarFicha(f) {
    var p = f.properties || {};
    var div = el('div', 'ficha');
    div.appendChild(el('h3', null, p.nome || 'Sem nome'));
    var dl = el('dl');
    campo(dl, 'Categoria', nomeDaCategoria(p.categoria));
    campo(dl, 'Endereço', p.endereco);
    campo(dl, 'Bairro ou localidade', p.bairro);
    campo(dl, 'Território de referência', nomeDoTerritorio(p.territorio));
    campo(dl, 'Serviços oferecidos', p.servicos);
    campo(dl, 'Situação do dado', p.status_validacao);
    campo(dl, 'Fonte', p.fonte);
    campo(dl, 'Última atualização', p.data_atualizacao);
    div.appendChild(dl);
    return div;
  }

  function atualizar() {
    camadaMarcadores.clearLayers();
    marcadoresPorId = {};
    var lista = $('resultados');
    lista.textContent = '';

    var visiveis = estado.equipamentos.filter(passaNosFiltros);

    visiveis.forEach(function (f, i) {
      var coords = f.geometry && f.geometry.coordinates;
      if (!coords || coords.length < 2) return;
      var p = f.properties || {};
      var id = p.id || String(i);
      var m = L.circleMarker([coords[1], coords[0]], {
        radius: 9, weight: 2, color: '#ffffff',
        fillColor: corDaCategoria(p.categoria), fillOpacity: 0.95
      });
      m.bindPopup(criarFicha(f));
      m.addTo(camadaMarcadores);
      marcadoresPorId[id] = m;

      var li = el('li');
      var btn = el('button', null, p.nome || 'Sem nome');
      btn.type = 'button';
      btn.appendChild(el('span', 'selo', nomeDaCategoria(p.categoria)));
      btn.addEventListener('click', function () {
        mapa.setView(m.getLatLng(), Math.max(mapa.getZoom(), 16));
        m.openPopup();
      });
      li.appendChild(btn);
      lista.appendChild(li);
    });

    var total = estado.equipamentos.length;
    if (total === 0) {
      $('contagem').textContent = 'Nenhum equipamento cadastrado ainda. Os dados serão adicionados somente após validação em fonte oficial.';
      lista.appendChild(el('li', 'vazio', 'Sem resultados.'));
    } else {
      $('contagem').textContent = visiveis.length + ' de ' + total + ' equipamentos exibidos.';
      if (!visiveis.length) lista.appendChild(el('li', 'vazio', 'Nenhum equipamento encontrado com esses filtros.'));
    }
  }

  function configurarPainelMovel() {
    var btn = $('btn-painel');
    var painel = $('painel');
    btn.addEventListener('click', function () {
      var oculto = painel.classList.toggle('oculto');
      btn.setAttribute('aria-expanded', String(!oculto));
      setTimeout(function () { mapa.invalidateSize(); }, 50);
    });
  }

  function mostrarErro(e) {
    var aviso = el('div', 'aviso', 'Não foi possível carregar os dados: ' + e.message +
      '. Se você abriu o arquivo direto do computador, use um servidor local ou o GitHub Pages.');
    $('painel').insertBefore(aviso, $('painel').firstChild);
  }

  function iniciar() {
    iniciarMapa();
    configurarPainelMovel();
    Promise.all([
      carregarJSON('data/categorias.json'),
      carregarJSON('data/territorios.json'),
      carregarJSON('data/equipamentos.geojson')
    ]).then(function (r) {
      estado.categorias = r[0];
      estado.territorios = r[1].territorios;
      estado.equipamentos = r[2].features || [];
      montarFiltros();
      montarListaTerritorios();
      atualizar();
    }).catch(mostrarErro);
  }

  iniciar();
})();
