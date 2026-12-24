---
title: Como confiro o que a IA escreveu
description: Os erros que mais aparecem e a rotina de verificação antes de aceitar um código gerado.
uso: dia-a-dia
---

Código gerado costuma parecer certo. Essa é a parte perigosa.

## Erros que mais encontro

- Função que não existe na versão que uso.
- Teste que passa porque simula tudo.
- Tratamento de erro que engole o erro.
- Mudança a mais, em arquivo que ninguém pediu.
- Texto confiante sobre algo que não foi verificado.

## Minha rotina

1. Leio a **diferença**, e não o resumo.
2. Rodo tipos, lint e testes.
3. Abro a tela e tento quebrar.
4. Quebro o código de propósito para ver o teste falhar.
5. Pergunto: "o que você não testou?".

A pergunta 5 é barata e revela muito.

## Fato precisa de fonte

Número, preço, versão e regra de loja eu confiro na origem. Neste guia, cada afirmação sobre os meus projetos aponta para um repositório ou saiu de um dado que eu tenho.

## A responsabilidade

Se está no meu commit, é meu. "Foi a IA" não é resposta para quem usa o sistema.

> **Pratique:** no próximo código gerado, encontre um problema antes de aceitar. Quase sempre existe um.
