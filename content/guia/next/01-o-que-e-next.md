---
title: Next.js: o que ele acrescenta ao React
description: Rotas, servidor, imagens e build: o que o Next.js resolve e quando ele é peso demais.
uso: projeto
---

React desenha a tela. O Next.js cuida do resto: rotas, busca de dados no servidor, imagens, fontes, metadados e build.

## O que mais uso

- **Rotas por pasta.** `app/ordens/[id]/page.tsx` vira `/ordens/123`.
- **Componentes no servidor.** Leem dados sem enviar esse código ao navegador.
- **Páginas prontas no build.** Este guia inteiro é gerado antes, por isso abre rápido.
- **Imagem e fonte otimizadas**, sem configurar servidor de arquivo.

## Onde está nos meus projetos

OFIX, simulador de custo de empresa e este portfólio.

## Quando não usaria

- Painel interno que só abre depois do login e já tem uma API pronta: React com Vite é mais simples.
- Página única sem interação: HTML resolve.

## O custo

O Next muda rápido. Entre versões, mudaram o cache, o nome do arquivo de interceptação e o empacotador padrão. Quem escolhe Next aceita acompanhar o ritmo.

> **Pratique:** liste o que seu projeto usa do Next. Se for só o roteador, talvez você não precise dele.
