# mapa-social-territorial-suzano
Mapa interativo de informações sociais, territoriais e equipamentos públicos de Suzano.

## Situação atual

Versão inicial. Há mapa, busca, filtros por categoria e por território de CRAS, ficha de equipamento e o contorno do município. Os únicos equipamentos cadastrados são os **5 CRAS**; as demais categorias estão pendentes. Veja [PROGRESSO.md](PROGRESSO.md).

## Como rodar

Não há etapa de build. Na pasta do projeto:

```
python -m http.server 8000
```

Abra <http://localhost:8000>. Abrir o `index.html` direto do disco não funciona, porque o navegador bloqueia a leitura dos dados. É preciso internet para o mapa base e a biblioteca Leaflet.

## Como contribuir com dados

1. Adicione o equipamento em `data/equipamentos.geojson`, copiando o formato de um registro existente. As categorias estão em `data/categorias.json`.
2. Preencha `fonte` (nome e link), `data_consulta` e `status` (`confirmado`, `estimado` ou `pendente`).
3. Campo sem informação fica `null`. Sem localização confiável, use `"geometry": null`: o item aparece na lista, fora do mapa.
4. Rode `node scripts/validar-dados.mjs` e abra um pull request.

## Regras para os dados

- Nada é inventado; prioridade para fontes oficiais.
- Território de CRAS não é divisão administrativa nem sinônimo de bairro.
- População de um bairro ou território nunca é apresentada como a de Suzano, e somas feitas pelo projeto são identificadas como tal.
- Nenhum dado pessoal de cidadãos.

## Fontes e créditos

- Prefeitura de Suzano: [página do CRAS](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/cras-centro-de-referencia-da-assistencia-social/) e [Diagnóstico Socioterritorial 2026](https://suzano.sp.gov.br/wp-content/uploads/2026/07/nds2026-smads-suzano.pdf)
- IBGE: [malha municipal](https://servicodados.ibge.gov.br/api/docs/malhas) (Suzano, código 3552502)
- © contribuidores do [OpenStreetMap](https://www.openstreetmap.org/copyright): mapa base e coordenadas aproximadas (ODbL)

A licença MIT cobre o código. Dados de terceiros seguem os termos das respectivas fontes.
