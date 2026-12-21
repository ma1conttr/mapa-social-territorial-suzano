# Progresso

Última atualização: 21/12/2026

## Concluído

- Inspeção do repositório: continha apenas `README.md`, `LICENSE` (MIT) e o commit inicial na `main`.
- Estrutura da aplicação: `index.html`, `css/style.css`, `js/app.js`.
- Mapa interativo (Leaflet + OpenStreetMap) centrado em Suzano, com zoom e navegação.
- Categorias de equipamentos (6) com cores, em `data/categorias.json`.
- Os 5 territórios de referência dos CRAS, em `data/territorios.json`, com áreas **pendentes de validação**.
- Estrutura de dados dos equipamentos (`data/equipamentos.geojson`), atualmente **vazia**.
- Filtros por categoria e território, busca por nome/bairro/endereço/serviço e lista de resultados.
- Ficha do equipamento (popup) com nome, categoria, endereço, bairro, território, serviços, situação do dado, fonte e data; campos sem dado mostram "Informação pendente".
- Layout para computador e celular.
- Testes em navegador (Chrome) com 2 registros fictícios **apenas em cópia temporária de teste**: carregamento, filtros, busca, ficha, layout de celular e ausência de erros de JavaScript. Os registros de teste não fazem parte do repositório.
- Documentação: `README.md`, `DECISOES_TECNICAS.md`, este arquivo.

## Pendente

- Publicar estes arquivos no repositório (o Claude não tem permissão de escrita no GitHub; envio manual).
- Ativar o GitHub Pages.
- Pesquisar e validar em fonte oficial as áreas de abrangência de cada CRAS (bairros e limites).
- Levantamento territorial de Palmeiras (bairros e localidades, limites, população específica, equipamentos). Sem dado oficial específico, informar a limitação.
- Cadastrar equipamentos reais, com fonte e data, categoria por categoria.
- Camada de limites territoriais no mapa (depende da validação acima).
- Indicadores sociais e populacionais (somente com dados confiáveis).
- Guia de contribuição (`CONTRIBUINDO.md`) e modelos de *issue*.
- Testes de acessibilidade mais detalhados (leitor de tela).

## Próximo passo sugerido

Publicar a versão inicial e ativar o GitHub Pages; em seguida, começar a pesquisa oficial dos CRAS e de Palmeiras.
