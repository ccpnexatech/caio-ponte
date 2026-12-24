---
title: CLAUDE.md: as regras do projeto em um arquivo
description: O que coloco no arquivo de instruções, o que deixo de fora e um modelo curto.
uso: dia-a-dia
---

A cada conversa nova, a IA começa sem saber nada do projeto. O `CLAUDE.md`, na raiz do repositório, é lido no início e resolve isso.

```md
# OFIX

## Regras invioláveis
1. TypeScript strict. Proibido `any`.
2. Toda consulta passa pelo filtro de empresa.
3. Dinheiro em centavos (inteiro).

## Comandos
pnpm check   # lint, tipos, testes e build

## Onde fica
apps/api/src/<modulo>/domain   regras, sem framework
```

## O que coloco

Regra que ela não adivinharia, comando que ela vai usar e o mapa das pastas.

## O que não coloco

- "Escreva código limpo." Não orienta nada.
- O que o lint já cobra. Deixe o lint cobrar.
- A documentação inteira. Aponte o caminho, e ela lê quando precisar.

## Um arquivo para todas

Outras ferramentas leem o `AGENTS.md`. No Acessa Evento, as regras ficam nele, e o `CLAUDE.md` só aponta para lá. Uma verdade, várias ferramentas.

> **Pratique:** escreva as três regras que você mais repete em revisão de código. Esse é o começo do arquivo.
