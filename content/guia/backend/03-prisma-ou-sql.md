---
title: Prisma ou SQL puro: usei os dois
description: Por que o OFIX usa Prisma, por que o Acessa Evento usa SQL direto e como decidir.
uso: projeto
comparacao: sim
---

Tenho um projeto com cada um, então posso comparar por uso.

| | Prisma (OFIX) | SQL com `pg` (Acessa Evento) |
|---|---|---|
| Começo | Rápido, com tipos prontos | Mais código de mapeamento |
| Leitura da consulta | Em TypeScript | O SQL que roda é o que está escrito |
| Migração | Gerada, e eu reviso | Arquivo `.sql` escrito à mão |
| Recursos do banco | Parte exige SQL manual | Tudo disponível |
| Dependência | Ferramenta grande | Um driver pequeno |

## Por que Prisma no OFIX

Muitas entidades, consultas comuns e contratos compartilhados com o site. A extensão que aplica o filtro de empresa em **toda** consulta foi o que mais pesou.

## Por que SQL no Acessa Evento

As partes críticas já seriam SQL: regra de acesso por linha, gatilho de auditoria e função de credenciamento. O ORM ficaria no caminho.

## A regra que sobra

Consulta de cadastro: ORM. Relatório, trava e regra dentro do banco: SQL. Dá para usar os dois no mesmo projeto.

> **Pratique:** ligue o log de consultas do seu ORM e abra uma tela. Você esperava aquela quantidade?
