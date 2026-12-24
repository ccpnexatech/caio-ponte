---
title: Atualização OTA mais leve: deixe as imagens no build
description: Como usar assetPatternsToBeBundled para não reenviar imagens que já estão no aplicativo.
uso: dia-a-dia
---

Um problema real: a cada atualização, dezenas de imagens que nunca mudam entravam na lista do update. Eu queria as imagens no **build**, mas não no **update**.

A primeira ideia foi o `.easignore`. Não serve: ele tira o arquivo dos dois.

## A solução

O Expo tem uma opção própria para isso:

```json
{
  "expo": {
    "updates": {
      "assetPatternsToBeBundled": ["app/images/dinamicas/**/*.png"]
    }
  }
}
```

Só o que casa com o padrão vai na atualização. O resto continua embutido no aplicativo.

## Como conferir

```bash
npx expo export --dump-assetmap
```

Abra o mapa gerado. A imagem que deveria ficar de fora não pode aparecer. Depois, publique em um canal de teste e veja se as telas carregam.

## O cuidado

Se você **trocar** uma imagem que ficou de fora do padrão, ela só chega com build novo. Anote isso onde o time vê.

> **Pratique:** exporte seu app e veja quantos arquivos sobem a cada correção de texto.
