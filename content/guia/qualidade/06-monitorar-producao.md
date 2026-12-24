---
title: Monitorar: Firebase Crashlytics e Microsoft Clarity
description: O que cada ferramenta mostra, como combino as duas e o número que uso como sinal.
uso: dia-a-dia
---

Duas ferramentas, duas perguntas:

- **Crashlytics:** o app quebrou?
- **Clarity:** a pessoa se perdeu?

## Crashlytics

Olho três coisas: a porcentagem de usuários **sem falha**, os problemas **novos** desta versão e quantas pessoas cada um atinge. Uma falha com 300 ocorrências em um aparelho só é diferente de 300 pessoas.

## Clarity

Grava sessões e mostra sinais de atrito:

| Sinal | Costuma ser |
|---|---|
| Dead tap | Parece botão e não é, ou demorou a responder |
| Rage tap | Toques repetidos de irritação |
| Volta rápida | Entrou no lugar errado |

## O caso que engana

Um app pode ter **zero** falhas e muitos toques mortos. Tecnicamente saudável, e irritante de usar. O Crashlytics não mostra isso. O Clarity, sim.

## Cuidado com dados

Esconda campos com dado pessoal na gravação e conte isso na política de privacidade.

> **Pratique:** assista a cinco sessões do seu produto sem pular. Anote cada hesitação.
