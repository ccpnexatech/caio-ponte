---
title: Metadados no Next.js: título, link oficial e compartilhamento
description: O que cada página precisa informar aos buscadores e um erro real que encontrei neste site.
uso: projeto
---

Cada página precisa dizer, sozinha, o que é e qual é seu endereço oficial.

```ts
export async function generateMetadata({ params }): Promise<Metadata> {
  const licao = buscarLicao((await params).licao)
  return {
    title: licao.titulo,
    description: licao.resumo,
    alternates: { canonical: `${SITE}/guia/${licao.slug}` },
    openGraph: { title: licao.titulo, images: ['/og.png'] },
  }
}
```

## Um erro que estava aqui

Este site ficou semanas dizendo ao Google que o endereço oficial era **outro domínio**, que nem estava em uso. O valor vinha de uma configuração padrão antiga. Hoje um teste automático confere o endereço oficial em todas as páginas.

## O que confiro

- Título único, com o assunto no começo.
- Descrição que responde "o que encontro aqui?".
- `sitemap.xml` gerado do mesmo lugar que as rotas.
- Dois idiomas ligados entre si só quando as duas páginas existem.

> **Pratique:** veja o código-fonte de três páginas suas e procure `canonical`. Aponta para onde deveria?
