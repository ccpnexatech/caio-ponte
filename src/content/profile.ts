// Fonte única do portfólio. O site e os vídeos Remotion leem daqui.
// Regra: nada aqui é inventado — cada fato vem do LinkedIn, do PDI ou dos repositórios.
export type L = { pt: string; en: string };
export type Lang = "pt" | "en";
export const pick = (l: L, lang: Lang) => l[lang];
export const langOf = (locale: string): Lang => (locale === "en" ? "en" : "pt");

export const PROFILE = {
  name: "Caio César Ponte",
  short: "Caio Ponte",
  role: { pt: "Desenvolvedor full-stack, especialista em front-end e mobile", en: "Full-stack developer, front-end and mobile specialist" },
  location: "Fortaleza · Ceará · Brasil",
  linkedin: "https://www.linkedin.com/in/caio-cesar-ponte/",
  github: "https://github.com/ccpnexatech",
  photo: "/caio.jpg",
  portrait: "/caio-retrato.jpg",
  availability: {
    pt: "Aberto a vagas full-stack, front-end ou mobile, com foco em times internacionais, trabalhando de Fortaleza.",
    en: "Open to full-stack, front-end or mobile roles, focused on international teams, working from Fortaleza, Brazil.",
  },
  global: {
    pt: "Base em Fortaleza, Ceará, Brasil · remoto para times internacionais · inglês avançado · UTC−3",
    en: "Based in Fortaleza, Ceará, Brazil · remote for international teams · advanced English · UTC−3",
  },
};

export type Chapter = {
  n: string;
  years: L;
  title: L;
  lede: L;
  body: L[];
};

export const CHAPTERS: Chapter[] = [
  {
    n: "01",
    years: { pt: "2022 a 2024", en: "2022 to 2024" },
    title: { pt: "Processos e documentação", en: "Processes and documentation" },
    lede: { pt: "Trainee de TI · Itarget Tecnologia", en: "IT Trainee · Itarget Tecnologia" },
    body: [
      {
        pt: "Mapeei processos e demandas de produto com métodos ágeis, identificando gargalos entre as áreas de negócio e o time técnico. Estruturei a documentação técnica e a gestão do conhecimento da empresa.",
        en: "Mapped processes and product requests using agile methods, identifying bottlenecks between business teams and engineering. Structured the company's technical documentation and knowledge management.",
      },
      {
        pt: "Conduzi treinamentos internos e atuei em pesquisa de mercado e prototipagem com foco na experiência do cliente.",
        en: "Ran internal training and worked on market research and customer-focused prototyping.",
      },
    ],
  },
  {
    n: "02",
    years: { pt: "2024 até hoje", en: "2024 to today" },
    title: { pt: "Front-end, mobile e integrações", en: "Front-end, mobile and integrations" },
    lede: { pt: "Desenvolvedor Front-End & Mobile · Itarget Tecnologia", en: "Front-End & Mobile Developer · Itarget Tecnologia" },
    body: [
      {
        pt: "Conduzo o discovery com as áreas de negócio e traduzo cada demanda em especificação técnica (endpoints, integrações e critérios de aceite), usada como contrato entre produto e desenvolvimento.",
        en: "I run discovery with business teams and turn each request into a technical spec (endpoints, integrations and acceptance criteria), used as the contract between product and engineering.",
      },
      {
        pt: "Estruturei a capacitação técnica interna, com materiais, mentoria e padrões documentados, e a cultura de code review do time.",
        en: "I set up internal technical training (materials, mentoring and documented standards) and the team's code-review practice.",
      },
    ],
  },
  {
    n: "03",
    years: { pt: "2024 até hoje", en: "2024 to today" },
    title: { pt: "Apps em produção", en: "Apps in production" },
    lede: { pt: "React Native · App Store e Google Play", en: "React Native · App Store and Google Play" },
    body: [
      {
        pt: "Desenvolvo e mantenho apps em React Native da implementação à publicação nas lojas. Conduzi a migração da API legada para a nova: mapeamento dos endpoints em uso, tratamento de erros e contingência entre sistemas.",
        en: "I build and maintain React Native apps from implementation to store release. I led the legacy-to-new API migration: mapping endpoints in use, error handling and fallback between systems.",
      },
      {
        pt: "Uso Firebase e Microsoft Clarity para monitoramento, análise de comportamento do usuário e diagnóstico de problemas em produção.",
        en: "I use Firebase and Microsoft Clarity for monitoring, user-behavior analysis and production diagnostics.",
      },
    ],
  },
  {
    n: "04",
    years: { pt: "2025 até hoje", en: "2025 to today" },
    title: { pt: "Projetos independentes", en: "Independent projects" },
    lede: { pt: "SaaS, APIs e ferramentas open source", en: "SaaS, APIs and open-source tools" },
    body: [
      {
        pt: "Projetos completos com CI, testes e decisões registradas em ADR: um SaaS multi-tenant, uma API com circuit breaker e cache, e ferramentas open source.",
        en: "Complete projects with CI, tests and decisions recorded as ADRs: a multi-tenant SaaS, an API with circuit breaker and cache, and open-source tools.",
      },
    ],
  },
];

// ---------- Estudos de caso ----------
// code.real = true: trecho copiado do repositório público (link no site).
// code.real = false: trecho ilustrativo do padrão — o código da empresa é privado.
export type Shot = { src: string; width: number; height: number; alt: L };
export type Backstage = {
  slug: string;
  name: string;
  /** A regra que deu origem ao projeto, em uma frase. Abre o cartão e a página dele. */
  rule: L;
  shots: Shot[];
  /** Trabalho com cliente ou empresa: qual é a relação. Projeto próprio fica sem. */
  relation?: L;
  kind: L;
  device: "phone" | "browser";
  color: string;
  url?: string;
  demo?: string;
  ask: L;
  rules: L[];
  decision: L;
  code: { file: string; lang: string; src: string; note: L; real: boolean; focus: number };
  callouts: L[];
  outcome: L;
  stack: string[];
};

