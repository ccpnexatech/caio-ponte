---
title: Publicar no Google Play sem susto
description: Trilhas de teste, formulário de dados e liberação gradual no Play Console.
uso: dia-a-dia
---

O Play Console é mais flexível que o da Apple, e tem mais formulários.

## Trilhas

| Trilha | Para quem |
|---|---|
| Teste interno | O time, em minutos |
| Teste fechado | Convidados |
| Teste aberto | Qualquer pessoa que aceite |
| Produção | Todos |

O mesmo arquivo sobe de uma trilha para outra. Não gere outro build para produção.

## Liberação gradual

Começo com uma parte pequena dos usuários, olho o Crashlytics e aumento. Se der problema, interrompo. Quem já atualizou fica com a versão nova, então a correção precisa vir com número **maior**.

## O que costuma atrasar

- Formulário de **segurança dos dados** desatualizado.
- Exigência de nível mínimo de API do Android, que sobe todo ano.
- Conta pessoal nova, que tem etapa obrigatória de testes antes de liberar produção.

> **Pratique:** abra a segurança dos dados do seu app e compare com os SDKs instalados. Bate?
