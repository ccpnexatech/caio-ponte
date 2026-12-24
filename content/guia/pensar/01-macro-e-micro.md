---
title: Macro e micro: as duas distâncias de um projeto
description: Como alterno entre a visão do sistema inteiro e o detalhe de uma função, e por que misturar as duas atrasa o trabalho.
uso: conceito
---

Todo projeto tem duas distâncias. No **macro**, eu pergunto para quem é, qual regra resolve e o que acontece se falhar. No **micro**, pergunto como esta função se comporta com lista vazia.

O erro que mais vejo, inclusive em mim, é discutir nome de variável quando ainda não se sabe qual é a regra. O contrário também existe: desenhar cinco serviços para um formulário de três campos.

## Como separo

| Macro | Micro |
|---|---|
| Quem usa e em que situação | O que a função recebe e devolve |
| Qual regra de negócio manda | Qual caso de borda quebra |
| Onde fica a fronteira entre partes | Como o nome explica a intenção |
| O que não vamos fazer | O que o teste precisa provar |

## Na prática

No OFIX, a decisão macro foi: uma empresa nunca vê dados de outra. Ela cabe em uma frase. A decisão micro que veio dela foi uma extensão do Prisma que coloca o filtro de empresa em toda consulta e lança erro quando ele falta.

A ordem importa. Se eu começasse pelo código, teria escrito o filtro à mão em cada consulta e esquecido em alguma.

> **Pratique:** pegue sua tarefa atual e escreva uma frase macro ("esta tela existe para...") e uma micro ("esta função precisa..."). Se a primeira não sair, ainda não é hora de abrir o editor.
