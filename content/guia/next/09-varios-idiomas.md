---
title: Site em dois idiomas com next-intl
description: Como organizo rotas, textos e troca de idioma, e por que este guia existe só em português.
uso: projeto
---

Neste site uso `next-intl`, com o idioma no endereço: `/pt-BR/sobre` e `/en/about`.

```ts
export const routing = defineRouting({
  locales: ['pt-BR', 'en'],
  defaultLocale: 'pt-BR',
  pathnames: {
    '/sobre': { 'pt-BR': '/sobre', en: '/about' },
  },
})
```

## O que importa

- **Trocar o idioma mantém a página.** Voltar para o início irrita.
- **`lang` correto no HTML.** O leitor de tela escolhe a pronúncia por ele.
- **Data, número e moeda** pelo `Intl`, nunca na mão.
- **Texto cresce.** Um botão curto em inglês pode dobrar em português. Testo todas as telas em 320 px, nos idiomas que existem.

## Traduzir tudo?

Não. As páginas do portfólio existem nos dois idiomas. O guia existe só em português, porque prefiro 100 textos bons a 200 pela metade. A página em inglês avisa isso no link, e o Google não recebe uma versão que não existe.

> **Pratique:** troque o idioma do seu sistema em uma tela interna. Você continuou nela?