export const BACKSTAGE: Backstage[] = [
  {
    slug: "academia-cearense-de-cinema",
    name: "Academia Cearense de Cinema",
    rule: { pt: "Publicação com erro não vai ao ar.", en: "A post with errors never goes live." },
    shots: [
      { src: "/casos/academia/inicio.webp", width: 1280, height: 860, alt: { pt: "Página inicial do site da Academia Cearense de Cinema, com o emblema dentro de um quadro de película", en: "Home page of the Academia Cearense de Cinema website, with its emblem inside a film frame" } },
      { src: "/casos/academia/filmoteca.webp", width: 1280, height: 860, alt: { pt: "Filmoteca com 199 filmes e busca por título ou direção", en: "Film library with 199 films and search by title or director" } },
      { src: "/casos/academia/alto-contraste.webp", width: 1280, height: 860, alt: { pt: "A mesma página inicial em alto contraste, preta e amarela", en: "The same home page in high contrast, black and yellow" } },
      { src: "/casos/academia/celular.webp", width: 780, height: 1328, alt: { pt: "Página inicial do site da Academia no celular", en: "Home page of the Academia website on a phone" } },
    ],
    relation: { pt: "Cliente", en: "Client" },
    kind: { pt: "Cliente · site no ar · código privado", en: "Client · live website · private code" },
    device: "browser",
    color: "#6B61C2",
    demo: "https://www.academiacearensedecinema.com.br",
    ask: {
      pt: "A Academia promove sessões, debates e livros sobre cinema. O site precisa ser a fonte oficial, sem depender do Instagram, e receber uma publicação nova sem ninguém abrir o código.",
      en: "The Academia runs film screenings, debates and books. The website has to be the official source, without depending on Instagram, and take a new post without anyone opening the code.",
    },
    rules: [
      { pt: "Sem data, sem resumo ou com imagem sem descrição, a publicação não vai ao ar.", en: "With no date, no summary or an image without a description, the post doesn't go live." },
      { pt: "Publicar é preencher um formulário. Ele vira uma prévia, que só entra no site depois da revisão.", en: "Publishing means filling in a form. It becomes a preview that only reaches the site after review." },
      { pt: "O site serve a mais gente: atalhos de teclado, alto contraste, texto maior, pausa das animações e Libras.", en: "The site serves more people: keyboard shortcuts, high contrast, larger text, paused animations and Brazilian Sign Language." },
    ],
    decision: {
      pt: "Guardar as publicações em arquivos de texto, com histórico, em vez de manter um painel com banco de dados. O formulário do GitHub gera o arquivo e abre o pedido de revisão, e a Vercel mostra a prévia. O PostgreSQL fica para o fórum e os comentários.",
      en: "Keep posts as text files with history instead of maintaining an admin panel with a database. A GitHub form generates the file and opens the review request, and Vercel shows the preview. PostgreSQL is used for the forum and comments.",
    },
    code: {
      file: "scripts/checar-conteudo.mjs",
      lang: "js",
      real: false,
      focus: 9,
      note: { pt: "Trecho resumido do verificador. O repositório do cliente é privado.", en: "Shortened excerpt of the checker. The client's repository is private." },
      src: `for (const { arquivo, dados, texto } of publicacoes) {
  const erro = (motivo) => erros.push(\`\${arquivo}: \${motivo}\`)

  if (!dados.titulo) erro('falta o título')
  if (!FORMATO_DATA.test(dados.data)) erro('a data deve ser AAAA-MM-DD')
  if (!dados.resumo?.length) erro('falta o resumo')
  if (!texto.trim()) erro('o texto está vazio')
  for (const imagem of dados.imagens ?? []) {
    if (!imagem.alt) erro(\`a imagem \${imagem.src} está sem descrição\`)
  }
}

process.exit(erros.length ? 1 : 0) // com erro, o site não é publicado`,
    },
    callouts: [
      { pt: "Endereço oficial, sem depender de rede social", en: "Official address, not tied to social media" },
      { pt: "Filmoteca com busca", en: "Searchable film library" },
      { pt: "Alto contraste em todas as páginas", en: "High contrast on every page" },
    ],
    outcome: {
      pt: "No ar em endereço próprio. Em dezembro de 2026, o site tinha 40 publicações, 199 filmes na filmoteca, 4 jogos e um fórum.",
      en: "Live on its own domain. In December 2026 the site had 40 posts, 199 films in the library, 4 games and a forum.",
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "GitHub Actions", "Vercel"],
  },
  {
    slug: "acessa-evento",
    name: "Acessa Evento",
    rule: { pt: "A entrada não pode depender da internet do pavilhão.", en: "Entry can't depend on the venue's internet." },
    shots: [
      { src: "/casos/acessa-evento/pode-entrar.webp", width: 560, height: 1244, alt: { pt: "Leitor da equipe depois de ler um ingresso: Pode entrar, e o aviso de que a pessoa precisa de intérprete de Libras", en: "Staff scanner after reading a ticket: cleared to enter, with a notice that the person needs a sign language interpreter" } },
      { src: "/casos/acessa-evento/ingresso.webp", width: 560, height: 1244, alt: { pt: "Ingresso com QR code no celular do participante", en: "Ticket with a QR code on the attendee phone" } },
      { src: "/casos/acessa-evento/agenda.webp", width: 560, height: 1244, alt: { pt: "Agenda do evento com os recursos de acessibilidade de cada sessão", en: "Event schedule with the accessibility resources of each session" } },
    ],
    kind: { pt: "Projeto independente · código aberto (MIT)", en: "Independent project · open source (MIT)" },
    device: "phone",
    color: "#6B61C2",
    url: "https://github.com/ccpnexatech/acessa-evento",
    ask: {
      pt: "Em eventos, a entrada depende de lista impressa e da internet do pavilhão, e a pessoa com deficiência precisa explicar o que precisa em cada etapa. O Brasil tem 14,4 milhões de pessoas com deficiência (IBGE, Censo 2022).",
      en: "At events, entry depends on printed lists and the venue's internet, and people with disabilities have to explain their needs at every step. Brazil has 14.4 million people with disabilities (IBGE, 2022 Census).",
    },
    rules: [
      { pt: "A entrada não pode depender da internet do pavilhão: o leitor da equipe decide sozinho, com a lista baixada antes.", en: "Entry can't depend on the venue's internet: the staff scanner decides on its own, with the list downloaded beforehand." },
      { pt: "Só passa QR autêntico, deste evento e dentro da validade; o mesmo ingresso em dois portões conta uma vez, e vale o primeiro pelo horário.", en: "Only authentic QR codes for this event and within validity pass; the same ticket at two gates counts once, and the earliest wins." },
      { pt: "Quem pede um recurso na inscrição (Libras, audiodescrição, acesso sem degraus) não explica de novo: a equipe é avisada no check-in.", en: "Whoever requests a resource at sign-up (sign language, audio description, step-free access) doesn't explain again: staff are told at check-in." },
    ],
    decision: {
      pt: "QR assinado com Ed25519 pela API e conferido no aparelho da equipe, sem rede; check-ins com id gerado no aparelho, reenviados sem duplicar e reconciliados pelo horário no PostgreSQL, com RLS isolando cada evento.",
      en: "QR signed with Ed25519 by the API and verified on the staff device, offline; check-ins get a device-generated id, are resent without duplicates and reconciled by time in PostgreSQL, with RLS isolating each event.",
    },
    code: {
      file: "apps/mobile/src/features/credenciamento/modelo.ts",
      lang: "ts",
      real: true,
      focus: 7,
      note: { pt: "Trecho real do repositório público: a decisão do leitor, sem internet.", en: "Real excerpt from the public repository: the scanner's decision, offline." },
      src: `export function avaliarIngresso(ingressoId: string, pacote: Pacote, locais: readonly CheckinLocal[]): Resultado {
  const participante = pacote.participantes.find((p) => p.ingressoId === ingressoId) ?? null;
  const anterior = primeiroCheckin(ingressoId, pacote, locais);
  return anterior ? { tipo: 'repetido', ingressoId, participante, anterior } : { tipo: 'valido', ingressoId, participante };
}

export function avaliarLeitura(texto: string, pacote: Pacote, verificador: Verificador, locais: readonly CheckinLocal[], agoraMs: number): Resultado {
  const leitura = lerToken(texto, verificador, pacote.evento.id, Math.floor(agoraMs / 1000));
  if (!leitura.ok) return { tipo: 'invalido', motivo: leitura.motivo };
  return avaliarIngresso(leitura.conteudo.i, pacote, locais);
}`,
    },
    callouts: [
      { pt: "Agenda com Libras, legenda e audiodescrição", en: "Schedule with sign language and captions" },
      { pt: "Ingresso com QR que vale sem internet", en: "Ticket QR that works offline" },
      { pt: "A equipe já sabe o recurso pedido", en: "Staff already know the requested resource" },
    ],
    outcome: {
      pt: "MVP aberto (MIT) e documentado para estudo: 178 testes no app e 176 na API (45 contra PostgreSQL real), 42 de 42 auditorias de acessibilidade sem violação nos 3 temas e 24 decisões registradas em ADR.",
      en: "Open (MIT) MVP documented for study: 178 tests in the app and 176 in the API (45 against real PostgreSQL), 42 of 42 accessibility audits with no violations across 3 themes, and 24 decisions recorded as ADRs.",
    },
    stack: ["React Native", "Expo", "Node.js", "PostgreSQL", "Ed25519"],
  },
  {
    slug: "apps",
    name: "Apps white-label",
    rule: { pt: "Um código só, um aplicativo para cada cliente.", en: "One codebase, one app for each client." },
    shots: [],
    relation: { pt: "Itarget Tecnologia, onde trabalho", en: "Itarget Tecnologia, where I work" },
    kind: { pt: "Itarget Tecnologia, empresa onde trabalho · apps usados por clientes dela · código privado", en: "Itarget Tecnologia, the company I work for · apps used by its clients · private code" },
    device: "phone",
    color: "#6B61C2",
    ask: {
      pt: "Cada entidade ou evento cliente recebe o próprio app nas lojas, e o app precisa continuar funcionando enquanto a API por trás dele é substituída.",
      en: "Each client organization or event gets its own app in the stores, and the app must keep working while the API behind it is replaced.",
    },
    rules: [
      { pt: "Um código base, muitos apps: marca, cores e módulos mudam por cliente.", en: "One codebase, many apps: brand, colors and modules change per client." },
      { pt: "A ativação de um app depende de uma ficha completa: dados e imagens no formato exigido pelas lojas.", en: "Activating an app depends on a complete form: data and images in the format the stores require." },
      { pt: "Durante a migração, API legada e API nova convivem sem interromper quem já usa.", en: "During migration, legacy and new APIs coexist without interrupting current users." },
    ],
    decision: {
      pt: "Mapear todos os endpoints em uso antes de trocar qualquer um e encapsular as chamadas com contingência para a API legada, registrando cada fallback no Firebase.",
      en: "Map every endpoint in use before replacing any, and wrap calls with a fallback to the legacy API, logging each fallback to Firebase.",
    },
    code: {
      file: "api/request.ts",
      lang: "ts",
      real: false,
      focus: 7,
      note: { pt: "Trecho ilustrativo do padrão aplicado. O código da empresa é privado.", en: "Illustrative excerpt of the pattern used. The company's code is private." },
      src: `type Source = "new" | "legacy";

export async function request<T>(path: string, init?: RequestInit): Promise<{ data: T; source: Source }> {
  try {
    const res = await fetch(\`\${API_NEW}\${path}\`, init);
    if (!res.ok) throw new HttpError(res.status);
    return { data: await res.json(), source: "new" };
  } catch (error) {
    if (!isMigratedEndpoint(path)) throw error;
    track("api_fallback", { path, reason: String(error) });
    const res = await fetch(\`\${API_LEGACY}\${path}\`, init);
    return { data: await res.json(), source: "legacy" };
  }
}`,
    },
    callouts: [
      { pt: "Marca e módulos vêm da configuração do cliente", en: "Brand and modules come from client config" },
      { pt: "Carregamento e erro tratados em toda tela", en: "Loading and error handled on every screen" },
      { pt: "Eventos no Firebase, sessões no Clarity", en: "Events in Firebase, sessions in Clarity" },
    ],
    outcome: { pt: "21 apps de clientes na App Store e no Google Play. A migração terminou sem interrupção para os usuários.", en: "21 client apps on the App Store and Google Play. The migration finished without interrupting users." },
    stack: ["React Native", "TypeScript", "REST", "Firebase", "Clarity"],
  },
  {
    slug: "ofix",
    name: "OFIX",
    rule: { pt: "O cliente aprova o orçamento pelo celular, sem criar conta.", en: "Customers approve the quote on their phone, without an account." },
    shots: [
      { src: "/casos/ofix/orcamento-celular.webp", width: 780, height: 1328, alt: { pt: "Orçamento aberto no celular do cliente, com os botões Recusar e Aprovar", en: "Quote open on the customer phone, with the Decline and Approve buttons" } },
      { src: "/casos/ofix/painel.webp", width: 1280, height: 860, alt: { pt: "Painel do OFIX, que começa pelos aparelhos que passaram do prazo", en: "OFIX dashboard, starting with the devices that are past their deadline" } },
      { src: "/casos/ofix/ordem.webp", width: 1280, height: 860, alt: { pt: "Uma ordem de serviço em diagnóstico, com o próximo passo em destaque", en: "A service order under diagnosis, with the next step highlighted" } },
      { src: "/casos/ofix/link.webp", width: 1280, height: 860, alt: { pt: "Ordem esperando a resposta do cliente, com o link do orçamento", en: "Order waiting for the customer, with the quote link" } },
    ],
    kind: { pt: "Projeto independente · demo pública", en: "Independent project · public demo" },
    device: "browser",
    color: "#6B61C2",
    url: "https://github.com/ccpnexatech/ofix",
    demo: "https://ofix-web.vercel.app",
    ask: {
      pt: "Assistências técnicas controlam ordens de serviço em papel e WhatsApp. O cliente não acompanha o status e o orçamento se perde.",
      en: "Repair shops track service orders on paper and WhatsApp. Customers can't follow the status and quotes get lost.",
    },
    rules: [
      { pt: "Cada assistência (tenant) tem filiais; nenhum dado pode cruzar de uma assistência para outra.", en: "Each shop (tenant) has branches; no data may cross from one shop to another." },
      { pt: "O cliente aprova o orçamento por link, sem criar conta; o link expira em 7 dias.", en: "Customers approve quotes via link, without an account; the link expires in 7 days." },
      { pt: "Garantia de 90 dias contada a partir da entrega.", en: "90-day warranty counted from delivery." },
    ],
    decision: {
      pt: "O tenant vem do usuário autenticado e fica no contexto da requisição (AsyncLocalStorage). Uma extensão do Prisma aplica o escopo em toda consulta; sem tenant, a consulta falha com CompanyIsolationError.",
      en: "The tenant comes from the authenticated user and lives in the request context (AsyncLocalStorage). A Prisma extension scopes every query; without a tenant, the query fails with CompanyIsolationError.",
    },
    code: {
      file: "apps/api/src/shared/infrastructure/database/company-scope.ts",
      lang: "ts",
      real: true,
      focus: 3,
      note: { pt: "Trecho real do repositório público.", en: "Real excerpt from the public repository." },
      src: `$allOperations({ model, operation, args, query }) {
  if (!SCOPED.has(model)) return query(args)
  const tenantId = currentCompany()
  if (tenantId === undefined) throw new CompanyIsolationError(model, operation)
  const scoped = args as Args
  if (CREATES.has(operation)) {
    scoped.data = Array.isArray(scoped.data)
      ? scoped.data.map((row) => ({ ...row, tenantId }))
      : { ...scoped.data, tenantId }
  } else {
    scoped.where = { ...scoped.where, tenantId }
  }
  if (operation === 'upsert') scoped.create = { ...scoped.create, tenantId }
  return query(scoped as typeof args)
}`,
    },
    callouts: [
      { pt: "O painel começa pelo que está atrasado", en: "The dashboard starts with what is late" },
      { pt: "A ordem mostra só o próximo passo", en: "The order shows only the next step" },
      { pt: "O orçamento vai por link, sem login", en: "The quote goes by link, no login" },
    ],
    outcome: { pt: "Aplicação no ar com demo pública, 569 testes de regra, API e tela, 39 de ponta a ponta no computador e no celular, e decisões registradas em ADR.", en: "Live app with a public demo, 569 rule, API and screen tests, 39 end-to-end tests on desktop and phone, and decisions recorded as ADRs." },
    stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "TypeScript"],
  },
  {
    slug: "fidc",
    name: "FIDC · Onboarding de cedentes",
    rule: { pt: "Um título com problema não derruba o lote inteiro.", en: "One bad title doesn't sink the whole batch." },
    shots: [],
    kind: { pt: "Projeto independente · em andamento", en: "Independent project · in progress" },
    device: "browser",
    color: "#6B61C2",
    url: "https://github.com/ccpnexatech/fidc-onboarding-cedente",
    ask: {
      pt: "Fundos de recebíveis conferem títulos à mão, a partir de planilhas enviadas por e-mail. O título recusado volta sem padrão e a conciliação com o custodiante acontece dias depois.",
      en: "Receivables funds check titles by hand from spreadsheets sent by email. Rejected titles come back unstructured, and reconciliation with the custodian happens days later.",
    },
    rules: [
      { pt: "Rejeição parcial: um título com problema não derruba o lote; os demais são comprados.", en: "Partial rejection: one bad title doesn't sink the batch; the rest are bought." },
      { pt: "A norma (CVM 175) é o piso; o regulamento do fundo só pode restringir mais.", en: "The regulation (CVM 175) is the floor; the fund's own rules can only be stricter." },
      { pt: "Reenviar o mesmo lote não pode gerar compra em duplicidade.", en: "Resending the same batch must never result in a duplicate purchase." },
    ],
    decision: {
      pt: "Idempotência por chave e impressão digital do conteúdo: o reenvio idêntico devolve a resposta original; a mesma chave com conteúdo diferente é recusada.",
      en: "Idempotency by key and content fingerprint: an identical resend returns the original response; the same key with different content is rejected.",
    },
    code: {
      file: "api/src/batch/domain/use-case/create-batch.use-case.ts",
      lang: "ts",
      real: true,
      focus: 4,
      note: { pt: "Trecho real do repositório público.", en: "Real excerpt from the public repository." },
      src: `async execute(input: CreateBatchInput): Promise<CreateBatchOutput> {
  const fingerprint = this.requestFingerprint.of(input.payload);
  const previous = await this.idempotencyRepository.findByKey(input.idempotencyKey);
  if (previous !== null) {
    if (previous.fingerprint !== fingerprint) {
      throw new IdempotencyKeyConflictException(input.idempotencyKey);
    }
    const original = await this.batchRepository.findById(previous.batchId);
    if (original !== null) {
      return { batch: original, replayed: true };
    }
  }
  // ...avalia elegibilidade título a título e grava o lote
}`,
    },
    callouts: [
      { pt: "10 regras de aceite ligadas à norma", en: "10 acceptance rules tied to regulation" },
      { pt: "Contrato OpenAPI da remessa", en: "OpenAPI contract for submissions" },
      { pt: "29 testes de homologação no CI", en: "29 acceptance tests in CI" },
    ],
    outcome: { pt: "Discovery com 9 pontos de falha mapeados, 11 histórias com critérios de aceite, API em NestJS, conciliação em SQL e 29 testes automatizados no CI.", en: "Discovery with 9 failure points mapped, 11 user stories with acceptance criteria, a NestJS API, SQL reconciliation and 29 automated tests in CI." },
    stack: ["NestJS", "TypeScript", "OpenAPI", "PostgreSQL", "Newman"],
  },
];

