---
title: ADR: registrar a decisão para não discutir de novo
description: O que é um Architecture Decision Record, o modelo curto que uso e quando vale a pena escrever um.
uso: projeto
---

ADR é um texto curto que guarda uma decisão técnica: o contexto, o que foi escolhido e o preço. Fica no repositório, ao lado do código.

## O modelo

```md
# 0013. SQL puro com o driver pg

## Contexto
O que está acontecendo e por que preciso decidir agora.

## Decisão
O que vou fazer, em uma ou duas frases.

## Consequências
O que ganho e o que pago por isso.
```

A parte mais importante é **o que pago**. Decisão sem custo escrito é propaganda.

## Mudar de ideia faz parte

No Acessa Evento, a decisão 0004 escolheu o Prisma. A 0013 trocou por SQL puro, porque as partes críticas do projeto já seriam escritas em SQL. A antiga continua lá, marcada como substituída. Quem chega depois entende o caminho, e não só o resultado.

## Quando escrevo

- A escolha é difícil de desfazer.
- Alguém vai perguntar "por que não usou X?".
- Eu mesmo vou esquecer o motivo em três meses.

Formatação e nome de pasta não precisam de ADR.

> **Pratique:** escreva o ADR da ferramenta que você mais usa. Se não souber o que ela custa, descobriu um ponto cego.
