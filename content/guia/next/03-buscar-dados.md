---
title: Buscar dados no Next.js sem cascata
description: Busca no servidor, chamadas em paralelo e streaming com Suspense, com o motivo de cada um.
uso: projeto
---

No App Router, a página pode ser `async` e buscar direto:

```tsx
export default async function Painel() {
  const [resumo, ordens] = await Promise.all([buscarResumo(), buscarOrdens()])
  return <Tela resumo={resumo} ordens={ordens} />
}
```

## Cuidado com a fila

Dois `await` seguidos esperam um pelo outro. Se cada um leva 300 ms, a página leva 600. Com `Promise.all`, leva 300.

## Quando uma parte é lenta

`Suspense` entrega o que está pronto e deixa o espaço do resto:

```tsx
<Suspense fallback={<EsqueletoDoGrafico />}>
  <Grafico />
</Suspense>
```

O esqueleto precisa ter o **tamanho final**. Se for menor, a página pula quando o dado chega.

## Tempo limite sempre

Toda chamada externa tem limite. No OFIX, a API gratuita pode levar quase um minuto para acordar, então o limite é longo e a tela avisa o que está acontecendo. Em uma API sempre ligada, eu usaria poucos segundos.

> **Pratique:** conte os `await` em sequência da sua página mais lenta. Quais dependem mesmo do anterior?
