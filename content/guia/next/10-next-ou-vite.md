---
title: Next.js ou Vite: qual escolher
description: As perguntas que separam um site público de um painel interno e o que cada ferramenta entrega.
uso: conceito
comparacao: sim
---

As duas servem para React. A diferença está em **quem vê a página e quando**.

| Pergunta | Next.js | Vite com React |
|---|---|---|
| Precisa aparecer no Google? | Sim, já entrega HTML | Precisa de trabalho extra |
| Tem servidor junto? | Tem | Não, só arquivos |
| Hospedagem | Pede suporte a Node ou plataforma | Qualquer lugar que sirva arquivo |
| Simplicidade | Mais conceitos | Menos conceitos |
| Início do projeto | Mais decisões prontas | Mais liberdade |

## Como decido

- **Site público, conteúdo, venda, portfólio:** Next.js.
- **Painel atrás de login, com API pronta:** Vite.
- **Produto com as duas partes:** Next.js, para não manter dois.

O OFIX é o terceiro caso: tem painel interno, mas também o orçamento que o cliente abre sem login e o mapa público das filiais.

## O que não pesa na decisão

Velocidade de desenvolvimento local. As duas são rápidas o bastante hoje.

> **Pratique:** responda as duas primeiras linhas da tabela para o seu projeto. Normalmente elas já decidem.
