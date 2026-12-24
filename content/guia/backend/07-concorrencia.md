---
title: Duas pessoas, o mesmo registro
description: Conflito de edição, trava no banco e idempotência explicados com casos que testei.
uso: projeto
---

Dois atendentes abrem a mesma ordem. Os dois clicam em avançar. O que acontece?

## Sem cuidado

A ordem pula duas etapas, ou o último apaga o trabalho do primeiro, em silêncio.

## Com conferência na escrita

```ts
const { count } = await tx.serviceOrder.updateMany({
  where: { id, status: etapaQueEuVi },
  data: { status: proxima },
})
if (count === 0) throw new Conflito()
```

A atualização só vale se a etapa ainda for a que a pessoa viu. Quem chegou depois recebe 409, e a tela mostra a etapa atual.

## Repetição

A internet cai depois do clique. A pessoa clica de novo. Com um identificador criado no aparelho, o servidor reconhece e devolve o mesmo resultado, sem gravar outra vez. É assim que o check-in do Acessa Evento reenvia a fila sem duplicar.

## Número sequencial

Vinte ordens abertas no mesmo segundo precisam de vinte códigos diferentes. "Ler o maior e somar um" falha. Deixe o banco cuidar disso.

> **Pratique:** abra a mesma tela em duas janelas, salve nas duas e veja quem ganhou.
