---
title: Quando a resposta não é IA
description: Por que o assistente do OFIX funciona sem modelo de linguagem por padrão.
uso: projeto
---

O OFIX tem uma assistente chamada Fia. Por padrão, ela **não usa** modelo de linguagem.

## Por quê

Olhei as perguntas que ela precisava responder:

1. "Como faço para...?" A resposta já está escrita no guia do usuário.
2. "Quais ordens estão atrasadas?" A resposta está no banco e precisa ser exata.

Nenhuma das duas precisa de texto inventado na hora.

## Como funciona

- Detecta a intenção por padrões.
- Se é dado, chama uma função que consulta o banco com a permissão da pessoa.
- Se é dúvida, busca o trecho do guia.
- Se não sabe, diz que não sabe e sugere perguntas.

Custo zero, resposta imediata e nenhuma chance de inventar.

## A porta continua aberta

O modelo fica atrás de uma interface. Uma configuração troca o motor local pela API da Anthropic, sem mexer na tela.

Chamei essa decisão de "o trator, não a Ferrari". Para arar o campo, o trator ganha.

> **Pratique:** liste as dez perguntas que seu assistente recebe. Quantas uma busca bem feita resolve?
