# Mapa Social e Territorial de Suzano

Mapa interativo, público e de código aberto com informações sociais, territoriais e sobre equipamentos públicos do município de Suzano (SP).

> **Situação atual: versão inicial.** A estrutura do mapa, dos filtros e da ficha de equipamentos está pronta, mas **ainda não há equipamentos cadastrados**. Nenhum dado é publicado sem fonte e data de atualização.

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
css/style.css              aparência
js/app.js                  lógica do mapa, filtros e busca
data/categorias.json       categorias e cores
data/territorios.json      os 5 territórios de referência dos CRAS (áreas pendentes)
data/equipamentos.geojson  equipamentos públicos (vazio por enquanto)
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
    "nome": "NOME DO EQUIPAMENTO",
    "categoria": "saude",
    "endereco": "Endereço confirmado na fonte",
    "bairro": "Bairro confirmado na fonte",
    "territorio": "cras-centro",
    "servicos": ["Serviço 1", "Serviço 2"],
    "status_validacao": "confirmado",
    "fonte": "Nome e link da fonte oficial",
    "data_atualizacao": "AAAA-MM-DD"
  }
}
```

Observações: em GeoJSON a ordem é `[longitude, latitude]`. Categorias válidas estão em `data/categorias.json`; territórios válidos, em `data/territorios.json`. Campos sem informação confirmada devem ficar como `null` (o mapa mostra "Informação pendente").

## Contribuir

Correções, dados com fonte oficial e melhorias são bem-vindos por meio de *issues* e *pull requests*. Sempre informe a fonte e a data da informação.

## Licença

[MIT](LICENSE). Mapa base © colaboradores do [OpenStreetMap](https://www.openstreetmap.org/copyright).
