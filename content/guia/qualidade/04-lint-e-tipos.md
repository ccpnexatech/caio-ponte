---
title: ESLint, Biome e TypeScript estrito
description: O papel de cada ferramenta, qual escolho em projeto novo e como adoto em projeto antigo.
uso: dia-a-dia
comparacao: sim
---

Três ferramentas, três perguntas:

- **TypeScript:** isto pode funcionar?
- **Lint:** isto costuma dar problema?
- **Formatador:** isto está igual ao resto?

## ESLint ou Biome

| | ESLint | Biome |
|---|---|---|
| Regras e plugins | Muito mais opções | Conjunto próprio |
| Formatação | Com Prettier, à parte | Inclusa |
| Velocidade | Boa | Muito alta |
| Regra sua | Fácil de escrever | Mais limitada |

Uso ESLint no trabalho, porque há regras específicas. Uso Biome no OFIX, porque quis uma ferramenta só e rápida. No Acessa Evento, escrevi regra própria de acessibilidade em ESLint.

## Em projeto antigo

Ligar tudo de uma vez gera dois mil avisos, e todo mundo ignora. Faço assim:

1. Ligo com o que já passa.
2. Cobro as regras novas só no que for alterado.
3. Ligo uma regra por vez e conserto tudo dela.

## TypeScript estrito

`strict: true` desde o primeiro dia. Ligar depois custa muito mais.

> **Pratique:** conte os `any` do seu projeto hoje. Anote o número e confira daqui a um mês.
