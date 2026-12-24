---
title: Máquina de estados: o que pode vir depois
description: Como controlo as etapas de um processo em um lugar só, com o exemplo da ordem de serviço.
uso: projeto
---

Uma ordem de serviço passa por etapas. Sem uma regra central, cada tela decide sozinha o que pode, e uma ordem entregue volta para o diagnóstico.

## Um mapa, não vários ifs

```ts
const PROXIMAS = {
  ABERTA: ['DIAGNOSTICO', 'CANCELADA'],
  DIAGNOSTICO: ['ORCAMENTO_ENVIADO', 'CANCELADA'],
  ORCAMENTO_ENVIADO: ['APROVADA', 'RECUSADA'],
  APROVADA: ['EM_REPARO'],
  EM_REPARO: ['PRONTA'],
  PRONTA: ['ENTREGUE'],
} as const
```

O mapa é compartilhado entre API e site. A API **recusa** o que não está nele. A tela **mostra** só o próximo passo.

## O que ganhei

- Um botão principal por vez, porque a tela sabe o que vem depois.
- Uma rota só para mudar de etapa, com as regras de permissão juntas.
- Histórico confiável: toda mudança passa pelo mesmo ponto.

## Junto com a mudança

O evento do histórico é gravado **na mesma transação**. Se um falhar, os dois voltam. Não existe etapa sem registro de quem mudou.

> **Pratique:** desenhe as etapas do seu processo e procure uma seta que não deveria existir.
