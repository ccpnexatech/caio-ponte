---
title: EAS Update: corrigir sem passar pela loja
description: O que pode e o que não pode ir em uma atualização OTA, com canais e cuidado para não quebrar o app.
uso: dia-a-dia
---

Atualização OTA (*over the air*) troca o JavaScript e as imagens do app já instalado. Serve para corrigir um texto ou um defeito em minutos.

```bash
eas update --channel production --message "Corrige data da agenda"
```

## O que pode

Tela, texto, estilo, lógica em JavaScript.

## O que não pode

Qualquer coisa nativa: biblioteca nova com código nativo, permissão, ícone do app, versão do Expo. Isso exige build novo. As lojas também não aceitam usar OTA para mudar o propósito do app.

## O risco

Enviar um JavaScript que espera um módulo que o app instalado não tem. O app fecha ao abrir. A proteção é a **runtime version**: o update só chega a quem tem o nativo compatível.

## Canais

Uso canais separados para desenvolvimento, homologação e produção. O mesmo pacote que foi testado é o que sobe. Nada de gerar outro na hora.

> **Pratique:** publique um update no canal de teste e faça a volta para o anterior. Treine antes de precisar.
