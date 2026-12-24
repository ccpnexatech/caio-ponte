---
title: Onde guardar a sessão no Next.js
description: Por que tirei o token do navegador no OFIX e guardei a sessão em cookie httpOnly no servidor do site.
uso: projeto
---

Guardar o token no `localStorage` é fácil. Também é fácil para qualquer script malicioso ler.

## Como fiz no OFIX

A versão 2 guarda a sessão em cookie **httpOnly**, que o JavaScript da página não enxerga. O navegador fala com o servidor do site, e só o servidor do site fala com a API levando o token.

```ts
(await cookies()).set('sessao', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
})
```

A decisão está no [ADR 016](gh:ofix/tree/main/docs/adr).

## O que aprendi errando

- **Renovação em duas abas.** As duas tentam renovar ao mesmo tempo. Sem uma folga de alguns segundos, uma derruba a outra.
- **API fora não é sessão inválida.** Se a renovação falhar por demora, a pessoa continua conectada. Só desconecto quando a API **recusa** de verdade.

## Teste que vale a pena

Um teste de ponta a ponta tenta ler a sessão com `document.cookie` e precisa não achar nada.

> **Pratique:** abra o console no seu sistema logado e digite `localStorage`. Tem algo ali que você não mostraria?
