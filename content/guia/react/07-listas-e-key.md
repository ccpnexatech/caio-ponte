---
title: Listas, key e o bug do item errado
description: Para que serve a key, por que o índice causa defeito e quando virtualizar uma lista longa.
uso: dia-a-dia
---

A `key` diz ao React **quem é quem** entre um desenho e outro.

```tsx
{ordens.map((ordem) => <Linha key={ordem.id} ordem={ordem} />)}
```

## Por que o índice quebra

Imagine três linhas com um campo de texto em cada. Você apaga a primeira. Com `key={indice}`, o React acha que a **última** sumiu, e o texto digitado passa para a linha errada.

O índice só é seguro quando a lista nunca muda de ordem, não perde itens e não guarda estado.

## Lista longa

Desenhar mil linhas trava. As saídas, na ordem em que tento:

1. **Mostrar menos.** Busca e filtro resolvem a maioria dos casos.
2. **Paginar** no servidor.
3. **Virtualizar**, que desenha só o que está visível. No React Native, `FlatList` já faz isso.

## Detalhe de acessibilidade

Lista é `ul` com `li`. O leitor de tela anuncia "lista, 12 itens", e a pessoa sabe o tamanho antes de começar.

> **Pratique:** procure `key={index}` no seu projeto e pergunte: algum item pode sair do meio?
