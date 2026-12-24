---
title: Publicar com caminho de volta
description: O ensaio, a ordem dos passos e a conferência que uso para colocar uma versão nova no ar.
uso: projeto
---

Publicar com medo é sinal de que não existe caminho de volta. Foi assim que coloquei a versão 2 do OFIX no ar.

## Antes

1. **Consulta de conferência** no banco de produção, só leitura.
2. **Cópia** do banco e migração ensaiada nela, comparando linha por linha.
3. **Volta testada:** a versão antiga rodou em cima do banco novo.
4. **Lista de casos** para conferir depois, escrita antes.

## Na hora

- Cópia de segurança.
- Variáveis e comandos prontos **antes** do merge, porque o merge publica sozinho.
- Merge preso ao commit exato que passou nos testes.

## Depois

A lista escrita antes, item por item. Foi nela que apareceu um defeito que nenhum teste pegou: o serviço de mapas recusava os pedidos do domínio real. Corrigido e publicado em poucos minutos.

## A lição

Ensaio não elimina surpresa. Ele diminui o tamanho dela.

A lista completa está em [test-cases.md](gh:ofix/blob/main/docs/test-cases.md).

> **Pratique:** escreva o comando que desfaz sua última publicação. Você já rodou ele alguma vez?
