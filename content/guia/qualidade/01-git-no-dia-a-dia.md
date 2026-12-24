---
title: Git no dia a dia: branch, commit e revisão
description: Meu fluxo com uma branch por tarefa, commits pequenos e pull request que conta a história.
uso: dia-a-dia
---

Meu fluxo tem poucas regras, seguidas sempre.

## Uma branch por tarefa

`fix/map-tiles`, `feat/quote-approval`. Curta, com um objetivo. Se durar uma semana, a tarefa era grande demais.

## Commit que explica

Uso Conventional Commits:

```
fix(web): tell OpenStreetMap the site, so it draws the public map
```

Tipo, lugar e **motivo**. O que mudou já está no código. O porquê só existe se você escrever.

## Um assunto por commit

Se a mensagem precisa de "e", são dois. Isso permite desfazer uma coisa sem perder a outra.

## Pull request

Três partes: o que mudou, por que mudou e como testar. Quem revisa não deveria precisar perguntar nenhuma delas.

## O que não faço

- Forçar envio na branch principal.
- Juntar correção com mudança de formatação.
- Fazer merge com verificação falhando.

> **Pratique:** leia seus últimos dez commits. Dá para entender o que aconteceu sem abrir o código?
