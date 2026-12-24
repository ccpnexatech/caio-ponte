---
title: Lighthouse: ler a nota sem se enganar
description: O que cada categoria mede, o que é a nova Agentic Browsing e por que 100 não é o fim.
uso: projeto
---

O Lighthouse está no Chrome, na aba de mesmo nome. Ele mede cinco coisas:

| Categoria | Pergunta |
|---|---|
| Performance | Aparece rápido e não pula? |
| Accessibility | Os erros que a máquina sabe achar existem? |
| Best Practices | Há problema de segurança ou qualidade? |
| SEO | O buscador consegue ler? |
| Agentic Browsing | Um agente de IA consegue usar? |

A última é nova e experimental. Ela não tem nota de 0 a 100: mostra quantas verificações passaram, como árvore de acessibilidade bem formada, estabilidade visual e a existência de um `llms.txt`.

## Como uso

- Janela anônima, sem extensões.
- Celular **e** computador. O celular é mais severo.
- Três medições, porque a nota varia.
- Em **todos os tipos de página**, e não só na inicial.

## Onde a nota engana

É laboratório: um aparelho, uma rede. A experiência de quem visita está nos dados de campo, no Search Console. E acessibilidade 100 só quer dizer que nenhum erro automático foi achado.

> **Pratique:** meça uma página interna do seu site. Aposto que a nota é menor que a da inicial.
