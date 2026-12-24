---
title: Quebrar o trabalho em fatias que funcionam
description: Fatias verticais entregam algo que dá para usar. Fatias horizontais entregam só promessa. Veja a diferença.
uso: conceito
---

Dá para cortar um projeto de dois jeitos.

**Horizontal:** primeiro todo o banco, depois toda a API, depois todas as telas. Só funciona no fim.

**Vertical:** uma jornada inteira, bem estreita, do banco à tela. Funciona desde a primeira semana.

## Exemplo no OFIX

A primeira fatia não foi "cadastro completo de clientes". Foi: abrir uma ordem, avançar uma etapa e ver isso no histórico. Ela passou por banco, API, permissão e tela. Quando ficou de pé, eu já sabia que a arquitetura aguentava.

## Como acho a primeira fatia

- Qual é o menor caminho que alguém de fora entende?
- Ele passa por todas as camadas?
- Ele testa a parte que mais me preocupa?

Se a parte arriscada fica para o fim, a fatia está errada.

## O limite

Fatia vertical não é desculpa para código provisório. Cada uma sai com teste, erro tratado e tela decente. O que fica de fora é **escopo**, não qualidade.

> **Pratique:** liste as camadas do seu projeto e escreva uma jornada que toque em todas com no máximo três telas.
