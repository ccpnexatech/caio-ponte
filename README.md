# Portfólio de Caio César Ponte

Desenvolvedor full-stack, especialista em front-end e mobile. No ar em [caio-ponte.vercel.app](https://caio-ponte.vercel.app), em português e inglês.

Cada projeto começa pela regra de negócio e mostra a tela, a decisão e o código que nasceram dela.

## Rodar

```bash
npm ci --legacy-peer-deps
npm run dev            # site
npm run test:e2e       # acessibilidade, som, larguras e navegação (depois de npm run build)
npm run video:studio   # editar os vídeos
npm run audio          # refazer as trilhas, se mudar um texto ou código que aparece no vídeo
```

## Onde fica cada coisa

| Quero mudar | Arquivo |
|---|---|
| Texto, projeto, experiência | `src/content/profile.ts` (o site e os vídeos leem daqui) |
| Cor, espaço, tema escuro e alto contraste | `src/styles/globals.css` |
| Página inicial | `src/components/home` |
| Página de um projeto | `src/app/[locale]/projetos/[slug]` |
| Sobre | `src/app/[locale]/sobre` |
| Barra de acessibilidade (padrão gov.br) | `src/components/a11y` |
| Vídeos | `src/remotion` |
| Lições do guia | `content/guia/<trilha>/<ordem>-<endereço>.md` |
| Trilhas e rótulos do guia | `src/content/guide.ts` |

**Projeto novo:** acrescente em `BACKSTAGE`, com a regra em uma frase e telas reais em `public/casos`. A página, o sitemap e os testes de acessibilidade passam a incluí-lo.

**Lição nova:** crie o arquivo `.md` com `title`, `description` e `uso` (`dia-a-dia`, `projeto`, `explorando` ou `conceito`). Use `guia:trilha/licao` para ligar a outra lição e `gh:repositorio/caminho` para o código. O sitemap, a busca e o `llms.txt` se atualizam sozinhos, e um link quebrado derruba o build. O guia existe só em português.

**Regra do conteúdo:** nada inventado. O que é ilustração aparece com aviso.

O visual segue o [nexa-skills](https://github.com/ccpnexatech/nexa-skills): uma cor principal, o resto calculado.
