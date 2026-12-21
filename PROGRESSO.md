# Progresso

Atualizado em 21/12/2026.

## Feito

- Estrutura estática da aplicação (HTML, CSS, JavaScript, Leaflet).
- Mapa com zoom, contorno do município (IBGE) e marcadores.
- Busca por bairro, serviço ou equipamento; filtros por categoria e território.
- Ficha com endereço, território, serviços, fonte e data.
- Os 5 CRAS cadastrados.
- Bairros por território de CRAS e população por bairro (Censo 2022), pelo Diagnóstico Socioterritorial 2026.
- Validador de dados (`scripts/validar-dados.mjs`).
- Testado em navegador, em tamanho de computador e de celular emulado.
- Publicado na `main` e no GitHub Pages: <https://ma1conttr.github.io/mapa-social-territorial-suzano/> (conferido em 21/12/2026).

## Pendente de validação

- **Coordenadas dos CRAS:** são do trecho da rua, não do número. Confirmar em campo ou em fonte oficial.
- **Endereços divergentes** (página atual x notícia de 12/01/2022): Boa Vista (957 x 955), Centro (595 x 565) e Palmeiras (Rod. Índio Tibiriçá x Rua Sebastião Moreira, 198). Confirmar por telefone.
- **Territórios dos CRAS:** o diagnóstico informa que serão ajustados à Lei nº 5.688/2025. Não há limites desenhados.
- **População de Palmeiras:** há três recortes, que não são equivalentes: distrito Palmeiras de São Paulo, **25.544** (IBGE, Censo 2022, oficial); bairro Palmeiras, 27.755 (diagnóstico); soma dos 4 bairros do território do CRAS, 49.495 (calculada pelo projeto). Falta o responsável definir qual corresponde à "região de Palmeiras" do levantamento.

## Próximos passos

1. Loteamentos de Palmeiras: transcrever do anexo do diagnóstico (p. 231-235 do PDF), conferindo o bairro de cada um.
2. CREAS, serviços de convivência e acolhimento.
3. Saúde (fonte: CNES) e educação (fontes: INEP e Secretaria Estadual da Educação).
4. Serviços públicos, cultura e lazer, segurança.
5. Limites: avaliar o [mapa dos territórios e dos CRAS](https://drive.google.com/file/d/1Vy0o4Vyy-dQFxEMeka-JqIdnK8adCerL/view) ligado na página da Prefeitura (ainda não aberto; pode trazer posições exatas dos CRAS, e os territórios vão mudar com a Lei nº 5.688/2025).
6. Teste de acessibilidade com leitor de tela e em celular real.
7. Guia de contribuição (`CONTRIBUINDO.md`) e modelos de issue.
8. Indicadores sociais e populacionais, somente com fonte confiável.
