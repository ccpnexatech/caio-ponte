---
title: Acessibilidade automática com axe
description: O que o axe pega, o que ele não pega e como coloco a verificação em todas as páginas.
uso: projeto
---

O axe é um motor que confere regras de acessibilidade que uma máquina consegue medir.

```ts
import AxeBuilder from '@axe-core/playwright'

for (const tema of ['normal', 'dark', 'high']) {
  test(`início sem violações no tema ${tema}`, async ({ page }) => {
    await abrirComTema(page, tema)
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze()
    expect(violations).toEqual([])
  })
}
```

## O que ele achou nos meus projetos

- Texto de etapas futuras claro demais no OFIX.
- Lista de dados montada com a estrutura errada, que confundia o leitor de tela.

Nenhum dos dois eu tinha visto com os olhos.

## O que ele não acha

- Se o texto alternativo faz sentido.
- Se a ordem de leitura conta a história certa.
- Se a tarefa é possível só ouvindo.

Nota 100 significa "nenhum erro que a máquina sabe procurar". O resto é [teste com pessoas](guia:design/acessibilidade-na-pratica).

> **Pratique:** rode o axe na sua página principal, nos dois temas.
