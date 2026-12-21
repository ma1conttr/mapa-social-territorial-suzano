# Decisões técnicas

| Decisão | Escolha | Motivo |
|---|---|---|
| Linguagem | HTML, CSS e JavaScript puros | Sem ferramentas de compilação; qualquer pessoa consegue ler e editar. |
| Biblioteca de mapa | Leaflet 1.9.4 (via CDN, com verificação de integridade) | Leve, estável, boa acessibilidade e documentação. MapLibre fica como opção futura se for preciso mapas vetoriais. |
| Mapa base | OpenStreetMap | Aberto e gratuito. Atribuição exibida no mapa e no rodapé. |
| Formato dos dados | GeoJSON (equipamentos) e JSON (categorias e territórios) | Padrão aberto, fácil de editar e revisar no GitHub. |
| Marcadores | `circleMarker` coloridos por categoria | Evita imagens externas de ícones e funciona sem arquivos extras. |
| Hospedagem | GitHub Pages (planejada) | Gratuita e integrada ao repositório. Ainda não configurada. |
| Segurança | Conteúdo dos dados é inserido com `textContent` | Impede que texto malicioso em um dado vire código na página. |
| Dados ausentes | Campo `null` → "Informação pendente" | Cumpre o princípio de não inventar dados. |

## Observações

- A página precisa ser servida por HTTP (GitHub Pages ou servidor local) para carregar os arquivos de dados.
- O centro inicial do mapa é apenas uma vista de abertura sobre Suzano; não é dado oficial de limite territorial.
