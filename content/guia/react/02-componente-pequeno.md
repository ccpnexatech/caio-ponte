---
title: Quando dividir um componente
description: Três sinais de que um componente precisa ser dividido e um sinal de que você dividiu demais.
uso: dia-a-dia
---

Não divido por número de linhas. Divido por **motivo de mudança**.

## Sinais de que está grande

1. Preciso rolar a tela para lembrar o que um estado faz.
2. Dois pedaços mudam por motivos diferentes.
3. O nome precisa de "e": `ListaEFiltroECadastro`.

## Sinal de que dividi demais

Abro cinco arquivos para entender um botão. Componente de três linhas usado uma vez só esconde mais do que explica.

## A divisão que mais uso

```tsx
// a página busca os dados e compõe
export default async function OrdensPage() {
  const ordens = await listarOrdens()
  return <ListaDeOrdens ordens={ordens} />
}

// o componente só mostra o que recebe
export function ListaDeOrdens({ ordens }: { ordens: Ordem[] }) {
  if (ordens.length === 0) return <SemOrdens />
  return <ul>{ordens.map((o) => <LinhaDaOrdem key={o.id} ordem={o} />)}</ul>
}
```

A página sabe **de onde** vem. O componente sabe **como** mostrar. Dá para testar a lista sem servidor.

> **Pratique:** no seu maior componente, anote ao lado de cada estado quem o usa. Os grupos que não se cruzam são componentes diferentes.
