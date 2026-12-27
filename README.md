# Mapa Social e Territorial de Suzano

## Acesse o mapa

Escolha como quer acessar:

- 🖥️ **[Abrir o mapa para desktop](https://ma1conttr.github.io/mapa-social-territorial-suzano/)** — versão pública atual.
- 📱 **[Ver a proposta para smartphone no GitHub](https://github.com/ma1conttr/mapa-social-territorial-suzano/tree/codex/esboco-interface-smartphone)** — versão em revisão, com as mudanças de navegação móvel.

> A proposta para smartphone ainda não tem um link público de demonstração; por enquanto, este acesso abre os arquivos da versão em revisão.

Mapa interativo, público e de código aberto com informações sociais, territoriais e sobre equipamentos públicos do município de Suzano (SP).

> **Situação atual: em construção.** Há CRAS e assistência social, saúde, educação, serviços públicos, cultura, lazer e segurança; áreas dos CRAS coloridas no mapa; botões de rota e ligação; tela em linguagem simples. Veja [PROGRESSO.md](PROGRESSO.md). Cada dado tem fonte e data de consulta.

## Objetivo

Reunir em um só lugar, de forma acessível, informações sobre territórios, bairros e localidades, equipamentos públicos (assistência social, saúde, educação, serviços públicos, cultura e lazer, segurança) e serviços oferecidos à população.

## Princípios dos dados

1. Não inventar bairros, equipamentos, endereços ou informações populacionais.
2. Priorizar fontes oficiais e institucionais.
3. Identificar a origem de cada informação.
4. Registrar a data de atualização.
5. Diferenciar dados confirmados, estimativas e informações pendentes.
6. Não confundir dados populacionais de Palmeiras com os de Suzano.
7. Não publicar informações pessoais ou sensíveis de cidadãos.
8. Manter transparência sobre a metodologia.

## Estrutura do projeto

```
index.html                 página principal
css/mapa.css               aparência
js/mapa.js                 lógica do mapa, botões e busca
data/territorios-limites.geojson  áreas dos CRAS
data/categorias.json       categorias e cores
data/territorios.json      os 5 territórios de referência dos CRAS (bairros por território)
data/limite-suzano.geojson contorno do município (IBGE)
scripts/validar-dados.mjs  confere os dados
data/equipamentos.geojson  equipamentos públicos (todas as categorias)
PROGRESSO.md               o que foi feito e o que falta
DECISOES_TECNICAS.md       tecnologias e motivos
```

## Como ver o mapa no seu computador

O navegador bloqueia a leitura dos arquivos de dados se você abrir o `index.html` com duplo clique. Use um servidor local, por exemplo (com Python instalado):

```
python3 -m http.server 8000
```

e acesse `http://localhost:8000`. Alternativa mais simples: publicar no GitHub Pages (Settings → Pages → Branch `main`, pasta `/ (root)`).

## Como adicionar um equipamento

Cada equipamento é um item em `data/equipamentos.geojson`. Exemplo do formato (valores ilustrativos, **não são dados reais**):

```json
{
  "type": "Feature",
  "geometry": { "type": "Point", "coordinates": [-46.0000, -23.0000] },
  "properties": {
    "id": "exemplo-001",
    "coordenada_precisao": "Como a posição foi obtida",
    "nome": "NOME DO EQUIPAMENTO",
    "categoria": "saude",
    "endereco": "Endereço confirmado na fonte",
    "bairro": "Bairro confirmado na fonte",
    "subcategoria": "UBS",
    "territorio_cras": "centro",
    "servicos": ["Serviço 1", "Serviço 2"],
    "status": "confirmado",
    "fonte": { "nome": "Fonte oficial", "url": "https://exemplo.org" },
    "data_consulta": "AAAA-MM-DD"
  }
}
```

Observações: em GeoJSON a ordem é `[longitude, latitude]`. Categorias válidas estão em `data/categorias.json`; territórios válidos, em `data/territorios.json`. Campos sem informação confirmada devem ficar como `null` (o mapa mostra "Informação pendente").

Antes de enviar, rode `node scripts/validar-dados.mjs`.

## Contribuir

Correções, dados com fonte oficial e melhorias são bem-vindos por meio de *issues* e *pull requests*. Sempre informe a fonte e a data da informação.

## Fontes e créditos

- Prefeitura de Suzano: [página do CRAS](https://suzano.sp.gov.br/assistencia-e-desenvolvimento-social/cras-centro-de-referencia-da-assistencia-social/) e [Diagnóstico Socioterritorial 2026](https://suzano.sp.gov.br/wp-content/uploads/2026/07/nds2026-smads-suzano.pdf)
- Ministério da Saúde: [CNES, dados abertos](https://apidadosabertos.saude.gov.br/) (UBS e USF)
- Prefeitura de Suzano: [INFODATA / GeoSuzano](https://infodata-geosuzano.hub.arcgis.com/) (áreas dos CRAS e equipamentos)
- [Poupatempo SP](https://www.poupatempo.sp.gov.br/carta/5DA3D5FE-A46E-4757-83CD-3482614564D6)
- Secretaria da Educação de SP: [endereços de escolas](https://dados.educacao.sp.gov.br/dataset/escolas-ativas) (rede estadual, 06/2025)
- Prefeitura de Suzano: [escolas municipais](https://suzano.sp.gov.br/educacao/escolas-municipais/) e [creches comunitárias](https://suzano.sp.gov.br/educacao/escolas-municipais/creches-comunitarias/)
- IBGE: [malha municipal](https://servicodados.ibge.gov.br/api/docs/malhas) (Suzano, código 3552502)
- © contribuidores do [OpenStreetMap](https://www.openstreetmap.org/copyright): mapa base e coordenadas aproximadas (ODbL)

A licença MIT cobre o código. Dados de terceiros seguem os termos das respectivas fontes.

## Licença

[MIT](LICENSE).
