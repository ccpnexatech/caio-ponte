---
title: Desempenho em celular simples
description: O que mais trava um app React Native e o que verifico antes de culpar o framework.
uso: dia-a-dia
---

Seu celular de trabalho engana. Boa parte das pessoas usa aparelho de entrada, com pouca memória e bateria cansada.

## O que mais pesa

1. **Lista grande desenhada inteira.** Use `FlatList` ou `FlashList`, nunca um `map` dentro de `ScrollView` com centenas de itens.
2. **Imagem maior que a tela.** Foto de 4000 px em um quadrado de 80.
3. **Trabalho na abertura.** Tudo que roda antes da primeira tela aparece como lentidão.
4. **Animação calculada em JavaScript** enquanto a tela carrega dados.

## Como meço

- Build de **produção**, nunca o de desenvolvimento, que é mais lento de propósito.
- Um Android simples, físico, se possível.
- Tempo até a primeira tela útil, com cronômetro mesmo.

## Sinal que quase ninguém olha

No Microsoft Clarity, *dead tap* é o toque que não faz nada. Muitas vezes é lentidão: a pessoa tocou, o app não respondeu a tempo e ela tocou de novo.

> **Pratique:** instale a versão de produção no celular mais antigo da sua casa e use por cinco minutos.
