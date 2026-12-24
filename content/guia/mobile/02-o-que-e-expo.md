---
title: Expo: por que não começo mais sem ele
description: O que o Expo entrega sobre o React Native puro, da câmera ao build na nuvem.
uso: dia-a-dia
---

React Native puro pede Xcode, Android Studio e configuração nativa desde o primeiro dia. O Expo cuida dessa parte.

## O que ele entrega

- **Módulos prontos:** câmera, arquivos, notificações, armazenamento seguro.
- **Configuração em um arquivo.** O `app.config.ts` gera os projetos nativos.
- **EAS:** build e envio para as lojas na nuvem.
- **Atualização sem loja** para mudanças só em JavaScript.

```ts
export default {
  name: 'Acessa Evento',
  ios: { bundleIdentifier: 'br.com.exemplo.evento' },
  android: { package: 'br.com.exemplo.evento' },
  plugins: ['expo-router', 'expo-secure-store'],
}
```

## "Mas e código nativo?"

Continua possível. Um **config plugin** altera o projeto nativo na geração. No Acessa Evento, um plugin meu liga o Detox só no build de teste.

## O custo

O Expo lança versões com frequência, e cada uma acompanha uma versão do React Native. Ficar muito para trás sai caro. Prefiro atualizar uma por vez.

> **Pratique:** no seu app, liste as bibliotecas nativas e procure cada uma na documentação do Expo. Quantas já têm versão oficial?
