---
title: White-label: um código, vários aplicativos
description: Como uma base única gera apps de clientes diferentes sem virar um emaranhado de ifs.
uso: dia-a-dia
---

White-label é vender o mesmo produto com a marca de cada cliente. No trabalho, uma base gera 21 aplicativos.

## O que muda por cliente

- Nome, ícone, cores e tela de abertura.
- Identificador na loja.
- Módulos ligados ou desligados.
- Endereço da API.

## O que nunca muda por cliente

A lógica. O dia em que aparece `if (cliente === 'x')` no meio de uma tela, a base começa a se dividir.

```ts
// a tela pergunta pela capacidade, nunca pelo nome do cliente
if (config.modulos.credencial) mostrar(<Credencial />)
```

## O padrão no build

No Acessa Evento, que segue a mesma ideia, cada marca é um perfil do `eas.json`:

```json
"release-feira-viva": {
  "extends": "release-base",
  "env": { "MARCA": "feira-viva" }
}
```

## O que dói

Publicar 21 vezes. Por isso versão, texto de loja e conferência precisam ser processo, não memória.

> **Pratique:** procure o nome de um cliente no código do seu produto. Que capacidade está escondida ali?
