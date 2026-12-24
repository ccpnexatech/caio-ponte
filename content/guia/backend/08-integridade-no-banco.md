---
title: Deixe o banco recusar o que está errado
description: Chaves, checagens e gatilhos: a última barreira quando o código erra.
uso: projeto
---

O código muda toda semana. O dado fica. Por isso coloco no banco as regras que **nunca** podem ser quebradas.

```sql
ALTER TABLE "Quote"
  ADD CONSTRAINT quote_total_nao_negativo CHECK ("totalCents" >= 0);
```

## O que coloco no banco

- Obrigatório, único e chave estrangeira.
- Valor que não pode ser negativo.
- Registro de uma empresa que só aponta para dados dela.
- Histórico que ninguém altera nem apaga.

## O que deixo no código

Regra que muda com o negócio: prazo de garantia, limite por plano, texto.

## Antes de ligar uma regra em base antiga

Os dados velhos podem quebrá-la. No OFIX, antes de publicar, rodei uma consulta só de leitura contando quantos registros violavam cada regra nova. Deu zero em todas. Depois ensaiei a migração em uma **cópia** e comparei linha por linha.

Se não desse zero, a ordem seria: corrigir os dados, e só então ligar a regra.

> **Pratique:** escolha uma regra que "todo mundo sabe" e escreva a consulta que conta as exceções.
