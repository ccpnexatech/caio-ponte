---
title: Server Actions: formulário sem criar rota
description: Como uso Server Actions no OFIX, o que preciso conferir em cada uma e quando prefiro uma API.
uso: projeto
---

Server Action é uma função que roda no servidor e que o formulário chama direto.

```tsx
'use server'

export async function salvarDiagnostico(_: Estado, form: FormData): Promise<Estado> {
  const dados = Diagnostico.safeParse(Object.fromEntries(form))
  if (!dados.success) return { erros: dados.error.flatten().fieldErrors }

  const sessao = await exigirSessao()
  await api.salvar(sessao, dados.data)
  revalidatePath('/ordens')
  return { ok: true }
}
```

## Parece função, mas é endpoint

Qualquer pessoa pode chamar a action com qualquer dado. Então **toda** action confere, nesta ordem:

1. O formato do que chegou.
2. Quem está pedindo.
3. Se essa pessoa pode fazer isso.

## Quando prefiro uma API

Se o app do celular ou outro sistema também vai usar, a regra mora na API. No OFIX, a action é só a ponte entre o formulário e o NestJS. Assim a regra existe em um lugar só.

> **Pratique:** abra uma action sua e tire a validação do navegador. O servidor ainda se defende?
