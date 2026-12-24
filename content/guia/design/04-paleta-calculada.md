---
title: Uma cor escolhida, o resto calculado
description: Como monto uma paleta a partir de uma cor só, com contraste garantido, em vez de escolher vinte tons no olho.
uso: projeto
---

Escolher vinte cores no olho dá vinte chances de errar. Escolho **uma** e calculo o resto.

## O método

1. Escolho a cor principal, com matiz, saturação e brilho.
2. Gero os tons claros e escuros com passos fixos.
3. Acho a cor de destaque girando 137,5° no círculo, o ângulo da proporção áurea.
4. Confiro o contraste de cada par usado e ajusto o brilho até passar.

O passo 4 é o que vale. Os outros são ponto de partida.

## Três papéis

- **Neutros** ocupam quase tudo.
- **Cor principal** marca a ação.
- **Destaque** aparece pouco. Se aparece em todo lugar, não destaca nada.

## Ferramenta aberta

O script está na skill `golden-palette` do [nexa-skills](gh:nexa-skills). Você passa uma cor e recebe os dois temas já conferidos.

A proporção áurea não torna nada bonito por mágica. Ela dá **consistência**, e consistência parece cuidado.

> **Pratique:** cubra o logotipo do seu site. Ainda dá para saber qual é a cor da marca?
