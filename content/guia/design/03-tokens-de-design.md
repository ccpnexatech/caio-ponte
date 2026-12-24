---
title: Tokens: a decisão visual em um lugar só
description: O que são design tokens, como nomeio e como um site ganha tema escuro e alto contraste.
uso: projeto
---

Token é um nome para uma decisão visual. Não "roxo", mas "ação".

```css
:root {
  --page: 246 246 253;
  --ink: 41 37 74;
  --action: 107 97 194;
}
:root[data-theme='dark'] {
  --page: 16 14 34;
  --ink: 240 241 253;
  --action: 131 131 224;
}
```

A tela usa `bg-page` e `text-ink`. Ela não sabe qual tema está ligado.

## Nome pela função

| Ruim | Bom |
|---|---|
| `purple-500` | `action` |
| `gray-light` | `line` |
| `dark-blue` | `ink` |

No tema escuro, "gray-light" vira mentira. "line" continua verdade.

## O teste

Este site tem três temas: claro, escuro e alto contraste. Criar o terceiro foi escrever uma lista de valores, sem abrir nenhum componente. Se você precisa mexer em componentes para criar um tema, ainda há cor solta neles.

> **Pratique:** procure `#` nos seus componentes. Cada resultado é uma decisão fora do lugar.
