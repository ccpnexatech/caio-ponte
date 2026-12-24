---
title: Quais testes escrevo, e quantos
description: Regra, tela e jornada: como distribuo os testes e o que cada tipo prova.
uso: dia-a-dia
---

Teste é uma aposta: gasto tempo agora para não gastar depois. Aposto em três níveis.

| Tipo | Prova que | Ferramenta | Quantidade |
|---|---|---|---|
| Regra | O cálculo está certo | Jest, Vitest | Muitos |
| Tela | A pessoa consegue usar | Testing Library | Vários |
| Jornada | As partes funcionam juntas | Playwright, Detox | Poucos |

## Números de um projeto real

O OFIX tem 569 testes de regra, API e tela, e 39 de ponta a ponta. Os primeiros rodam em segundos e dizem **onde** quebrou. Os outros demoram minutos e dizem **que** quebrou.

## O que testo primeiro

O que custa caro se falhar: dinheiro, permissão e dado de outra pessoa. Tela de "sobre" pode esperar.

## O que não testo

Se a biblioteca funciona. Se a cor é azul. Detalhe interno que pode mudar sem ninguém perceber.

> **Pratique:** liste os três piores defeitos que seu sistema poderia ter. Existe um teste para cada um?
