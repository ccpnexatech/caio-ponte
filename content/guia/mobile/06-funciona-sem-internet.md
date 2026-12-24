---
title: Projetar para quando a internet cai
description: Como o Acessa Evento valida um ingresso sem conexão e o que isso ensina sobre apps offline.
uso: projeto
---

A regra era simples: a entrada não pode depender da internet do pavilhão. A solução passou por três peças.

## 1. O ingresso se prova sozinho

O QR code carrega os dados **assinados** pelo servidor com Ed25519. O leitor tem só a chave pública. Ele confirma que o ingresso é verdadeiro sem perguntar a ninguém, e não consegue fabricar um falso.

## 2. O aparelho guarda o que precisa

A agenda e o ingresso ficam salvos. A tela mostra o dado guardado e atualiza quando a rede volta.

## 3. A ação entra em uma fila

Marcar um favorito sem internet guarda a intenção e envia depois. O servidor precisa aceitar repetição sem duplicar.

## O custo honesto

Offline cria uma pergunta sem resposta perfeita: e se o ingresso foi cancelado há cinco minutos e o leitor está sem rede? Nesse caso, ele ainda passa, até o aparelho baixar a lista de novo. Esse limite está escrito na [decisão do projeto](gh:acessa-evento/tree/master/docs/adr). Aceitar ou não é uma decisão de **negócio**, não de código.

Um teste mede o tempo dessa decisão e falha se passar de 250 ms na maioria dos casos.

> **Pratique:** coloque seu app em modo avião e tente a tarefa principal. O que a pessoa consegue terminar?
