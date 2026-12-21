# Decisões técnicas

| Decisão | Motivo |
|---|---|
| HTML, CSS e JavaScript puros, sem build | Fácil de manter e contribuir; publica direto no GitHub Pages. |
| Leaflet 1.9.4 por CDN, com verificação de integridade (SRI) | Leve e suficiente para marcadores e GeoJSON. |
| Mapa base do OpenStreetMap | Aberto. Se o acesso crescer, revisar a [política de uso dos tiles](https://operations.osmfoundation.org/policies/tiles/). |
| Dados em arquivos GeoJSON/JSON no repositório | Toda alteração fica registrada e revisável. Sem banco de dados. |
| Lista de resultados junto ao mapa | Marcadores não são acessíveis por teclado; a lista é. |
| Áreas dos CRAS pela camada oficial do GeoSuzano | Fonte da Prefeitura, conferida com o diagnóstico 2026. |
| Abrigos sem endereço nem ponto | Protege quem mora neles; o validador exige. |
| Rota pelo endereço quando a posição é aproximada | O aplicativo de mapa acha o número melhor que o trecho da rua. |
| Arquivos `js/mapa.js` e `css/mapa.css` | Nomes novos evitam misturar versões guardadas no navegador. |

## Formato de um equipamento

`id`, `nome`, `categoria`, `subcategoria`, `endereco`, `bairro`, `territorio_cras`, `telefone`, `servicos[]`, `fonte{nome,url}`, `data_consulta`, `status`, `coordenada_precisao`, `posicao_aproximada`, `horario`, `observacao`.
