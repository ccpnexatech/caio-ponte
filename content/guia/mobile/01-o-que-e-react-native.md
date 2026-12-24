---
title: React Native: um código, dois aplicativos nativos
description: O que o React Native faz, o que ele não faz e como ele virou meu principal trabalho.
uso: dia-a-dia
---

React Native usa React para montar telas **nativas**. Um `<Text>` vira o componente de texto do Android e do iOS. Não é um site dentro de uma moldura.

```tsx
<View style={{ padding: 16 }}>
  <Text>Pode entrar</Text>
</View>
```

## O que é igual à web

Componentes, estado, efeitos e TypeScript. Quem sabe React já entende a maior parte.

## O que é diferente

- Não há HTML nem CSS. O layout é Flexbox em objetos de estilo.
- O teclado cobre metade da tela, e você precisa cuidar disso.
- A rede cai no elevador.
- A atualização passa por loja, com revisão.

## Onde uso

É minha principal frente de trabalho: um app white-label que, de uma base só, gera 21 aplicativos de clientes. E o [Acessa Evento](gh:acessa-evento), que é meu e tem código aberto.

> **Pratique:** instale o Expo Go, rode o projeto modelo e troque um texto. Em dez minutos você tem um app no seu celular.
