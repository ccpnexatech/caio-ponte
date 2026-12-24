---
title: Versão, build e runtime: três números diferentes
description: O que cada número significa no app e como evitar rejeição por versão repetida.
uso: dia-a-dia
---

Três números confundem todo mundo no começo.

| Número | Exemplo | Quem vê |
|---|---|---|
| Versão | 2.4.0 | O usuário |
| Build | 187 | As lojas |
| Runtime | 2.4 | O sistema de atualização |

## Regras

- O **build** nunca se repete e nunca diminui. Deixo o EAS aumentar.
- A **versão** sobe quando o usuário precisa saber que mudou.
- O **runtime** muda quando o lado **nativo** muda. É o que impede uma atualização incompatível.

## Impressão digital do nativo

O Expo calcula um resumo de tudo que afeta o nativo. No Acessa Evento, uso isso no CI: se a impressão não mudou, o teste reaproveita o aplicativo já compilado e troca só o JavaScript. Economiza um build completo em cada mudança de tela.

```bash
npx fingerprint fingerprint:generate --platform android
```

## No suporte

Mostre versão e build em alguma tela do app. A primeira pergunta de qualquer problema é "qual versão?".

> **Pratique:** encontre a versão do seu app sem sair dele. Se não der, coloque hoje.
