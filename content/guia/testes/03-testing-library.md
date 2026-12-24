---
title: Testar a tela como quem usa
description: Por que procuro elementos por papel e nome, com exemplos em React e React Native.
uso: dia-a-dia
---

A Testing Library tem uma ideia simples: o teste usa a tela **como a pessoa usa**. Ela não vê classe CSS nem estado interno. Vê um botão chamado "Salvar".

```tsx
it('mantém o texto quando o servidor recusa', async () => {
  render(<FormDeDiagnostico salvar={recusar} />)

  fireEvent.change(screen.getByLabelText('Diagnóstico'), { target: { value: 'Placa oxidada' } })
  fireEvent.click(screen.getByRole('button', { name: 'Salvar' }))

  expect(await screen.findByRole('alert')).toBeDefined()
  expect(screen.getByLabelText('Diagnóstico')).toHaveProperty('value', 'Placa oxidada')
})
```

## A ordem da busca

1. Papel e nome: `getByRole('button', { name: 'Salvar' })`.
2. Rótulo: `getByLabelText`.
3. Texto visível.
4. `testID`, só quando nada acima serve.

Se só o item 4 funciona, a tela tem um problema de acessibilidade. O teste acabou de achar.

## Teste que falha às vezes

Já perdi tempo com um que conferia o foco logo depois do aviso aparecer. O React escreve o texto e move o foco **em seguida**. A saída é esperar pela condição, nunca por um tempo fixo.

> **Pratique:** troque um `testID` por papel e nome. Precisou mudar a tela?
