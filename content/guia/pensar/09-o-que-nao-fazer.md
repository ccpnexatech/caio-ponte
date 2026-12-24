---
title: Decidir o que não fazer
description: Escopo negativo: a lista curta que protege prazo, qualidade e o foco do projeto.
uso: conceito
---

Todo projeto tem uma lista do que vai ter. Os bons têm também a lista do que **não** vai ter.

## Exemplo

O simulador de custo de empresa que publiquei não tem banco de dados. O escritório que usa já guarda contato em planilha ou CRM. Um banco seria mais um sistema para manter e mais dado pessoal para proteger. O contato segue por webhook para onde a pessoa já trabalha.

Essa ausência é uma decisão, com motivo escrito no [README](gh:simulador-custo-empresa).

## Como escrevo

> **Fora do escopo:** login de cliente final. **Motivo:** ele usa uma vez por ano. **Revisar se:** mais de uma ordem por mês por cliente.

O "revisar se" evita dois problemas: discutir isso toda semana e esquecer para sempre.

## Ideia boa na hora errada

Quando uma ideia aparece no meio da tarefa, ela vai para um arquivo de backlog no repositório. Não some e não invade. No OFIX, a regra é literal: ideia fora da especificação é anotada, nunca implementada por impulso.

> **Pratique:** escreva três coisas que seu projeto não vai fazer. Se alguém do time discordar, vocês acabaram de evitar uma briga futura.
