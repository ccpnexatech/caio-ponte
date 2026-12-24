---
title: MCP: dar ferramentas para a IA
description: O que é o Model Context Protocol e o que aprendi criando um servidor para dados do Banco Central.
uso: projeto
---

Um modelo de linguagem conhece texto. Ele não sabe o IPCA de hoje. O **MCP** é um padrão aberto para ligar a IA a ferramentas e dados.

## O que construí

O [mcp-sgs](gh:mcp-sgs) dá a assistentes de IA acesso às séries do Banco Central. Você pergunta em português, e a resposta vem com o número oficial, a fonte e a data da consulta. São 13 ferramentas.

```json
{ "ferramenta": "obter_serie", "codigo": 13522, "transformacao": "nenhuma" }
```

## O que aprendi

- **Conta fica no código.** O modelo pede, e a função testada calcula. IA erra juro composto.
- **Toda resposta diz de onde veio.** Fonte, série e data.
- **Poucas ferramentas, bem descritas.** A descrição é o que o modelo lê para escolher.
- **Erro que orienta.** "Esta série é mensal, tente com datas do mês" ajuda o modelo a se corrigir.
- **Limite no tamanho da resposta**, para não encher a conversa.

## Quando faz sentido

Quando a informação muda, é sua ou precisa ser exata.

> **Pratique:** qual pergunta você responde toda semana consultando um sistema? É uma candidata.
