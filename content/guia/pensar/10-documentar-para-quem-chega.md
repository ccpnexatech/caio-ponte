---
title: Documentação para quem chega na segunda-feira
description: O que escrevo em um README e em um guia interno para que outra pessoa rode, entenda e mude o projeto.
uso: dia-a-dia
---

Comecei em tecnologia escrevendo documentação e treinando equipe. Aprendi que documento bom responde a pergunta na ordem em que ela aparece.

## A ordem do README

1. **O que é**, em duas frases.
2. **Como rodo**, em comandos que funcionam copiando e colando.
3. **Onde mudo cada coisa**, em uma tabela.
4. **Por que é assim**, com link para as decisões.

A tabela do item 3 é a parte mais usada:

| Quero mudar | Arquivo |
|---|---|
| Texto | `src/content` |
| Cor | `src/styles/globals.css` |

## Documento que confere a si mesmo

Texto envelhece. Por isso prefiro documento que o CI verifica: diagrama gerado do banco, lista de regras que precisa bater com os testes, comando de instalação que roda de verdade.

## O que não escrevo

O que o código já diz. Comentário que repete a linha de baixo vira mentira na primeira mudança.

> **Pratique:** peça para alguém rodar seu projeto só com o README e não responda nada. Cada pergunta é uma linha que falta.
