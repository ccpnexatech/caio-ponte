import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { TRAILS, USAGE, type TrailSlug, type Usage } from "@/content/guide";

export type Lesson = { trail: TrailSlug; slug: string; number: number; title: string; description: string; usage: Usage; comparison: boolean; body: string };

const ROOT = join(process.cwd(), "content/guia");

function parse(trail: TrailSlug, file: string): Lesson {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(readFileSync(join(ROOT, trail, file), "utf8"));
  const name = /^(\d+)-(.+)\.md$/.exec(file);
  if (!match || !name) throw new Error(`Lição fora do formato: ${trail}/${file}`);
  const meta = new Map(match[1].split("\n").map((line) => {
    const at = line.indexOf(": ");
    return [line.slice(0, at), line.slice(at + 2)] as const;
  }));
  const title = meta.get("title");
  const description = meta.get("description");
  const usage = meta.get("uso");
  if (!title || !description || !usage || !(usage in USAGE)) throw new Error(`Lição sem título, descrição ou uso: ${trail}/${file}`);
  return { trail, slug: name[2], number: Number(name[1]), title, description, usage: usage as Usage, comparison: meta.has("comparacao"), body: match[2].trim() };
}

export const LESSONS: Lesson[] = TRAILS.flatMap(({ slug }) =>
  readdirSync(join(ROOT, slug)).filter((file) => file.endsWith(".md")).sort().map((file) => parse(slug, file)),
);

export const lessonsOf = (trail: string) => LESSONS.filter((lesson) => lesson.trail === trail);
export const findLesson = (trail: string, slug: string) => LESSONS.find((lesson) => lesson.trail === trail && lesson.slug === slug);
