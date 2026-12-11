# Projeto de Conclusão 5 — QA com IA

Iterasys · Turma 148

## Objetivo

Automatizar o fluxo de localizar e abrir um artigo sobre Playwright a partir do menu **Resources** do site da Sauce Labs, seguindo os critérios registrados no Jira. [Site testado](https://www.saucelabs.com/)

**Ferramentas:** JavaScript, Node.js, npm, Playwright Test, Chromium, Jira, Codex e Jam.

[Vídeo da execução no Jam](https://jam.dev/c/03265a54-f772-47a7-8b6c-54efa2b283d5)

## SAUCE-1 — Consultar artigo sobre Playwright

> Como profissional de QA, quero localizar e acessar artigos sobre Playwright no site da Sauce Labs, para ampliar meus conhecimentos sobre automação de testes.

- **CA01** – Ao selecionar Playwright no menu Resources, a página de conteúdos sobre Playwright deve ser exibida.
- **CA02** – O artigo Getting Started with Playwright Testing deve estar disponível na página.
- **CA03** – Ao selecionar o artigo, a página correspondente deve ser aberta e apresentar o título correto.

[História e critérios no Jira](evidencias/SAUCE-1-historia-de-usuario.png) · [Conclusão do ticket no Jira](evidencias/SAUCE-1-conclusao.png)

## Uso da IA

O Codex usou a história e os critérios do Jira para gerar o cenário com uma etapa por critério. Também ajudou a executar o teste no Chromium e a conferir as verificações. Após as dificuldades com a captura de janela do Loom no macOS, o Codex configurou a gravação nativa do Playwright para uma execução e publicou o vídeo pelo Jam CLI. [Script do teste](tests/consultar-artigo-playwright.spec.js)

## Instalação e execução

Na raiz do projeto, com Node.js 20 ou superior, npm e acesso à internet, execute:

```sh
npm ci
npx playwright install chromium
npm test -- --browser chromium
```

Para acompanhar a execução com a janela do navegador aberta, use `npm test -- --browser chromium --headed`.

## Resultados

**Resultado da execução gravada em 11/12/2026:** o Playwright exibiu `1 passed (27.2s)` no terminal. O cenário SAUCE-1 passou com os três critérios atendidos. A gravação mostra a janela do navegador e o resultado do terminal está documentado abaixo.

| Critério | Resultado da execução gravada |
| --- | --- |
| CA01 | Aprovado. A seleção de **Playwright** em **Resources** abriu o hub com o endereço e o título esperados. |
| CA02 | Aprovado. O link **Getting Started with Playwright Testing** estava visível. |
| CA03 | Aprovado. O clique abriu a página do artigo com o endereço e o título esperados. |

As duas execuções válidas da E5 também passaram, em 7,3 s e 6,6 s. A tentativa inicial da E5 foi bloqueada ao iniciar o navegador por uma restrição do ambiente local, antes de avaliar os critérios.
