---
title: Maestro: testes de app em YAML
description: O que é o Maestro, como é um fluxo e o que estou avaliando antes de adotar.
uso: explorando
---

Maestro também testa o app instalado, mas de fora, como uma pessoa. O teste é um arquivo YAML:

```yaml
appId: br.com.exemplo.evento
---
- launchApp
- tapOn: "Entrar"
- tapOn: "E-mail"
- inputText: "ana@exemplo.com"
- tapOn: "Continuar"
- assertVisible: "Digite o código"
```

## O que chama atenção

- Começa em minutos, sem mexer no projeto nativo.
- Quem não programa consegue ler e escrever.
- Serve para React Native, Flutter, nativo e web.
- Tem um editor visual para montar o fluxo.

## O que ainda avalio

Estou explorando, ainda não uso em produção. Minhas dúvidas:

1. Fluxo com lógica fica difícil em YAML?
2. Como preparo dados no banco antes do teste?
3. O quanto do que preciso está só na versão paga em nuvem?

## Onde vejo encaixe

No app white-label: um fluxo curto de fumaça rodando nos aplicativos de todos os clientes, sem compilar uma versão especial de teste.

> **Pratique:** instale o Maestro e escreva o fluxo de login do seu app. Marque quanto tempo levou.