// ---------- Projetos na empresa (sem código público) ----------
export type CompanyWork = { name: L; role: string; desc: L; stack: string; share: number };
// share: participação aproximada da atividade no iGit (jul/2025 — out/2026), em %.
export const COMPANY_WORK: CompanyWork[] = [
  { name: { pt: "App mobile white-label", en: "White-label mobile app" }, role: "Developer", share: 54, stack: "React Native · TypeScript · Firebase", desc: { pt: "Principal frente de trabalho: telas, integrações, migração de API e publicação nas lojas.", en: "Main workstream: screens, integrations, API migration and store releases." } },
  { name: { pt: "Plataforma v5 e painel administrativo", en: "Platform v5 and admin panel" }, role: "Developer", share: 27, stack: "Monorepo · TypeScript", desc: { pt: "Nova versão do aplicativo e do admin, estruturada em monorepo para receber novos projetos.", en: "New version of the app and admin, structured as a monorepo to host new projects." } },
  { name: { pt: "Front-end React dos sistemas", en: "React front-end for internal systems" }, role: "Maintainer", share: 10, stack: "React · TypeScript", desc: { pt: "Mantenedor do repositório: revisão e integração de merge requests.", en: "Repository maintainer: reviewing and merging merge requests." } },
  { name: { pt: "Backoffice web", en: "Web back office" }, role: "Developer", share: 7, stack: "React · Jest · ESLint", desc: { pt: "Atualização de ferramentas, regras de lint e tipagem, testes unitários e correção de hidratação de tema.", en: "Tooling upgrades, lint and type rules, unit tests and a theme-hydration fix." } },
  { name: { pt: "Controle de acesso", en: "Access control" }, role: "Developer", share: 1, stack: "TypeScript", desc: { pt: "Serviço de permissões compartilhado entre os sistemas.", en: "Permission service shared across systems." } },
  { name: { pt: "Painel de versões dos apps", en: "App versions panel" }, role: "Developer", share: 0, stack: "TypeScript", desc: { pt: "Acompanhamento das versões publicadas de cada app.", en: "Tracking published versions of each app." } },
];

