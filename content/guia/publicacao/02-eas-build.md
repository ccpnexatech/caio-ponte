---
title: EAS Build: perfis para cada momento
description: Como organizo os perfis de desenvolvimento, prévia e produção no eas.json.
uso: dia-a-dia
---

O EAS Build compila o app na nuvem do Expo. Não preciso de um Mac para gerar o arquivo do iPhone.

```json
{
  "cli": { "appVersionSource": "remote" },
  "build": {
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" }
    },
    "production": { "autoIncrement": true }
  }
}
```

## Os perfis que uso

- **development:** com ferramentas de desenvolvedor.
- **preview:** igual ao de produção, mas instala por link. É o que envio para alguém testar.
- **production:** vai para a loja, com número de build automático.

## Detalhes que economizam horas

- `extends` evita repetir configuração entre marcas.
- `appVersionSource: remote` deixa o EAS cuidar do número do build. Acaba o conflito de versão entre pessoas.
- Android tem dois formatos: **APK** instala direto, e **AAB** é o que a loja pede.

O arquivo completo do Acessa Evento está [no repositório](gh:acessa-evento/blob/master/apps/mobile/eas.json).

> **Pratique:** crie o perfil `preview` e instale no celular de alguém que não é do time.
