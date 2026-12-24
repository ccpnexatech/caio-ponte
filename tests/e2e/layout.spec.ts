import { expect, test } from "@playwright/test";

// Sem rolagem horizontal em nenhuma largura (o mapa de calor já quebrou isso em 1024 px).
const PAGES = ["/pt-BR", "/pt-BR/sobre", "/en/about", "/pt-BR/projetos/acessa-evento", "/pt-BR/projetos/apps", "/pt-BR/projetos/ofix", "/pt-BR/projetos/fidc", "/pt-BR/guia", "/pt-BR/guia/testes", "/pt-BR/guia/testes/detox-ou-maestro", "/pt-BR/guia/backend/concorrencia"];
for (const path of PAGES) for (const width of [1280, 1024, 768, 390, 320]) {
  test(`${path} sem rolagem horizontal em ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(path);
    const h = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < h; y += 700) await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