// ---------- Projetos independentes ----------
export type Project = { name: string; desc: L; stack: string; url?: string; status: L };
export const ALL_PROJECTS: Project[] = [
  { name: "Academia Cearense de Cinema", desc: { pt: "Site oficial da entidade, com publicações, filmoteca e fórum", en: "The organization's official website, with posts, a film library and a forum" }, stack: "Next.js · TypeScript · PostgreSQL", url: "https://www.academiacearensedecinema.com.br", status: { pt: "Cliente, no ar", en: "Client, live" } },
  { name: "Acessa Evento", desc: { pt: "App de eventos acessível: ingresso e check-in por QR sem internet, acessibilidade verificada em código", en: "Accessible events app: offline QR ticket and check-in, accessibility verified in code" }, stack: "Expo · Node.js · PostgreSQL", url: "https://github.com/ccpnexatech/acessa-evento", status: { pt: "Código aberto · MIT", en: "Open source · MIT" } },
  { name: "OFIX", desc: { pt: "SaaS multi-tenant de ordens de serviço, com demo pública", en: "Multi-tenant service-order SaaS with public demo" }, stack: "Next.js · NestJS · Prisma · PostgreSQL", url: "https://github.com/ccpnexatech/ofix", status: { pt: "Publicado", en: "Live" } },
  { name: "FIDC · Onboarding de cedentes", desc: { pt: "Do discovery à API homologada, com regras ligadas à CVM 175", en: "From discovery to an approved API, with rules tied to CVM 175" }, stack: "NestJS · OpenAPI · SQL · Newman", url: "https://github.com/ccpnexatech/fidc-onboarding-cedente", status: { pt: "Em andamento", en: "In progress" } },
  { name: "TransparênciaBR", desc: { pt: "API de inteligência empresarial com dados públicos", en: "Business-intelligence API on public data" }, stack: "Java 21 · Spring Boot · Redis", status: { pt: "Beta privado", en: "Private beta" } },
  { name: "Guia de Ativação", desc: { pt: "Ficha PDF → YAML → guia passo a passo para ativação de apps", en: "PDF form → YAML → step-by-step app activation guide" }, stack: "Python · YAML · LaTeX", status: { pt: "Uso interno", en: "Internal use" } },
  { name: "Este portfólio", desc: { pt: "Next.js + Remotion, com testes de acessibilidade no CI", en: "Next.js + Remotion, with accessibility tests in CI" }, stack: "Next.js · Remotion · Playwright", url: "https://github.com/ccpnexatech/caio-ponte", status: { pt: "Publicado", en: "Live" } },
  { name: "LeadFlow", desc: { pt: "Ferramenta open source de prospecção no LinkedIn", en: "Open-source LinkedIn prospecting tool" }, stack: "JavaScript · Brave Search API", url: "https://github.com/ccpnexatech/leadflow", status: { pt: "Open source", en: "Open source" } },
];

