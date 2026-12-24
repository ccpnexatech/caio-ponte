---
title: useEffect: quando usar e quando evitar
description: O useEffect serve para sincronizar com algo fora do React. Os casos em que ele é a resposta errada.
uso: dia-a-dia
---

`useEffect` existe para **sincronizar com algo de fora do React**: um evento do navegador, um temporizador, uma biblioteca de mapa.

```tsx
useEffect(() => {
  const aoTeclar = (e: KeyboardEvent) => e.key === 'Escape' && fechar()
  window.addEventListener('keydown', aoTeclar)
  return () => window.removeEventListener('keydown', aoTeclar)
}, [fechar])
```

A função devolvida limpa. Sem ela, cada montagem deixa um ouvinte para trás.

## Onde ele é a resposta errada

**Calcular um valor.** Se dá para derivar, derive:

```tsx
// não precisa de estado nem de efeito
const total = itens.reduce((soma, i) => soma + i.preco, 0)
```

**Responder a um clique.** A lógica vai no próprio clique, não em um efeito que observa o que o clique mudou.

**Buscar dados da página.** No Next.js, busco no servidor. No celular, uso uma camada de busca com cache.

## Minha pergunta de revisão

"Com o que isto está sincronizando?" Se a resposta for "com outro estado", o efeito sai.

> **Pratique:** procure um `useEffect` que só chama `setAlgo`. Tente apagar e calcular direto.
