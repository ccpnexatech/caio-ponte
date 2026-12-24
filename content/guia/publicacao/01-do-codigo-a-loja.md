---
title: Do código à loja: o caminho inteiro
description: As etapas de publicação de um app React Native, do build à liberação gradual, e onde costuma travar.
uso: dia-a-dia
---

Publicar é a parte que os tutoriais pulam. Este é o caminho que faço:

1. **Versão e código de build** definidos.
2. **Build de produção** no EAS.
3. **Envio** para o App Store Connect e o Play Console.
4. **Teste interno** com o arquivo real, no aparelho.
5. **Textos, imagens e declarações** da loja.
6. **Revisão** da Apple e do Google.
7. **Liberação**, de preferência aos poucos.
8. **Acompanhamento** nas primeiras horas.

## Onde trava

| Problema | Como evito |
|---|---|
| Credencial perdida | Guardada no EAS e com cópia do responsável |
| Declaração de dados desatualizada | Revisada quando entra SDK novo |
| Conta de teste que não funciona | Testada na véspera |
| Versão repetida | Incremento automático |

## O que aprendi

O dia da publicação não é dia de descobrir nada. O teste do passo 4 é o mais importante: pega o que o simulador esconde.

> **Pratique:** escreva o passo a passo da sua última publicação. O que só existe na sua cabeça?