// ---------- Resultados que dá para conferir ou explicar em entrevista ----------
export const RESULTS: { value: string; text: L; source: L; url?: string }[] = [
  { value: "21", text: { pt: "apps de clientes publicados a partir de um código só", en: "client apps shipped from a single codebase" }, source: { pt: "Itarget Tecnologia, App Store e Google Play", en: "Itarget Tecnologia, App Store and Google Play" } },
  { value: "+99%", text: { pt: "dos usuários de Android sem falhas, na semana em que o uso de um app cresceu 10 vezes", en: "of Android users crash-free, in the week one app's usage grew 10 times" }, source: { pt: "Itarget Tecnologia, Firebase Crashlytics", en: "Itarget Tecnologia, Firebase Crashlytics" } },
  { value: "608", text: { pt: "testes automáticos no OFIX, da regra de negócio à tela", en: "automated tests in OFIX, from the business rule to the screen" }, source: { pt: "Código aberto no GitHub", en: "Open source on GitHub" }, url: "https://github.com/ccpnexatech/ofix" },
];

// ---------- IA no processo ----------
export const AI_STEPS: { title: L; text: L }[] = [
  { title: { pt: "Eu decido", en: "I decide" }, text: { pt: "A regra, as opções e o que não pode mudar. Escolha importante vira registro.", en: "The rule, the options and what can't change. Important choices are written down." } },
  { title: { pt: "A IA executa", en: "AI executes" }, text: { pt: "Lê o projeto, escreve a primeira versão, testa e procura o que faltou.", en: "It reads the project, writes the first version, tests it and looks for gaps." } },
  { title: { pt: "Eu confiro", en: "I check" }, text: { pt: "Leio a diferença, quebro de propósito e só então publico.", en: "I read the diff, break it on purpose and only then ship." } },
];

