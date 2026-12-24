---
title: Cache no Next.js: o que mudou e como penso
description: Do cache automático ao cache explícito com "use cache", e a pergunta que decide o tempo de vida.
uso: projeto
---

Cache guarda uma resposta para não refazer o trabalho. O difícil não é guardar. É saber **quando jogar fora**.

## O que mudou

Nas primeiras versões do App Router, o Next guardava muita coisa sozinho, e era comum ver dado velho sem saber de onde. No Next 16, a direção é a contrária: o cache é **explícito**. Você marca com `"use cache"` o que pode ser guardado.

```ts
export async function listarFiliais() {
  'use cache'
  cacheLife('hours')
  cacheTag('filiais')
  return buscarNoBanco()
}
```

E quando algo muda, você invalida pela etiqueta.

## A pergunta que decide

"Se a pessoa vir isto com 10 minutos de atraso, alguém perde algo?"

- Endereço da filial: não. Guardo por horas.
- Etapa da ordem de serviço: sim. Não guardo.
- Texto deste guia: nunca muda sem publicar. Fica pronto no build.

## Regra de segurança

Dado de uma pessoa nunca entra em cache compartilhado. Um erro aqui mostra o pedido de um cliente para outro.

> **Pratique:** classifique três telas suas com a pergunta acima antes de escolher qualquer configuração.
