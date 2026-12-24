---
title: NestJS: quando a estrutura vale o peso
description: O que o NestJS oferece, como organizo os módulos e por que a regra de negócio não conhece o framework.
uso: projeto
---

NestJS é um framework de back-end em TypeScript com módulos, injeção de dependência e um lugar esperado para cada coisa. Uso no OFIX e no FIDC.

## Como organizo

```
ordens/
  domain/           regras e casos de uso, sem Nest
  infrastructure/   HTTP, banco e serviços externos
```

A pasta `domain` não importa o Nest nem o Prisma. Uma verificação no CI falha se importar.

```ts
export class AprovarOrcamento {
  constructor(private readonly orcamentos: Orcamentos) {}

  async executar(token: string, agora: Date) {
    const orcamento = await this.orcamentos.porToken(token)
    if (!orcamento || orcamento.venceu(agora)) throw new OrcamentoIndisponivel()
    return this.orcamentos.aprovar(orcamento)
  }
}
```

Testo essa classe em milissegundos, sem subir servidor.

## Quando é demais

Uma API com três rotas não precisa disso. No Acessa Evento, a escolha foi oposta: Node puro, sem framework, para depender do mínimo. As duas decisões estão certas, cada uma no seu contexto.

> **Pratique:** procure um import do framework na sua regra de negócio. O que ela realmente precisa dele?
