---
title: Expo ou React Native puro
description: Uma comparação direta para decidir entre Expo e a configuração nativa manual.
uso: conceito
comparacao: sim
---

| | Expo | React Native sem framework |
|---|---|---|
| Início | Minutos | Horas, com Xcode e Android Studio |
| Pastas nativas | Geradas quando precisa | Suas para manter |
| Atualizar versão | Um comando e conferência | Comparar arquivos nativos |
| Build na nuvem | EAS, pronto | Você monta |
| Controle nativo | Por config plugin | Total e direto |

A própria documentação do React Native recomenda começar com um framework como o Expo.

## Como decido

**Expo**, quase sempre. Inclusive no app da empresa, que gera vários aplicativos da mesma base.

**Sem framework**, quando existe um app nativo grande e o React Native entra em uma tela dele, ou quando o time tem especialistas em iOS e Android que querem esse controle.

## O mito

"Expo não serve para app sério." Já foi limitado no passado. Hoje, com config plugins, o que não cabe nele é exceção.

> **Pratique:** escreva qual recurso nativo impediria o Expo no seu caso. Depois procure se já existe um plugin.
