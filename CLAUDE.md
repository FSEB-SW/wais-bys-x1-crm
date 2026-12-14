# CRM da Amanda

CRM pequeno para uma imobiliária com cinco corretoras, um chefe e uma assistente comercial (a Amanda).
Versão didática: só dados fictícios, roda num computador só.

## Comandos

- `npm install`: instala as dependências
- `npm run dev`: roda local em http://localhost:5173
- `npm run build`: confere os tipos e gera o build em `dist/`
- `npm run verificar`: tipos, lint e a checagem de cores do design system
- `npm run e2e`: testes de ponta a ponta (Playwright)

## Estrutura

- `src/pages/`: um arquivo por tela (Pipeline, Leads, LeadForm, LeadDetail, Listings, Reminders)
- `src/data/`: tipos, dados de exemplo (`seed.ts`) e o armazenamento, que fica no navegador (localStorage)
- `src/i18n.tsx`: todo texto da tela, em inglês e em português
- `src/whoami.ts`: o seletor "Eu sou"
- `src/ds/`: cópia do design system do Win the AI Shift; não mexa nela aqui
- `src/styles.css`: o layout do CRM

## Convenções

- Todo texto que aparece na tela passa por `t()`, com a chave nos dois idiomas.
- Cores e fontes só dos tokens do design system (`var(--cor-*)`, `var(--texto-*)`); nada de hexadecimal.
- Os dados de exemplo são fictícios: telefones `555-01xx`, e-mails `@example.com`.
- As rotas usam o hash: `#/pipeline`, `#/leads`, `#/leads/new`, `#/leads/:id`, `#/listings`, `#/reminders`.

## Decisões e termos

Leia antes de qualquer mudança. Decisão só muda por pull request que edita o arquivo dela.

- Decisões, cada uma com o porquê: @docs/decisions.md
- Glossário: @docs/glossary.md

## Como a gente trabalha

- Toda mudança passa por pull request; ninguém mexe direto na `main`.
- Uma mudança por branch. O resumo do pull request diz o que muda em palavras simples, em inglês e em português (`.github/pull_request_template.md`).
- As checagens (tipos, lint, cores, e2e) precisam estar verdes antes do merge.

## Limites desta versão

- Sem login. "Eu sou" não é autenticação: qualquer pessoa escolhe qualquer perfil, e todo mundo vê todos os leads.
- Os dados ficam só neste navegador. Nada é compartilhado entre computadores, e não tem backup de nada.
