---
title: O que uma API promete
description: Contrato, erro, repetição e limite: as quatro promessas que confiro antes de chamar uma API de pronta.
uso: projeto
---

Para quem consome, uma API é um conjunto de promessas. Confiro quatro.

1. **Formato.** O que entra e o que sai está escrito e é validado.
2. **Erro.** Ele diz o que houve e o que fazer.
3. **Repetição.** Mandar duas vezes não cria duas coisas.
4. **Limite.** Um cliente com defeito não derruba os outros.

## Erro com formato fixo

Existe um padrão para isso, o *Problem Details* (RFC 9457):

```json
{
  "type": "https://exemplo.com/erros/ordem-ja-avancou",
  "title": "Esta ordem já avançou",
  "status": 409,
  "detail": "Outra pessoa mudou a etapa. Atualize a tela."
}
```

Com formato igual em todo lugar, a tela trata erro em um ponto só.

## Status com significado

| Código | Quando |
|---|---|
| 400 ou 422 | O pedido está errado |
| 401 | Não sei quem é você |
| 403 | Sei quem é, e não pode |
| 404 | Não existe, ou não é da sua conta saber |
| 409 | Conflito com o estado atual |

> **Pratique:** provoque um erro em cada endpoint seu. As respostas têm o mesmo formato?
