---
title: A regra vem antes da tela
description: Escrever a regra de negócio em uma frase evita retrabalho. Veja o formato que uso e exemplos reais.
uso: dia-a-dia
---

Uma tela é a resposta. A regra é a pergunta. Quando começo pela tela, acabo desenhando uma resposta para algo que ninguém perguntou.

## O formato

Escrevo a regra com sujeito, condição e consequência:

- O cliente aprova o orçamento pelo celular, **sem criar conta**.
- Um título com problema **não derruba** o lote inteiro.
- A entrada no evento **não pode depender** da internet do pavilhão.

Cada uma dessas frases virou um projeto do meu portfólio. Repare que nenhuma cita botão, banco ou framework.

## O que a regra decide sozinha

"Sem criar conta" já elimina tela de cadastro, senha e recuperação de acesso. Em troca, exige um link que não dá para adivinhar e que expira. A regra fez a arquitetura.

## Teste da frase

1. Alguém da área de negócio concorda com ela sem eu explicar?
2. Dá para escrever um teste que falha quando ela é quebrada?
3. Ela diz o que acontece no caso ruim?

Se alguma resposta for não, a frase ainda não está pronta.

> **Pratique:** escolha uma funcionalidade que você usa hoje e tente descobrir qual regra deu origem a ela.
