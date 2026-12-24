---
title: Critério de aceite em Gherkin, sem burocracia
description: Como escrevo Dado, Quando, Então para que negócio, desenvolvimento e teste leiam a mesma coisa.
uso: dia-a-dia
---

Gherkin é um formato de texto para descrever comportamento. Uso porque três pessoas diferentes leem e entendem a mesma frase.

```gherkin
Cenário: título recusado não derruba o lote
  Dado uma remessa com 3 títulos
  E um deles é um cheque
  Quando a remessa é avaliada
  Então 2 títulos seguem no lote
  E o cheque volta com o motivo da recusa
```

## Regras que sigo

- **Um cenário, um comportamento.** Se tem dois "Quando", são dois cenários.
- **Sem detalhe de tela.** "Quando toco no botão azul" quebra na primeira mudança de cor.
- **Sempre um cenário ruim.** O caminho feliz raramente é onde o sistema falha.

## Do texto ao teste

Cada cenário vira um teste com o mesmo nome. No FIDC, o próprio projeto falha se uma regra não estiver em nenhuma história ou em nenhum caso da coleção de homologação. Assim, o documento não envelhece longe do código.

Não uso Cucumber para executar o arquivo. O ganho, para mim, está em escrever junto. A execução fica no Jest ou no Newman.

> **Pratique:** escreva o cenário ruim da última tela que você entregou.
