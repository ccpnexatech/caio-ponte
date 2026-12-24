---
title: Do Figma ao código sem pixel perfeito cego
description: Como traduzo um layout em componentes, com escala de espaço e texto, e onde não sigo o desenho.
uso: dia-a-dia
---

Copiar cada medida do Figma gera código cheio de números mágicos. Traduzo o **sistema**, e não o retrato.

## O caminho

1. Separo a tela em regiões, do maior para o menor.
2. Mapeio cada valor para a escala do projeto. 15 px no desenho e 16 na escala? Uso 16.
3. Construo primeiro o celular.
4. Coloco conteúdo feio: nome longo, lista vazia, valor com sete dígitos.
5. Comparo lado a lado e ajusto o que muda o significado.

## Onde não sigo o desenho

- Contraste abaixo do mínimo.
- Alvo de toque pequeno.
- Texto dentro de imagem.
- Campo sem rótulo.

Não mudo em silêncio. Mostro o motivo e proponho a alternativa.

## Tokens dos dois lados

Quando a cor tem o mesmo nome no Figma e no código, a conversa muda. Sai "aquele roxo", entra "a cor de ação".

> **Pratique:** conte quantos tamanhos de fonte diferentes existem no seu CSS. Quantos deveriam existir?
