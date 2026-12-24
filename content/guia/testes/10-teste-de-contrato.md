---
title: OpenAPI e Newman: homologar uma API
description: Como o contrato vira documento, simulação e bateria de testes no projeto do FIDC.
uso: projeto
---

Quando duas equipes se integram, o contrato é a única coisa que as duas leem. No FIDC, escrevi o **OpenAPI antes** do código.

## O que o contrato entrega

- Documentação navegável.
- Uma API simulada, para o outro lado começar sem esperar.
- Validação: cada requisição é conferida contra o próprio contrato.

## Newman

Newman executa uma coleção do Postman na linha de comando:

```bash
npx newman run fidc-remessa.postman_collection.json
```

São 29 casos e 63 conferências rodando no CI. O nome de cada caso cita a história e a regra, como `HU-03 · RN-02 · vencido`.

## O caso que ninguém lembra

**Reenvio.** A rede cai depois que o servidor gravou, e o cliente manda de novo. Com uma chave de idempotência:

- mesma chave e mesmo conteúdo devolvem a resposta original;
- mesma chave e conteúdo diferente devolvem 409.

Sem isso, o fundo compraria o mesmo título duas vezes.

> **Pratique:** chame seu endpoint de criação duas vezes seguidas com o mesmo corpo. Quantos registros nasceram?
