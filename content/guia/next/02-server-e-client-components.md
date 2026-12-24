---
title: Server e Client Components sem confusão
description: A regra simples que uso para decidir o que roda no servidor e o que precisa de "use client".
uso: projeto
---

Por padrão, um componente no App Router roda **no servidor**. Ele busca dados e entrega HTML. O código dele não vai para o navegador.

Você marca `"use client"` só quando precisa de:

- estado (`useState`) ou efeito;
- evento (`onClick`, `onChange`);
- API do navegador (`localStorage`, tamanho da janela).

## A regra: empurre o cliente para a ponta

```tsx
// servidor: texto, imagem, dados
export default async function Projeto() {
  const projeto = await buscar()
  return (
    <article>
      <h1>{projeto.nome}</h1>
      <BotaoCopiar texto={projeto.codigo} /> {/* só isto é cliente */}
    </article>
  )
}
```

Marcar a página inteira como cliente por causa de um botão leva todo o conteúdo junto.

## A pegadinha

O que é importado por um componente de cliente vira cliente também. Já aconteceu comigo neste site: um arquivo de cores importava uma biblioteca de vídeo, e ela ia junto para a página inicial. Separar o arquivo resolveu.

> **Pratique:** procure `"use client"` no topo das suas páginas. Quanto dali é realmente interativo?
