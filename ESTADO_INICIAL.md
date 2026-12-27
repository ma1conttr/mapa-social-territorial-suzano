# Estado inicial e plano de continuidade

Atualizado em 27/12/2026. Este registro descreve a cópia obtida antes das alterações de desenvolvimento desta conversa.

## Ponto de retorno

- Repositório: [mapa-social-territorial-suzano](https://github.com/ma1conttr/mapa-social-territorial-suzano)
- Branch de origem: `main`
- Commit de origem: `5f965939e6a6411d92768e51b2592df6c7bb2a8a`
- Branch de trabalho criada: `codex/diagnostico-inicial`
- Site publicado: <https://ma1conttr.github.io/mapa-social-territorial-suzano/>
- A cópia local mantém o histórico Git completo. O ZIP inicial correspondente fica na pasta `../_seguranca-projetos-suzano/`.

Para voltar ao código original, consulte o ZIP inicial ou use o commit acima como referência no Git. Não faça reset da branch de trabalho se ela já tiver alterações posteriores.

## O que já existe

- Aplicação estática em HTML, CSS e JavaScript, com Leaflet.
- Busca e filtros por equipamento, serviço, bairro e categoria; consulta do CRAS de referência por bairro.
- GeoJSON de equipamentos, limite municipal, territórios dos CRAS e dados de categorias.
- Dados de CRAS, saúde, educação, serviços públicos, cultura, lazer e segurança.
- Áreas dos cinco CRAS representadas no mapa.
- Rotas, ligação, linguagem simples, ajuste de tamanho de letra, leitura em voz alta, localização próxima e relevo sombreado opcional.
- Os marcadores de todas as categorias aparecem na abertura; o filtro permite mostrar apenas categorias escolhidas.
- Validação local em `scripts/validar-dados.mjs`.
- Histórico remoto inclui a branch `codex/seguranca-palmeiras-relevo`, já integrada à `main`, e `mapa-icones-por-categoria`.

## Documentação existente

- `README.md`: objetivo, uso, estrutura, formato de dados, fontes e contribuição.
- `PROGRESSO.md`: funcionalidades concluídas e pendências de confirmação.
- `DECISOES_TECNICAS.md`: tecnologias, fontes e regras de privacidade.

## Pendências já registradas pelo projeto

- Confirmar posições e funcionamento atual da base da PM e do 1º DP de Palmeiras.
- Confirmar divergências de endereço e telefone de CRAS.
- Revalidar áreas territoriais diante da Lei Municipal nº 5.688/2025.
- Confirmar licença de reuso das camadas do GeoSuzano e atualizar dados de diferentes anos.
- Testar com leitor de tela e celular físico, e aprofundar localidades de Palmeiras.

## Próximas frentes autorizadas

1. Fazer revisão técnica da interface atual e de acessibilidade.
2. Implementar o controle global para ocultar e restaurar marcadores sem perder filtros.
3. Avaliar a contribuição comunitária com aprovação humana. GitHub Pages não armazena envios por si só; a solução precisa de um destino privado de formulários.
4. Integrar ligações pertinentes ao Guia de Benefícios após confirmar os destinos.
5. Atualizar a documentação de progresso e as fontes conforme cada etapa.

## Limites e decisões

- Não publicar alterações na versão pública durante o diagnóstico.
- Manter dados sem fonte como pendentes; não divulgar localizações sensíveis de acolhimento.
- Não presumir requisitos do sistema de relatório de campo: a conversa anterior correspondente não apareceu no histórico acessível desta sessão.
- Para cada atualização futura, gerar um ZIP datado antes de editar e registrar o que mudou, branch, commit e validação em `HISTORICO_BACKUPS.md`.
