---
title: Dinheiro em centavos, nunca em decimal
description: Por que 0,1 + 0,2 não dá 0,3 e como guardo valores sem erro do banco à tela.
uso: projeto
---

```js
0.1 + 0.2 // 0.30000000000000004
```

O computador guarda decimal em base 2, e 0,1 não cabe exato. Em um orçamento, a diferença aparece na soma, e o cliente percebe.

## Minha regra

Todo valor é **inteiro em centavos**, do banco à tela. O nome do campo avisa:

```ts
const subtotalCents = item.quantity * item.unitPriceCents
```

Só a tela transforma em reais:

```ts
new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100)
```

## A entrada é o ponto fraco

A pessoa digita `1.234,56`. Se você usar `parseFloat`, vira 1,234. Escrevi uma função só para isso e um teste com os formatos que as pessoas realmente digitam.

## E a divisão?

R$ 100,00 em três parcelas dá 33,33 três vezes, e sobra 1 centavo. Decida **quem recebe** a sobra, normalmente a primeira parcela, e escreva essa regra.

> **Pratique:** procure `float`, `Float` ou `parseFloat` perto de dinheiro no seu projeto.
