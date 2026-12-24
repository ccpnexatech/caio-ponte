---
title: React em uma ideia: a tela é uma função do estado
description: O conceito central do React explicado sem jargão, com o exemplo que uso para ensinar quem está começando.
uso: dia-a-dia
---

React é uma biblioteca para montar interfaces com componentes. A ideia central cabe em uma linha: **a tela é o resultado do estado**.

```tsx
function Contador() {
  const [total, setTotal] = useState(0)
  return <button onClick={() => setTotal(total + 1)}>Cliques: {total}</button>
}
```

Eu não mando o botão trocar o texto. Eu mudo `total`, e o React recalcula o que aparece.

## Por que isso ajuda

Sem essa ideia, cada evento mexe em um pedaço da página, e duas partes discordam. Com ela, existe um lugar só para olhar quando algo está errado: o estado.

## Onde uso

Na empresa, em telas administrativas e sistemas internos. Em projetos próprios, com Next.js no OFIX e neste site. No celular, a mesma ideia continua no React Native.

## O que React não é

Não é um framework completo. Rotas, dados e build vêm de fora. Por isso quase sempre uso com [Next.js](guia:next/o-que-e-next) na web e com [Expo](guia:mobile/o-que-e-expo) no celular.

> **Pratique:** descreva uma tela que você conhece só pelos estados dela, sem citar nenhum elemento visual.
