import { SITE_URL } from "@/lib/site";
import { GUIDE_UPDATED } from "@/content/guide";
import { PROFILE } from "@/content/profile";
import type { Lesson } from "@/lib/guide";

const PERSON_ID = `${SITE_URL}/#pessoa`;

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: PROFILE.name,
    jobTitle: PROFILE.role.pt,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.photo}`,
    address: { "@type": "PostalAddress", addressLocality: "Fortaleza", addressRegion: "CE", addressCountry: "BR" },
    worksFor: { "@type": "Organization", name: "Itarget Tecnologia" },
    knowsAbout: ["React", "React Native", "TypeScript", "Next.js", "NestJS", "PostgreSQL", "APIs REST", "Firebase", "Model Context Protocol"],
    knowsLanguage: ["pt-BR", "en"],
    sameAs: [PROFILE.linkedin, PROFILE.github],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: SITE_URL,
    name: `${PROFILE.name}, portfólio`,
    author: { "@id": PERSON_ID },
    inLanguage: ["pt-BR", "en"],
  };
}

export function lessonSchema(lesson: Lesson, trailName: string) {
  const guide = `${SITE_URL}/pt-BR/guia`;
  const trail = `${guide}/${lesson.trail}`;
  const url = `${trail}/${lesson.slug}`;
  const crumbs = [["Guia", guide], [trailName, trail], [lesson.title, url]];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["TechArticle", "LearningResource"],
        headline: lesson.title,
        description: lesson.description,
        url,
        mainEntityOfPage: url,
        inLanguage: "pt-BR",
        isAccessibleForFree: true,
        learningResourceType: "Lição",
        position: lesson.number,
        image: `${SITE_URL}${PROFILE.photo}`,
        datePublished: GUIDE_UPDATED,
        dateModified: GUIDE_UPDATED,
        author: { "@type": "Person", "@id": PERSON_ID, name: PROFILE.name, url: `${SITE_URL}/pt-BR/sobre` },
      },
      { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], index) => ({ "@type": "ListItem", position: index + 1, name, item })) },
    ],
  };
}
