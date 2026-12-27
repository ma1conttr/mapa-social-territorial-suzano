# Histórico de backups e atualizações

Não substituir cópias anteriores. Os ZIPs ficam um nível acima, em `../_seguranca-projetos-suzano/`.

| ID | Data | Branch | Commit de origem do backup | Arquivo | Conteúdo preservado |
| --- | --- | --- | --- | --- | --- |
| M00 | 27/12/2026 | `main` | `5f965939e6a6411d92768e51b2592df6c7bb2a8a` | `mapa-social-territorial-suzano_2026-12-27_00-inicial.zip` | Cópia integral antes do trabalho local. |
| M01 | 27/12/2026 | `codex/diagnostico-inicial` | `7e081dc` | `mapa-social-territorial-suzano_2026-12-27_01-antes-controle-marcadores.zip` | Estado anterior ao controle global de marcadores. |
| M02 | 27/12/2026 | `codex/diagnostico-inicial` | `b5c7945` | `mapa-social-territorial-suzano_2026-12-27_02-antes-reformulacao-acessivel.zip` | Estado anterior à primeira rodada de navegação acessível. |
| M03 | 27/12/2026 | `codex/diagnostico-inicial` | `475ea0c` | `mapa-social-territorial-suzano_2026-12-27_03-antes-ajustes-visuais-selecao.zip` | Estado anterior a esta rodada de ajustes visuais e seleção no mapa. |
| M04 | 27/12/2026 | `codex/diagnostico-inicial` | `19df3cb` | `mapa-social-territorial-suzano_2026-12-27_04-antes-ordem-guia-e-retorno.zip` | Estado anterior aos ajustes de filtros e navegação do guia. |
| M05 | 27/12/2026 | `codex/diagnostico-inicial` | `eea5102` | `mapa-social-territorial-suzano_2026-12-27_05-antes-ajuste-guia-tema.zip` | Estado anterior aos ajustes visuais seguintes. |
| M06 | 27/12/2026 | `codex/diagnostico-inicial` | `eea5102` | `mapa-social-territorial-suzano_2026-12-27_06-antes-cartoes-resumidos.zip` | Estado anterior à abertura progressiva dos cartões do guia. |

| M08 | 27/12/2026 | `main` | `d9af196` | `mapa-social-territorial-suzano_2026-12-27_08-antes-icones-navegacao.zip` | Estado anterior aos ícones dos aplicativos e ao tema escuro. |
## Atualização 27/12/2026

- Commit: `be4287e` — controle “Locais” azul quando ligado e branco quando desligado; o ponto escolhido permanece visível quando os demais estão ocultos.
- Ponto de retorno: backup M03 acima.
- Validação: `node --check js/mapa2.js`; `node scripts/validar-dados.mjs` (339 equipamentos); `git diff --check`.

## Atualização publicada em 27/12/2026

- Commit `74d66b6`: adiciona “Locais em verificação”, mostra estado de confirmação/posição e orienta sugestões ao educador social.
- Ponto de retorno imediatamente anterior: backup M06.
- Verificação: 339 equipamentos válidos; a nova categoria foi conferida na prévia local.
- ZIP da prévia: `../_previsualizacao-local/Mapa-Social-Suzano_atualizacao-03.zip`.
- Atualização enviada ao branch `main` do GitHub.

| M08 | 27/12/2026 | `main` | `d9af196` | `mapa-social-territorial-suzano_2026-12-27_08-antes-icones-navegacao.zip` | Estado anterior aos ícones dos aplicativos e ao tema escuro. |
## Atualização 27/12/2026 — acessibilidade visual

- Commit 1718022: adiciona ícones aos destinos Google Maps, Waze e Mapas (iPhone), remove o botão “Ouvir” das fichas e acrescenta tema escuro com preferência inicial do dispositivo e escolha manual persistente.
- Ponto de retorno anterior: M08, mapa-social-territorial-suzano_2026-12-27_08-antes-icones-navegacao.zip.
- Verificações: sintaxe JavaScript e git diff --check.

## Atualização 13 — 27/12/2026
- Removida a frase introdutória repetitiva da tela inicial do mapa para liberar espaço às opções de busca.
- Prévia: ../_previsualizacao-local/Mapa-Social-Suzano_atualizacao-13.zip.

## Atualização 15 — 27/12/2026
- Adicionado o Cemitério Parque Colina dos Ipês na categoria Serviços públicos e cidadania, com subcategoria Cemitério particular, coordenadas do link enviado e contato/publicação da administração.
- Mantida a identificação clara de que esta unidade é particular; os cemitérios municipais já cadastrados permanecem separados.
- Prévia: ../_previsualizacao-local/Mapa-Social-Suzano_atualizacao-15.zip.
- Backup anterior: ../_seguranca-projetos-suzano/Mapa-Social-Suzano_2026-12-27_15-antes-cemiterio-colina.zip.

## Atualização 16 — 27/12/2026
- O Cemitério Parque Colina dos Ipês agora aparece junto aos cemitérios e velórios, identificado como particular.
- O painel “Cores dos CRAS” foi movido para o conteúdo abaixo dos resultados, sem cobrir a cidade no mapa.
- Backup anterior: ../_seguranca-projetos-suzano/Mapa-Social-Suzano_2026-12-27_16-antes-corrigir-categoria-cemiterio.zip.
- Prévia: ../_previsualizacao-local/Mapa-Social-Suzano_atualizacao-16.zip.
