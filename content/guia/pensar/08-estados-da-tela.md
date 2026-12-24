---
title: Toda tela tem quatro estados
description: Carregando, erro, vazio e pronto. O que cada estado precisa dizer e por que a tela pronta é a parte fácil.
uso: dia-a-dia
---

O design costuma mostrar a tela com dados bonitos. O usuário encontra outras três antes dela.

| Estado | O que precisa dizer |
|---|---|
| Carregando | Que algo está vindo, sem a tela pular depois |
| Erro | O que aconteceu e o que a pessoa pode fazer |
| Vazio | Por que está vazio e qual é o primeiro passo |
| Pronto | O conteúdo |

## Erro é o mais esquecido

"Algo deu errado" não ajuda. Prefiro duas frases: **o que houve** e **o que fazer**. "Sem conexão. Seus dados continuam aqui, tente de novo."

No OFIX, um teste derruba a internet no meio de um formulário e confere duas coisas: a mensagem aparece e nada do que foi digitado some.

## Um defeito real

A API gratuita do OFIX dorme quando fica parada. A primeira versão tratava a demora como falta de permissão e desconectava a pessoa. O estado era "demorando", e a tela dizia "saia". Só apareceu quando testei com a API desligada.

> **Pratique:** abra sua tela no modo offline do navegador. Se ela ficar branca, faltam três estados.
