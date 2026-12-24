import { expect, test } from "@playwright/test";
import { TRAILS } from "../../src/content/guide";

test("o sitemap tem as 100 lições, e todas abrem com título e descrição próprios", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>[^<]*?(\/pt-BR\/guia\/[^/<]+\/[^<]+)<\/loc>/g)].map(([, path]) => path);
  expect(paths).toHaveLength(100);
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = await response.text();
    titles.add(/<title>([^<]+)/.exec(html)?.[1] ?? "");
    descriptions.add(/<meta name="description" content="([^"]+)/.exec(html)?.[1] ?? "");
    expect(html.match(/<h1/g), path).toHaveLength(1);
  }
  expect(titles.size).toBe(100);
  expect(descriptions.size).toBe(100);
});

test("a busca ignora acento e mostra a lição", async ({ page }) => {
  await page.goto("/pt-BR/guia");
  await page.getByRole("searchbox", { name: "Buscar no guia" }).fill("publicacao app store");
  await expect(page.getByRole("main").getByRole("status")).toContainText(/\d+ liç/);
  await page.getByRole("searchbox").fill("detox maestro");
  await page.getByRole("link", { name: /Detox ou Maestro/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Detox ou Maestro");
});

test("o guia só existe em português, e trocar o idioma leva ao início em inglês", async ({ page, request }) => {
  expect((await request.get("/en/guia/testes")).status()).toBe(404);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/pt-BR/guia/testes");
  await page.getByRole("button", { name: "EN, English" }).click();
  await expect(page).toHaveURL(/\/en$/);
});

test("o llms.txt aponta para todas as trilhas", async ({ request }) => {
  const text = await (await request.get("/llms.txt")).text();
  expect(text).toMatch(/^# Caio César Ponte/);
  for (const { slug } of TRAILS) expect(text).toContain(`/guia/${slug}/`);
});

// Em tela densa, naturalWidth vem dividido pela densidade. Com 1, a conta é direta.
test.use({ deviceScaleFactor: 1 });

for (const width of [1280, 390]) {
  test(`nenhuma imagem deformada ou borrada em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ["/pt-BR", "/pt-BR/sobre", "/pt-BR/projetos/ofix"]) {
      await page.goto(path);
      const height = await page.evaluate(() => document.body.scrollHeight);
      for (let y = 0; y < height; y += 500) {
        await page.evaluate((top) => window.scrollTo(0, top), y);
        await page.waitForTimeout(60);
      }
      const wrong = await page.evaluate(() => [...document.images].filter((image) => image.offsetWidth > 0 && image.complete && image.naturalWidth > 0).filter((image) => {
        const cover = getComputedStyle(image).objectFit === "cover";
        const deformed = !cover && Math.abs(image.offsetWidth / image.offsetHeight - image.naturalWidth / image.naturalHeight) > 0.05;
        return deformed || image.naturalWidth < image.offsetWidth * 0.95;
      }).map((image) => `${image.currentSrc} ${image.naturalWidth} em ${image.offsetWidth}`));
      expect(wrong, path).toEqual([]);
    }
  });
}
