---
title: CI: o portão que não tem dia ruim
description: O que rodo a cada mudança, em que ordem e por que o CI precisa ser rápido.
uso: dia-a-dia
---

Integração contínua é um computador que confere tudo, sempre, sem pressa e sem favor.

```yaml
jobs:
  verificar:
    steps:
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test
      - run: pnpm build
```

## A ordem

Do mais rápido ao mais lento. Se o lint falha em 10 segundos, ninguém espera 8 minutos para saber.

## O que mais coloco

- Teste de ponta a ponta em um trabalho paralelo.
- Regra de arquitetura: a camada de regra não importa framework.
- Comparação entre o schema e o banco migrado.
- Documento gerado que precisa estar em dia.

## Vermelho é de todo mundo

Se a branch principal está vermelha, é a primeira tarefa. Um CI que "às vezes falha" ensina o time a ignorar. Já corrigi teste instável em projeto meu exatamente por isso.

## Local igual ao CI

Um comando só, `pnpm check`, roda o mesmo que o CI. Descubro antes de enviar.

> **Pratique:** meça quanto seu CI demora para dizer "está errado". Passou de cinco minutos?
