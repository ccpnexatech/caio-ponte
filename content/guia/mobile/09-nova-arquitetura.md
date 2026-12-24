---
title: A nova arquitetura do React Native em linguagem simples
description: O que mudou por dentro do React Native, por que isso importa e o que conferir antes de atualizar.
uso: conceito
---

Na arquitetura antiga, JavaScript e nativo conversavam por uma **ponte**, trocando mensagens em texto. Funcionava, mas com fila e atraso.

Na nova, o JavaScript chama o nativo de forma direta. Três nomes aparecem bastante:

| Nome | O que é |
|---|---|
| JSI | A ligação direta entre JavaScript e nativo |
| Fabric | O novo sistema que desenha as telas |
| TurboModules | Módulos nativos carregados só quando usados |

## O que muda para você

Não existe mais escolha: a partir do React Native 0.82, a nova arquitetura fica sempre ligada. O Expo SDK 54 foi o último a aceitar a antiga.

## Antes de atualizar

1. Liste as bibliotecas com código nativo.
2. Confira se cada uma está mantida e compatível.
3. Atualize uma versão do Expo por vez.
4. Teste no aparelho, e não só no simulador.

## Um efeito que me pegou

No iOS, o tipo interno das telas mudou de nome. Um teste que procurava o elemento pelo tipo antigo parou de achar. O app estava certo, e o teste estava velho.

> **Pratique:** rode `npx expo-doctor` no seu projeto e leia cada aviso.
