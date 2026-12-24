---
title: Testar a API com banco de verdade
description: Por que não simulo o banco nos testes de integração e os casos de concorrência que mais ensinam.
uso: projeto
---

Banco simulado aceita tudo. Banco de verdade recusa, trava e ordena de um jeito que você não esperava. É isso que quero testar.

## Como monto

- Um PostgreSQL só para teste, na mesma versão da produção.
- Migração aplicada do zero.
- Cada teste cria a própria empresa e os próprios dados.

## Casos que valem ouro

**Duas pessoas ao mesmo tempo:**

```ts
const respostas = await Promise.all([avancar(ordem), avancar(ordem)])
expect(respostas.map((r) => r.status).sort()).toEqual([200, 409])
```

Uma ganha, a outra recebe o aviso de conflito e o histórico registra **um** evento.

**Outra empresa:** pedir o recurso alheio devolve 404, como se não existisse. Todo endpoint novo no OFIX precisa desse teste.

## A lição da versão

A documentação do OFIX dizia PostgreSQL 16, e a produção rodava o 18. Funcionava, mas ninguém tinha testado. Hoje os testes de ponta a ponta usam a versão real.

> **Pratique:** confira a versão do banco em produção e a do seu CI. São iguais?
