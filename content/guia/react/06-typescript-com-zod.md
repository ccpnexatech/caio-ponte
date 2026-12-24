---
title: TypeScript protege o código, Zod protege a entrada
description: Por que os tipos não bastam para dados que vêm de fora e como uso o Zod como contrato único.
uso: dia-a-dia
---

TypeScript some quando o código roda. Se a API devolver um texto onde você esperava número, nenhum tipo avisa.

O Zod confere **em tempo de execução** e ainda gera o tipo:

```ts
import { z } from 'zod'

export const Orcamento = z.object({
  id: z.uuid(),
  totalEmCentavos: z.number().int().nonnegative(),
  status: z.enum(['SENT', 'APPROVED', 'REJECTED', 'EXPIRED']),
})

export type Orcamento = z.infer<typeof Orcamento>
```

Um lugar só para mudar. O tipo e a conferência nunca discordam.

## Onde confiro

Na **fronteira**: resposta de API, corpo de requisição, variável de ambiente, dado guardado no aparelho. Dentro do sistema, confio no tipo.

No OFIX, esses contratos ficam em um pacote usado pela API e pelo site. Se a API muda um campo, o site não compila.

## O que não faço

- `any` para passar o erro adiante.
- `as` para convencer o compilador do que não conferi.

> **Pratique:** escolha uma chamada de API e passe a resposta por um esquema. Rode um dia e veja o que aparece.
