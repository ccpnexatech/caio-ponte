---
title: Playwright: jornadas na web
description: Como testo sites em computador e celular, com exemplos de casos que valem o tempo.
uso: projeto
---

Playwright controla navegadores de verdade. Uso no OFIX e neste site.

```ts
test('o cliente aprova o orçamento sem conta', async ({ page }) => {
  await page.goto(link)
  await page.getByRole('button', { name: 'Aprovar' }).click()
  await expect(page.getByRole('heading', { name: 'Orçamento aprovado' })).toBeVisible()
})
```

## Casos que mais acharam defeito

- **Dois aparelhos ao mesmo tempo** respondendo o mesmo orçamento. Vale o primeiro.
- **Internet cai ao salvar.** Nada digitado pode sumir.
- **Tela de 320 px**, em todos os idiomas.
- **Só com o teclado**, do menu à confirmação.

## Configuração que ajuda

- Dois projetos: computador e celular.
- `trace` ligado na falha. Você vê o filme do que aconteceu.
- Nada de `waitForTimeout`. Espere por algo visível.

## Playwright ou Cypress?

Escolhi o Playwright porque testa vários navegadores, abre duas sessões no mesmo teste e roda em paralelo sem configuração extra.

> **Pratique:** automatize a jornada que você testa à mão toda vez que publica.