export const AI_WORK: { name: string; text: L; url?: string }[] = [
  { name: "mcp-sgs", text: { pt: "Servidor MCP com 13 ferramentas, que leva dados oficiais do Banco Central a assistentes de IA", en: "MCP server with 13 tools that brings official Brazilian Central Bank data to AI assistants" }, url: "https://github.com/ccpnexatech/mcp-sgs" },
  { name: "nexa-skills", text: { pt: "49 skills abertas que ensinam o meu processo ao Claude", en: "49 open skills that teach Claude my process" }, url: "https://github.com/ccpnexatech/nexa-skills" },
  { name: "Outlier AI", text: { pt: "Mais de 120 tarefas de treinamento de modelos de linguagem", en: "More than 120 language model training tasks" } },
];

// ---------- Rotina de trabalho (reflete o fluxo real no iGit) ----------
export const DAILY = [
  { when: { pt: "Triagem", en: "Triage" }, what: { pt: "Erros e sessões com fricção no Firebase e no Clarity; prioridades do dia no quadro de tarefas.", en: "Errors and friction sessions in Firebase and Clarity; day priorities on the task board." }, tools: ["Firebase", "Microsoft Clarity"] },
  { when: { pt: "Discovery", en: "Discovery" }, what: { pt: "Alinhamento com a área de negócio: regra documentada e critérios de aceite antes de abrir o editor.", en: "Alignment with the business team: documented rule and acceptance criteria before opening the editor." }, tools: ["Discovery", "Gherkin/BDD"] },
  { when: { pt: "Branch por tarefa", en: "Branch per task" }, what: { pt: "Uma branch por tarefa, nomeada pelo número dela (fix/, chore/, feat/), com commits pequenos e convencionais.", en: "One branch per task, named after its number (fix/, chore/, feat/), with small conventional commits." }, tools: ["Git", "Conventional Commits"] },
  { when: { pt: "Construção", en: "Building" }, what: { pt: "Telas fiéis ao design em React e React Native, com estados de carregamento, erro e vazio.", en: "Design-faithful screens in React and React Native, with loading, error and empty states." }, tools: ["React Native", "React", "TypeScript"] },
  { when: { pt: "Portões de qualidade", en: "Quality gates" }, what: { pt: "Lint, tipagem e testes unitários passam antes de qualquer merge request.", en: "Lint, type checks and unit tests pass before any merge request." }, tools: ["ESLint", "Jest", "CI/CD"] },
  { when: { pt: "Revisão e release", en: "Review and release" }, what: { pt: "Merge request em rascunho, revisão do time e uma branch de release que agrupa as entregas.", en: "Draft merge request, team review and a release branch that groups the deliveries." }, tools: ["Code review", "GitLab"] },
  { when: { pt: "Publicação", en: "Release" }, what: { pt: "Build e envio para App Store e Google Play; acompanhamento pós-release no Firebase.", en: "Build and submission to the App Store and Google Play; post-release monitoring in Firebase." }, tools: ["App Store", "Google Play", "EAS", "Firebase"] },
  { when: { pt: "Com IA", en: "With AI" }, what: { pt: "Agentes de IA com regras versionadas para documentação, revisão e pesquisa. As decisões técnicas ficam comigo e são registradas.", en: "AI agents with versioned rules for documentation, review and research. Technical decisions stay with me and are recorded." }, tools: ["Claude", "Gemini", "NotebookLM"] },
];

