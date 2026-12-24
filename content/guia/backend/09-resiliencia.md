---
title: Quando o serviço do outro cai
description: Tempo limite, nova tentativa, circuit breaker e plano B, com um caso do meu trabalho.
uso: projeto
---

Todo serviço externo vai cair. A pergunta é o que seu sistema faz nesse momento.

## As camadas, em ordem

1. **Tempo limite.** Sem ele, a sua tela espera para sempre.
2. **Nova tentativa**, com espera crescente, e só para o que pode repetir sem duplicar.
3. **Circuit breaker.** Depois de várias falhas, para de tentar por um tempo e responde na hora.
4. **Plano B.** Dado guardado, outra fonte ou uma mensagem honesta.

## Um caso real

Conduzi a migração de uma API antiga para a nova em um app em produção. O caminho foi:

- mapear os endpoints realmente usados;
- tratar os erros de cada um;
- manter uma contingência entre os dois sistemas.

Meu conselho para quem vai fazer o mesmo: **registre** toda vez que a reserva for acionada. É isso que mostra o que ainda depende da antiga. Sem o registro, desligar é aposta.

## Cuidado

Nova tentativa automática em cima de um serviço que já está caindo piora a queda.

> **Pratique:** troque o endereço de um serviço externo por um inválido no seu ambiente local. A tela sobrevive?
