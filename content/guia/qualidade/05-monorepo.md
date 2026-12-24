---
title: Monorepo: quando juntar os projetos
description: O que ganhei com pnpm e Turborepo no OFIX e quando dois repositórios são melhores.
uso: projeto
---

Monorepo é guardar vários projetos no mesmo repositório. No OFIX, API, site, contratos e banco ficam juntos.

## O que ganhei

- **Contrato compartilhado.** Mudei um campo na API, e o site não compila. O erro aparece no mesmo pull request.
- **Uma mudança, um pull request**, do banco à tela.
- **Um comando** para verificar tudo.

## As peças

```yaml
# pnpm-workspace.yaml
packages:
  - apps/*
  - packages/*
```

O Turborepo entende quem depende de quem, constrói na ordem certa e **não refaz** o que não mudou.

## O que custa

- A configuração inicial.
- Publicação mais delicada: cada serviço precisa saber qual parte construir.
- Permissão única. Quem vê uma parte vê todas.

## Quando separar

Times diferentes, ritmos diferentes ou uma parte aberta e outra fechada.

> **Pratique:** conte quantas vezes no mês uma tarefa exigiu dois pull requests em repositórios diferentes.