export const TOOLBOX = [
  { group: { pt: "Interface", en: "Interface" }, items: ["React", "React Native", "Next.js", "TypeScript", "Tailwind", "Expo", "Figma", "Remotion"] },
  { group: { pt: "Qualidade", en: "Quality" }, items: ["ESLint", "Jest", "Testing Library", "Detox", "Playwright", "CI/CD", "Code review", "Conventional Commits"] },
  { group: { pt: "Produção", en: "Production" }, items: ["App Store", "Google Play", "EAS", "Firebase", "Microsoft Clarity", "GitLab", "Git"] },
  { group: { pt: "Integração & dados", en: "Integration & data" }, items: ["REST", "NestJS", "Prisma", "PostgreSQL", "SQL", "NoSQL"] },
  { group: { pt: "Método & IA", en: "Method & AI" }, items: ["Discovery", "Gherkin/BDD", "ADR", "Claude", "MCP", "Gemini", "NotebookLM"] },
];

export const EDUCATION = [
  { title: { pt: "Ciência da Computação, Unifor", en: "Computer Science, Unifor" }, where: { pt: "Cursei o início da graduação e planejo voltar à faculdade em 2027", en: "I took the first part of the degree and plan to return to university in 2027" } },
  { title: { pt: "Full stack com IA, Digital College", en: "Full stack with AI, Digital College" }, where: { pt: "192 horas", en: "192 hours" } },
  { title: { pt: "Gestão de processos aplicada", en: "Applied process management" }, where: { pt: "Consultoria Gomes de Matos", en: "Gomes de Matos consultancy" } },
  { title: { pt: "Treinamento de modelos de IA (SFT)", en: "AI model training (SFT)" }, where: { pt: "Outlier AI · 2024–2025 · +120 tarefas", en: "Outlier AI · 2024–2025 · 120+ tasks" } },
  { title: { pt: "Inglês avançado", en: "Advanced English" }, where: { pt: "Diretrizes e documentação em inglês no dia a dia", en: "English guidelines and documentation every day" } },
  { title: { pt: "Ensino Médio", en: "High school" }, where: { pt: "Colégio Christus · 2020", en: "Colégio Christus · 2020" } },
];

export const GOALS = [
  { title: { pt: "Times internacionais", en: "International teams" }, text: { pt: "Atuar com times e produtos internacionais, trabalhando de Fortaleza, em inglês e com sobreposição de fuso com as Américas e a Europa.", en: "Work with international teams and products from Fortaleza, in English, with time-zone overlap with the Americas and Europe." } },
  { title: { pt: "Qualidade de interface", en: "Interface quality" }, text: { pt: "Testes automatizados no front-end, acessibilidade (WCAG) e estados de erro e carregamento consistentes.", en: "Front-end automated tests, accessibility (WCAG) and consistent error and loading states." } },
  { title: { pt: "Formação superior", en: "Higher education" }, text: { pt: "Voltar à graduação em 2027 e somar a base acadêmica ao que já faço em produção.", en: "Return to university in 2027 and add the academic foundation to what I already do in production." } },
];

