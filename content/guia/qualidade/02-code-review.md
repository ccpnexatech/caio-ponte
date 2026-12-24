---
title: Revisão de código que ajuda
description: O que olho primeiro, como escrevo o comentário e o que deixo para as ferramentas.
uso: dia-a-dia
---

Ajudei a criar a cultura de revisão no meu time. O que funcionou foi separar o que é importante do que é gosto.

## A ordem da leitura

1. **Resolve o problema certo?** Leio a tarefa antes do código.
2. **O que acontece se falhar?** Erro, vazio, repetição, permissão.
3. **Tem teste da regra?**
4. **Alguém entende isto em seis meses?**
5. Estilo, por último, e só se a ferramenta não pega.

## Como escrevo

- Digo se **bloqueia** ou se é sugestão.
- Explico o motivo com um caso: "se a lista vier vazia, esta linha quebra".
- Pergunto quando não entendi, em vez de acusar.
- Elogio o que ficou bom. É assim que o padrão se espalha.

## O que a máquina faz

Formatação, import sem uso, tipo errado. Se uma pessoa comenta vírgula, falta configurar o lint.

## Pull request grande

Peço para dividir. Ninguém revisa mil linhas de verdade. A aprovação vira carimbo.

> **Pratique:** no próximo comentário, comece por "bloqueia" ou "sugestão".
