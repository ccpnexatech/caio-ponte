import type { Lang } from "../../content/profile";

// Todo texto que aparece dentro dos vídeos, nos dois idiomas.
export const KT = {
  pt: {
    chapter: "Capítulo", backstage: "Bastidores", nextEvent: "Próximo evento", event: "Congresso 2026",
    tiles: ["Agenda", "Notícias", "Carteirinha", "Mapa"], offline: "Sem conexão", offlineSub: "Mostrando a última versão salva.", retry: "Tentar de novo", org: "Entidade",
  },
  en: {
    chapter: "Chapter", backstage: "Backstage", nextEvent: "Next event", event: "Congress 2026",
    tiles: ["Schedule", "News", "Member ID", "Map"], offline: "No connection", offlineSub: "Showing the last saved version.", retry: "Try again", org: "Organization",
  },
} satisfies Record<Lang, unknown>;
