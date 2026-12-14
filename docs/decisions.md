# Decisões

Uma linha por decisão, com o porquê. Para mudar uma decisão, abra antes um pull request que edita este arquivo.

1. Login de biblioteca testada, nunca caseiro. Porquê: login caseiro é a porta mais fácil de arrombar, e uma biblioteca testada já foi atacada e corrigida por milhares de pessoas.
2. Chave nunca no código. Porquê: o código vai para o GitHub e roda no navegador, então qualquer um que lê copia a chave e a conta chega para a imobiliária; chave fica em variável de ambiente, num arquivo `.env` que o Git ignora.
3. Cada corretora vê só os leads dela. Porquê: o lead é o ganha-pão de cada corretora e o dado pessoal do cliente; se uma vê os leads da outra, o cliente recebe duas ligações e a imobiliária perde a confiança dele.

Este protótipo ainda não tem login (veja "Limites desta versão" no `CLAUDE.md`). As decisões 1 e 3 valem a partir da primeira mudança que mexer em login ou acesso, e nenhuma mudança pode deixar as duas mais difíceis de aplicar.
