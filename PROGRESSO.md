# Progresso

Atualizado em 27/12/2026.

## Feito

- Estrutura estática da aplicação (HTML, CSS, JavaScript, Leaflet).
- Mapa com zoom, contorno do município (IBGE) e marcadores.
- Busca por bairro, serviço ou equipamento; botões por categoria e consulta do CRAS por bairro.
- Ficha com endereço, território, serviços, fonte e data.
- Os 5 CRAS cadastrados.
- 25 UBS/USF cadastradas a partir do CNES (consulta em 21/12/2026). A unidade do Centro de Detenção Provisória ficou de fora. O GeoSuzano acrescentou outras unidades de saúde.
- Educação: 46 unidades estaduais (arquivo da Secretaria da Educação, 06/2025, incluindo o centro de línguas; a classe hospitalar ficou de fora), 72 escolas municipais e 29 creches conveniadas (site da Prefeitura).
- Bairros por território de CRAS e população por bairro (Censo 2022), pelo Diagnóstico Socioterritorial 2026.
- Validador de dados (`scripts/validar-dados.mjs`).
- Testado em navegador, em tamanho de computador e de celular emulado.
- Publicado na `main` e no GitHub Pages: <https://ma1conttr.github.io/mapa-social-territorial-suzano/> (conferido em 21/12/2026).
- Equipamentos das camadas oficiais do GeoSuzano: assistência social, saúde, escolas municipais, cultura, esporte, praças, serviços ao cidadão e Guarda Civil; Poupatempo. Total na época: 337.
- Áreas dos 5 CRAS desenhadas e coloridas (GeoSuzano, 11/12/2026; conferem com os 25 bairros da Tabela 17).
- Botões “Como chegar” (Google Maps, Waze, Mapas do iPhone) e “Ligar”.
- Tela em linguagem simples: botões por necessidade, letra maior, leitura em voz alta, “perto de mim” e “qual CRAS atende meu bairro”.
- Base da PM e 1º DP de Palmeiras no mapa (total: 339 equipamentos).
- Visual de aplicativo como página principal, com painel que arrasta, animações e botão de relevo sombreado (2D). `novo.html` redireciona.
- Ao abrir, o mapa mostra todos os lugares com o ícone da categoria; o filtro deixa só os escolhidos.
- Controle “Locais” no mapa oculta e restaura todos os marcadores sem apagar a lista nem os filtros selecionados.
- Verificação local em desktop: alternar “Locais” escondeu os pontos, manteve as áreas dos CRAS e restaurou os mesmos pontos; a categoria Saúde e seus resultados permaneceram selecionados.
- Em atualização local: a opção “Todos” restaura a camada de marcadores; “Locais em verificação” é uma sétima categoria com registros `pendente` e `estimado`, cada um identificado na lista.
- Em atualização local: abaixo das categorias há uma orientação para contar ao educador social sobre locais que faltam. O formulário online e privado para contribuições ainda não foi configurado.
- Em atualização local: abaixo das categorias há uma orientação para compartilhar sugestões com o educador social, que poderá repassar os dados para revisão antes da atualização pública.
- Em atualização local: “Voltar ao começo” espera o retorno da navegação e o redimensionamento do mapa antes de enquadrar novamente Suzano.


## Pendente de validação

- 1º DP de Palmeiras: posição informada por morador e número 12.725 não confirmados por fonte oficial.
- Base da PM de Palmeiras: a fonte (Lei 5.406/2022) não comprova que funciona hoje.
- Endereços divergentes dos CRAS (Boa Vista 957 x 955; Centro 595 x 565; Palmeiras). Confirmar por telefone.
- Áreas dos CRAS em revisão pela Lei nº 5.688/2025. A camada anterior do GeoSuzano (`Setores_Cras`, 2024) difere em parte, sobretudo entre Palmeiras e Casa Branca: confirmar qual a Secretaria aplica hoje.
- Telefones do CRAS Boa Vista (4934-5740 x 4749-4325) e do CRAS Centro (4747-1341 x 4748-5876) divergem entre a página da unidade e o GeoSuzano. Ligar para confirmar.
- UBS Boa Vista (GeoSuzano) pode ser a mesma unidade que a UBS Octacílio Schiavi: confirmar.
- Camada de serviços públicos é de 2023; segurança, de 2024; saúde e educação municipal, de 2025.
- 3 escolas municipais aparecem na camada e não na página da Prefeitura, e a NUDI Monte Sion só na página.
- Licença de reuso dos dados do GeoSuzano não conferida.
- População de Palmeiras: distrito 25.544 (IBGE), bairro 27.755 e território do CRAS 49.495 (soma do projeto) não são equivalentes.

## Próximos passos

1. Demais delegacias, bibliotecas e ensino técnico (não há camada oficial no GeoSuzano).
2. Escolas particulares.
3. Teste com pessoas do público-alvo, leitor de tela e celular real.
4. Loteamentos de Palmeiras.
5. Guia de contribuição (`CONTRIBUINDO.md`) e modelos de issue.
6. Indicadores sociais, somente com fonte confiável.

- Primeira rodada de acessibilidade visual: orientação inicial em linguagem direta, busca com rótulo explícito para equipamento, serviço, rua ou bairro e categorias mais confortáveis de tocar em telas estreitas.
- Verificação local em tela estreita: categorias reorganizadas em duas colunas; rótulos e controles maiores. A interface ainda precisa de teste com pessoas idosas, leitor de tela e aparelhos reais.
- Ajuste visual do controle “Locais”: azul quando ligado e branco quando desligado. Ao abrir a ficha de um lugar, o marcador selecionado permanece no mapa mesmo com a camada geral de locais desligada.
- Atualização publicada na `main` (commit `041be36`): o Cemitério Parque Colina dos Ipês foi agrupado com “Cemitério e velório”, mantendo a indicação de unidade particular; a legenda “Cores dos CRAS” foi movida para o painel abaixo dos resultados, sem cobrir o mapa.

## Proposta para smartphone — em revisão

Mapa ao centro, categorias à esquerda e controles redondos alinhados à direita. Ao escolher uma categoria, os pontos e resultados correspondentes aparecem no mapa. Esta versão está em revisão.
