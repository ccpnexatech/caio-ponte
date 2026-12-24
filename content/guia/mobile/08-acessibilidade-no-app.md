---
title: Acessibilidade no app: o leitor de tela como teste
description: O mínimo para TalkBack e VoiceOver e a regra que uso para impedir botão sem nome.
uso: projeto
---

No Acessa Evento, acessibilidade é o motivo de o app existir. Isso mudou a forma de escrever código.

## O mínimo por controle

```tsx
<Pressable accessibilityRole="button" accessibilityLabel="Favoritar palestra">
  <IconeEstrela />
</Pressable>
```

- **Papel:** botão, link, imagem.
- **Nome:** o que a pessoa ouve.
- **Alvo:** pelo menos 48 pontos.
- **Contraste:** 4,5 para 1 em texto normal.
- **Fonte:** nunca bloquear o aumento feito no sistema.

## Como não esqueço

Uma regra de lint do projeto recusa controle sem papel ou nome. Outra verificação percorre cada tela, em cada tema, e mede alvo e contraste. Quem esquece descobre antes do merge.

## O truque do Detox

Os testes de ponta a ponta encontram os botões **pelo texto que a pessoa vê ou ouve**, e não por um identificador escondido. Se o teste não acha, o leitor de tela também não acha.

> **Pratique:** ligue o TalkBack ou o VoiceOver, feche os olhos e faça a tarefa principal do seu app.
