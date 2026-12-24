---
title: Multi-tenant: uma empresa nunca vê a outra
description: Três formas de separar clientes no banco e a proteção automática que uso no OFIX.
uso: projeto
---

Multi-tenant é atender várias empresas com um sistema só. A regra é uma: **ninguém vê o dado do outro**.

## Três formas

| Forma | Isolamento | Custo |
|---|---|---|
| Um banco por empresa | Máximo | Alto, muitos bancos para manter |
| Um schema por empresa | Alto | Migração repetida |
| Uma coluna por linha | Depende do código | Baixo |

O OFIX usa a coluna. Por isso, precisa compensar no código.

## Sem depender da memória

Confiar que todo mundo vai lembrar do filtro é esperar o acidente. A extensão do Prisma coloca o filtro sozinha e **falha** quando não há empresa definida:

```ts
const tenantId = currentCompany()
if (tenantId === undefined) throw new CompanyIsolationError(model, operation)
```

O código está [aberto](gh:ofix/blob/main/apps/api/src/shared/infrastructure/database/company-scope.ts).

## Segunda barreira

O próprio banco recusa uma ordem que aponte para cliente de outra empresa, com chave estrangeira composta. Se o código errar, o banco segura.

> **Pratique:** logado como empresa A, abra o endereço de um registro da empresa B. O que apareceu?
