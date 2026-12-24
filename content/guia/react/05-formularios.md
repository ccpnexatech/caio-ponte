---
title: Formulários que não perdem o que a pessoa digitou
description: Validação, mensagem de erro e envio: o que faço para um formulário aguentar internet ruim e erro do servidor.
uso: dia-a-dia
---

Formulário é onde a pessoa mais investe tempo no seu sistema. Perder o que ela digitou é o pior erro possível.

## O mínimo

- Rótulo visível em todo campo. O texto de exemplo dentro do campo não é rótulo.
- Erro ao lado do campo, dizendo como corrigir.
- O foco vai para o primeiro campo com problema.
- Botão com estado de envio, para não mandar duas vezes.
- Se falhar, **tudo continua preenchido**.

## Uma validação, dois lugares

Uso [Zod](guia:react/typescript-com-zod) para descrever o formato uma vez. O navegador usa para ajudar, e o servidor usa para proteger. Validação só no navegador não protege nada.

```ts
const Diagnostico = z.object({
  texto: z.string().trim().min(10, 'Conte um pouco mais: ao menos 10 letras.'),
})
```

## Preciso de biblioteca?

Para poucos campos, formulário nativo com Server Action resolve. Para muitos campos que dependem uns dos outros, React Hook Form ajuda a não redesenhar tudo a cada tecla.

> **Pratique:** preencha seu formulário, desligue a internet e envie. O que sobrou na tela?
