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

## Licença

Código sob a [licença MIT](LICENSE). O nome e a marca Win the AI Shift não entram nela: veja o [TRADEMARKS.md](TRADEMARKS.md).

Win the AI Shift™ · by FESB
