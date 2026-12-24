---
title: Detox: testar o app de verdade no aparelho
description: Como o Detox funciona, por que ele espera sozinho e como uso no Acessa Evento.
uso: projeto
---

Detox controla o aplicativo **instalado** no emulador ou no simulador: toca, digita, rola e confere.

## O diferencial

Ele é *gray box*: conhece o app por dentro. Sabe quando há animação, requisição ou temporizador rodando e **espera terminar** antes do próximo passo. É isso que reduz o teste que falha às vezes.

```ts
it('entra só com o e-mail e o código, sem senha', async () => {
  await entrarComoNovo(email, 'Ana Participante')
  await expect(aba('ingresso')).toBeVisible()
})
```

## Como uso

No Acessa Evento, a jornada completa roda com o app em versão de produção, a API e o banco de verdade: entrar, se inscrever, receber o ingresso e abrir **sem internet**. A configuração está [aberta no repositório](gh:acessa-evento/blob/master/apps/mobile/.detoxrc.js).

## Uma regra que recomendo

Achar elementos pelo que a pessoa vê ou ouve. Assim o teste também verifica o leitor de tela.

## O preço

Precisa compilar o app nativo, configurar emulador no CI e ter paciência no começo.

> **Pratique:** escolha **uma** jornada, a que mais dói se quebrar. Não comece por dez.
