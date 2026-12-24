---
title: Onde o estado deve morar
description: URL, servidor, componente ou contexto: como decido o lugar do estado antes de instalar uma biblioteca.
uso: dia-a-dia
---

Antes de escolher uma biblioteca de estado, pergunto de quem é aquele dado.

| O dado é... | Onde coloco |
|---|---|
| Do servidor (lista, pedido) | Busca com cache, nunca copiado para estado global |
| Da navegação (filtro, página, aba) | Na URL |
| De uma tela só (campo, menu aberto) | `useState` no componente |
| De muitas telas (tema, idioma, sessão) | Contexto |

## A URL é subestimada

Filtro na URL resolve três problemas de uma vez: o botão voltar funciona, o link pode ser enviado e recarregar não perde nada. No simulador de custo de empresa, a simulação inteira cabe no endereço, e o cliente manda para o sócio.

## O erro clássico

Copiar o dado do servidor para um estado global cria duas verdades. Uma delas vai ficar velha.

## E Redux, Zustand e outros?

Servem quando existe estado de cliente complexo e compartilhado, como um editor. Na maioria das telas que faço, depois de aplicar a tabela, não sobra o que colocar lá.

> **Pratique:** abra seu estado global e marque o que veio do servidor. Provavelmente é mais da metade.
