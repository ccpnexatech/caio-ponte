---
title: next/image: o detalhe do sizes que borra a foto
description: Como o Next escolhe o tamanho da imagem e o defeito de foto borrada que corrigi neste portfólio.
uso: projeto
---

O `next/image` gera vários tamanhos e deixa o navegador escolher. Ele escolhe pelo atributo `sizes`, que é uma **promessa sua** sobre a largura exibida.

## O defeito

A foto da página inicial ficava borrada. O original é quadrado, com 1254 px. A área é mais alta que larga e corta as laterais:

```tsx
<Image src="/caio.jpg" width={1254} height={1254}
  sizes="380px" className="aspect-[4/5] object-cover" />
```

A largura visível era mesmo 390 px. Só que, para preencher a **altura** de 489 px, uma imagem quadrada precisa ter 489 px de largura. Eu pedi 380, e o navegador esticou.

## A correção

Entregar a imagem já cortada na proporção certa, para a promessa ser verdadeira. Em telas densas, o Next multiplica sozinho.

## Outro cuidado

Para esconder uma imagem no celular, não invente `sizes="1px"`. O navegador baixa uma miniatura, e o Lighthouse reclama da proporção. Fiz isso e perdi 4 pontos.

> **Pratique:** no inspetor, compare o tamanho exibido com o tamanho baixado das suas três maiores imagens.
