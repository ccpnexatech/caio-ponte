---
title: Desempenho no React: medir antes de memorizar
description: O que olho primeiro quando uma tela React está lenta e por que memo quase nunca é o começo.
uso: projeto
---

Quando uma tela está lenta, a primeira ideia costuma ser `useMemo`. Quase nunca é o problema.

## A ordem que sigo

1. **Baixa demais?** Olho o tamanho do JavaScript. Biblioteca pesada na primeira tela custa mais que qualquer cálculo.
2. **Imagem grande?** Costuma ser o maior arquivo da página.
3. **Pede dados em fila?** Três chamadas em sequência que poderiam ser juntas.
4. **Redesenha demais?** Só agora abro o Profiler.

## Um caso deste site

A página inicial carregava 222 kB de JavaScript. Movi o conteúdo de cada projeto para a própria página, tirei uma biblioteca de animação e deixei os componentes no servidor. Caiu para cerca de 122 kB, sem um `memo` sequer.

## E o React Compiler?

Ele aplica a memorização sozinho na hora do build. Reduz ainda mais o motivo de escrever `useMemo` à mão, mas não conserta imagem de 3 MB.

> **Pratique:** rode o build de produção e anote o tamanho da página principal. Tire a maior dependência e compare.
