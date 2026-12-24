---
title: Animação com propósito, e quase sempre em CSS
description: Quando uma animação ajuda, como faço sem JavaScript e como respeito quem prefere menos movimento.
uso: projeto
---

Animação boa responde a uma pergunta: de onde isto veio? para onde foi? terminou?

## O que animo

- Entrada de algo que a pessoa pediu, como um menu.
- Mudança de etapa, para mostrar progresso.
- Confirmação de que o toque funcionou.

## Só duas propriedades

`transform` e `opacity` não obrigam o navegador a recalcular a página. Animar `height` ou `top` pode travar em celular simples.

```css
@keyframes subir { from { transform: translateY(24px); } }
.cartao { animation: subir 500ms cubic-bezier(0.16, 1, 0.3, 1) both; }

@media (prefers-reduced-motion: reduce) {
  .cartao { animation: none; }
}
```

## Aparecer ao rolar, sem biblioteca

Navegadores atuais aceitam `animation-timeline: view()`, que liga a animação à rolagem. Uso neste site. Onde não há suporte, o conteúdo aparece parado, e nada se perde.

## A regra

O título principal nunca começa invisível. Quem chega precisa ler antes de admirar.

> **Pratique:** ative "reduzir movimento" no seu sistema e navegue no seu site. Algo sumiu?
