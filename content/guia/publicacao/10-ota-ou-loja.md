---
title: Corrigir por OTA ou por versão nova na loja
description: Uma tabela rápida para decidir o caminho da correção sem arriscar o app instalado.
uso: dia-a-dia
comparacao: sim
---

Apareceu um defeito em produção. Qual caminho?

| Situação | OTA | Loja |
|---|---|---|
| Texto errado | Sim | |
| Cálculo errado em JavaScript | Sim | |
| Biblioteca com código nativo | | Sim |
| Permissão nova | | Sim |
| Versão nova do Expo | | Sim |
| App fecha ao abrir | Talvez não chegue | Sim |
| Funcionalidade nova grande | Evito | Sim |

A penúltima merece atenção. Se o app fecha antes de baixar a atualização, a correção por OTA pode nunca ser instalada.

## Minha ordem

1. Dá para **desligar** a parte com defeito pelo servidor? É o mais rápido.
2. É só JavaScript e o app abre? OTA, primeiro no canal de teste.
3. O resto vai pela loja, com pedido de revisão acelerada quando é grave.

## Registre

Toda correção por OTA também entra no código principal. Correção que só existe no ar some no próximo build.

> **Pratique:** pense no último defeito do seu app e passe pela lista. O caminho que você tomou foi o mais curto?
