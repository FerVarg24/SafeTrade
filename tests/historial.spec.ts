import { expect, test } from "@playwright/test";

const filas = (page: import("@playwright/test").Page) => page.getByRole("list", { name: "Tratos" }).getByRole("listitem");

test("history_lists_trades_newest_first_with_status", async ({ page }) => {
  await page.goto("/historial?como=vendedor");
  await expect(filas(page)).toHaveCount(6);
  // El trato de la demo (creado el 3 dic) va primero; luego los anteriores del más nuevo al más viejo.
  await expect(filas(page).nth(0)).toContainText("Sudadera estampada edición Metro CDMX");
  await expect(filas(page).nth(0)).toContainText("Enlace listo");
  await expect(filas(page).nth(1)).toContainText("Chamarra estampada edición CDMX");
  await expect(filas(page).nth(1)).toContainText("Pago liberado");
  await expect(filas(page).nth(3)).toContainText("Devuelto");
  await expect(filas(page).nth(5)).toContainText("Playera estampada Ajolote");
  await expect(filas(page).nth(1).getByRole("link")).toHaveAttribute("href", "/t/ST-19915/comprobante");
  await expect(filas(page).nth(0).getByRole("link")).toHaveAttribute("href", "/t/ST-20481");
});

test("history_survives_a_reload", async ({ page }) => {
  await page.goto("/historial?como=vendedor");
  await expect(filas(page)).toHaveCount(6);
  await page.evaluate(() => {
    const estado = JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}");
    estado.tratos["ST-20481"].estado = "custodia";
    estado.tratos["ST-20481"].fechas.custodia = "2026-12-03T19:00:00.000Z";
    localStorage.setItem("safetrade:v1", JSON.stringify(estado));
  });
  await page.reload();
  await expect(filas(page)).toHaveCount(6);
  await expect(filas(page).nth(0)).toContainText("Fondos asegurados");
});
