---
title: Jest: testes unitários no dia a dia
description: Como escrevo testes com Jest, com nomes que contam a regra e sem simular o mundo inteiro.
uso: dia-a-dia
---

Jest é o que uso no trabalho e no Acessa Evento. Um teste bom conta uma regra:

```ts
describe('garantia', () => {
  it('recusa a volta depois de 90 dias e diz a data em que terminou', () => {
    const entrega = new Date('2026-01-10')
    const hoje = new Date('2026-05-01')

    expect(conferirGarantia(entrega, hoje)).toEqual({
      vale: false,
      terminouEm: new Date('2026-04-10'),
    })
  })
})
```

## O que faço sempre

- O nome diz a **regra**, e não o nome da função.
- Um motivo de falha por teste.
- Data, sorteio e rede entram por parâmetro. Nada de depender do relógio da máquina.

## Cuidado com simulação

Se o teste simula banco, serviço e repositório, ele prova que as simulações concordam entre si. Separo a regra em função pura e testo sem simular nada.

## Veja falhar

Antes de confiar, quebro o código de propósito. Teste que nunca ficou vermelho não prova nada.

> **Pratique:** inverta um `>` no seu código. Algum teste reclamou?
