# CRM da Amanda

[English](README.md)

Um CRM pequeno para uma imobiliária pequena: cinco corretoras, um chefe e a Amanda, a assistente comercial que distribui os leads e cobra cada retorno.

> **Versão didática. Não use com dado real.** Todos os nomes, telefones e imóveis daqui são fictícios.

## O que ele faz

- **Funil**: leads por etapa, do novo ao fechado.
- **Leads**: busca, filtro por etapa, de quem é cada lead e quando foi o último contato.
- **Novo lead** e **detalhe do lead**: contato, etapa, anotações, imóvel de interesse e lembretes.
- **Imóveis**: a carteira da imobiliária, com a situação e quantos leads estão interessados.
- **Lembretes**: cada visita e cada retorno, separados por dia.
- Interface em inglês e em português.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:5173.

## O que esta versão ainda não tem

Esta é a versão que "funciona no meu notebook". Roda num computador só, e é isso. Faltam três coisas para a equipe usar:

1. **Onde o código fica guardado**: histórico das versões e mudança revisada antes de entrar.
2. **Onde ele roda**: um servidor, para as corretoras abrirem no celular.
3. **Quem pode entrar**: login de verdade, para cada corretora ver só os leads dela. Hoje, o menu "Eu sou" é só um menu: qualquer pessoa escolhe qualquer perfil, e todo mundo vê tudo.

## Curso e vídeos

Este repositório é o exemplo que acompanha o curso e o canal Win the AI Shift. Cada aula que muda o CRM ganha uma etiqueta (tag) aqui, congelada depois da revisão da aula, para você comparar um passo com o seguinte.

| # | Etiqueta | Aula | O que o CRM ganha | Situação |
|---|---|---|---|---|
| 1 | `m1-a4` | M1.4 · Rode o CRM da Amanda no seu computador | v0, esta versão | Rascunho (`rascunho-m1-a4`) |
| 2 | `m1-a6` | M1.5 e M1.6 · Uma página antes do código | Especificação e memória do projeto | Em breve |
| 3 | `m2-*` | M2 · Muro 1: guarde o seu código | GitHub, branches, pull requests | Em breve |
| 4 | `m3-*` | M3 · A IA que não esquece | Memória estruturada, funil por PR | Em breve |
| 5 | `m4-*` | M4 · Muro 2: ponha no servidor | Versão de teste e oficial, voltar atrás | Em breve |
| 6 | `m5-*` | M5 · Muro 3: login e permissões | Cada corretora vê só os leads dela | Em breve |
| 7 | `m6-*` | M6 · Qualidade que se audita | Testes e revisão automática | Em breve |

Vídeo 1, "Ela fez um CRM com Claude Code num fim de semana. E bateu em 3 muros": [wintheaishift.com/pt/v/v1](https://wintheaishift.com/pt/v/v1) (português) e [wintheaishift.com/v/v1](https://wintheaishift.com/v/v1) (inglês), com o PDF grátis "O checklist dos 3 muros".

## Licença

Código sob a [licença MIT](LICENSE). O nome e a marca Win the AI Shift não entram nela: veja o [TRADEMARKS.md](TRADEMARKS.md).

Win the AI Shift™ · by FESB