// ---------- O que eu entrego (competências com evidência) ----------
export const DELIVER = [
  {
    h: { pt: "Apps e interfaces prontos para produção", en: "Production-ready apps and interfaces" },
    p: { pt: "React Native e React com TypeScript, fiéis ao design, publicados na App Store e no Google Play.", en: "React Native and React with TypeScript, true to design, released on the App Store and Google Play." },
    proof: { pt: "Apps white-label em produção", en: "White-label apps in production" },
  },
  {
    h: { pt: "APIs e integrações", en: "APIs and integrations" },
    p: { pt: "APIs REST, financeiras e de IA, com tratamento de erros e contingência, incluindo migração de API legada.", en: "REST, financial and AI APIs with error handling and fallback, including legacy API migration." },
    proof: { pt: "NestJS e PostgreSQL nos projetos próprios", en: "NestJS and PostgreSQL in my own projects" },
  },
  {
    h: { pt: "Entrega constante e revisada", en: "Constant, reviewed delivery" },
    p: { pt: "Mais de mil contribuições no último ano no GitLab da empresa: branches por tarefa, merge requests e revisão de código.", en: "Over a thousand contributions last year on the company GitLab: per-task branches, merge requests and code review." },
    proof: { pt: "Mais de mil contribuições em um ano", en: "Over a thousand contributions in a year" },
  },
  {
    h: { pt: "Discovery e especificação", en: "Discovery and specification" },
    p: { pt: "Levantamento com as áreas de negócio, regras documentadas, critérios de aceite e capacitação do time.", en: "Stakeholder discovery, documented rules, acceptance criteria and team training." },
    proof: { pt: "Estudo de caso FIDC", en: "FIDC case study" },
  },
] as const;

/** O caminho de um pedido, do jeito que o visitante precisa: quatro passos. A rotina completa fica em DAILY. */
export const METHOD: { title: L; text: L }[] = [
  { title: { pt: "Entendo a regra", en: "Understand the rule" }, text: { pt: "Converso com a área de negócio e escrevo a regra e os critérios de aceite antes de abrir o editor.", en: "I talk to the business team and write down the rule and the acceptance criteria before opening the editor." } },
  { title: { pt: "Construo da tela à API", en: "Build from screen to API" }, text: { pt: "React e React Native fiéis ao design, com erro e carregamento resolvidos, e a API que eles precisam.", en: "React and React Native true to the design, with errors and loading solved, and the API they need." } },
  { title: { pt: "Reviso com o time", en: "Review with the team" }, text: { pt: "Lint, tipos e testes passam antes do merge request, e o time revisa o código.", en: "Lint, types and tests pass before the merge request, and the team reviews the code." } },
  { title: { pt: "Publico e acompanho", en: "Release and follow" }, text: { pt: "Envio para a App Store e o Google Play e acompanho erros no Firebase e no Clarity.", en: "I ship to the App Store and Google Play and follow errors in Firebase and Clarity." } },
];

/** Caso de homologação do repositório do FIDC (HU-09): três títulos, um aceito e dois recusados com motivo. */
export const BATCH: { id: string; type: L; refused: L | null }[] = [
  { id: "DM-HOMOLOG-0025", type: { pt: "Duplicata", en: "Trade bill" }, refused: null },
  { id: "DM-HOMOLOG-0026", type: { pt: "Cheque", en: "Check" }, refused: { pt: "O fundo não aceita cheque", en: "The fund doesn't take checks" } },
  { id: "DM-HOMOLOG-0027", type: { pt: "Duplicata", en: "Trade bill" }, refused: { pt: "Venceu em 10/10/2026", en: "Expired on Oct 10, 2026" } },
];

/** O que aparece no vídeo da trajetória, para quem prefere ler. */
export const VIDEO_SCRIPT: Record<Lang, string[]> = {
  pt: ["Caio César Ponte, desenvolvedor full-stack, especialista em front-end e mobile.", "O que eu entrego: apps em produção, APIs e integrações, entrega constante e discovery.", "Capítulo 01, 2022 a 2024: processos e documentação. Trainee de TI na Itarget Tecnologia.", "Do pedido à especificação: pedido, regra, processo, documento.", "Capítulo 02, 2024 até hoje: front-end, mobile e integrações.", "21 apps de clientes com um código só, na App Store e no Google Play.", "Apps em produção: um app white-label no celular, com marca, carregamento e erro.", "Código do OFIX: sem a empresa definida, a consulta falha.", "Disponível para novas oportunidades. Contato: linkedin.com/in/caio-cesar-ponte."],
  en: ["Caio César Ponte, full-stack developer, front-end and mobile specialist.", "What I deliver: apps in production, APIs and integrations, constant delivery and discovery.", "Chapter 01, 2022 to 2024: processes and documentation. IT trainee at Itarget Tecnologia.", "From request to specification: request, rule, process, document.", "Chapter 02, 2024 to today: front-end, mobile and integrations.", "21 client apps from one single codebase, on the App Store and Google Play.", "Apps in production: a white-label app on a phone, with brand, loading and error states.", "OFIX code: without a company set, the query fails.", "Available for new opportunities. Contact: linkedin.com/in/caio-cesar-ponte."],
};
