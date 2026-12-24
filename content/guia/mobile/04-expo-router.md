---
title: Expo Router: navegação por arquivos
description: Como organizo rotas, abas e telas protegidas, e por que as telas não conhecem o roteador.
uso: projeto
---

O Expo Router transforma pastas em telas, como o Next.js faz na web.

```
src/app/
  _layout.tsx         quem pode ver o quê
  entrar.tsx
  (abas)/
    agenda.tsx
    ingresso.tsx
  atividade/[id].tsx  abre por link direto
```

## Telas protegidas

```tsx
<Stack>
  <Stack.Protected guard={!sessao}>
    <Stack.Screen name="entrar" />
  </Stack.Protected>
  <Stack.Protected guard={!!sessao}>
    <Stack.Screen name="(abas)" />
  </Stack.Protected>
</Stack>
```

A regra de acesso fica em um lugar, e não repetida em cada tela.

## Uma decisão que valeu

O arquivo da rota é fino: lê a sessão e passa a navegação por função para a tela. A tela fica em `src/features` e **não importa o roteador**. Assim eu testo a tela sem simular navegação.

## Ganho escondido

Link direto funciona sozinho. Uma notificação abre a palestra certa, e o botão voltar do Android faz o que a pessoa espera.

> **Pratique:** envie para si mesmo um link que abra uma tela interna do seu app. O voltar leva para onde?
