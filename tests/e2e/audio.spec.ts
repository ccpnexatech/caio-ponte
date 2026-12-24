import { expect, test, type Page } from "@playwright/test";
import { BACKSTAGE } from "../../src/content/profile";

// O <audio> que o Remotion cria para o vídeo da página.
const audible = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll("audio")]
      .filter((a) => a.currentSrc.includes("/audio/") && !a.muted && !a.paused)
      .map((a) => a.currentSrc.split("/").pop()),
  );

test.describe("som dos vídeos", () => {
  test.skip(({ browserName }) => browserName !== "chromium");

  for (const [path, file] of [["/pt-BR/sobre", "documentario.mp3"], ...BACKSTAGE.map(({ slug }) => [`/pt-BR/projetos/${slug}`, `bastidores-${slug}.mp3`])]) {
    test(`${path} toca a própria trilha, pausa fora da tela e volta`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole("region", { name: /^Vídeo/ }).scrollIntoViewIfNeeded();
      const button = page.getByRole("button", { name: "Ouvir com som" });
      await button.scrollIntoViewIfNeeded();
      expect(await audible(page)).toEqual([]);
      await button.click();
      await expect.poll(() => audible(page)).toEqual([file]);

      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await expect.poll(() => audible(page)).toEqual([]);

      await page.getByRole("region", { name: /^Vídeo/ }).evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
      await expect.poll(() => audible(page)).toEqual([file]);
    });
  }
});
