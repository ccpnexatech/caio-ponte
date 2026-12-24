---
title: Onde hospedo: Vercel, Render e Neon
description: O que cada serviço faz no OFIX, os limites do plano gratuito e o que mudaria com clientes pagando.
uso: projeto
---

O OFIX roda em três serviços, com o plano gratuito:

| Parte | Serviço | Por quê |
|---|---|---|
| Site | Vercel | Feita para Next.js, com prévia por pull request |
| API | Render | Roda Node como processo contínuo |
| Banco | Neon | PostgreSQL com cópia instantânea por *branch* |

## O limite que senti

A API gratuita **dorme** sem uso e leva até um minuto para acordar. Isso virou requisito de tela: avisar que o servidor está acordando e não desconectar ninguém.

## A cópia do banco

Antes da versão 2, criei uma cópia do banco no Neon em segundos. Se a migração desse errado, o caminho de volta estava pronto.

## Com clientes pagando

- API sem dormir e em mais de uma instância.
- Banco com janela maior de recuperação.
- Alerta de disponibilidade.
- Ambiente de homologação separado.

Nada disso exige reescrever o código. Foi por isso que comecei simples.

> **Pratique:** escreva como você voltaria atrás na próxima publicação. Teste antes de precisar.
