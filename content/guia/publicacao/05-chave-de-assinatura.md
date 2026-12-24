---
title: Perdi a chave de assinatura do Android. E agora?
description: O que é a upload key, como pedir a troca no Play Console e como não passar por isso de novo.
uso: dia-a-dia
---

Todo app Android é assinado. Sem a chave certa, a loja recusa a atualização. Já precisei resolver isso no trabalho, e tem saída.

## Duas chaves, papéis diferentes

- **Chave do app:** fica com o Google quando o Play App Signing está ativo. Assina o que chega ao usuário.
- **Chave de upload:** fica com você. Prova que o envio é seu.

Se perdeu a de upload, dá para trocar. Por isso o Play App Signing deve estar ligado.

## O caminho

1. Gerar uma chave nova:

```bash
keytool -genkeypair -v -keystore upload.jks -alias upload \
  -keyalg RSA -keysize 2048 -validity 10000
```

2. Exportar o certificado:

```bash
keytool -export -rfc -keystore upload.jks -alias upload -file upload.pem
```

3. No Play Console, pedir a redefinição da chave de upload e enviar o `.pem`.
4. Esperar a data de ativação informada pelo Google.
5. Cadastrar a chave nova com `eas credentials` e gerar outro build.

## Para não repetir

Chave e senha em cofre do time, com dono definido. Nunca em conversa, e-mail ou repositório.

> **Pratique:** descubra hoje quem tem a chave do seu app. Se a resposta demorar, você já tem um risco.
