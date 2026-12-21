# Decisões técnicas

| Decisão | Motivo |
|---|---|
| HTML, CSS e JavaScript puros, sem build | Fácil de manter e contribuir; publica direto no GitHub Pages. |
| Leaflet 1.9.4 por CDN, com verificação de integridade (SRI) | Leve e suficiente para marcadores e GeoJSON. |
| Mapa base do OpenStreetMap | Aberto. Se o acesso crescer, revisar a [política de uso dos tiles](https://operations.osmfoundation.org/policies/tiles/). |
| Dados em arquivos GeoJSON/JSON no repositório | Toda alteração fica registrada e revisável. Sem banco de dados. |
| Lista de resultados junto ao mapa | Marcadores não são acessíveis por teclado; a lista é. |
| Sem polígonos de bairros ou territórios | Ainda não há arquivo de limites validado; a página do CRAS liga um mapa dos territórios a avaliar. |

## Formato de um equipamento

`id`, `nome`, `categoria`, `subcategoria`, `endereco`, `bairro`, `territorio_cras`, `telefone`, `servicos[]`, `fonte{nome,url}`, `data_consulta`, `status`, `coordenada_precisao`, `observacao`.
