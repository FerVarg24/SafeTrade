import { expect, test } from "@playwright/test";

const ID = "ST-20481";

test("profile_shows_the_verified_badge_and_masked_curp", async ({ page }) => {
  await page.goto("/perfil");
  await expect(page.getByText("Gael Arizmendi")).toBeVisible();
  await expect(page.getByText("Identidad Verificada", { exact: true })).toBeVisible();
  await expect(page.getByText("AIGG••••••••••••A4")).toBeVisible();
  await expect(page.getByText("AIGG060315HDFRLLA4")).toHaveCount(0);
  await expect(page.getByRole("radio", { name: /Comisión 7.4%/ })).toBeChecked();
});

test("switching_to_plus_changes_the_next_receipt_fee", async ({ page }) => {
  await page.goto("/perfil");
  await expect(page.getByText("$88.80 MXN")).toBeVisible();
  await page.getByRole("radio", { name: /SafeTrade Plus/ }).check();
  await expect(page.getByText("Tu plan actual")).toBeVisible();
  await expect(page.getByText("$0.00 · SafeTrade Plus")).toBeVisible();
  // El siguiente comprobante: el trato de la demo ya liberado.
  await page.evaluate((id) => {
    const estado = JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}");
    Object.assign(estado.tratos[id], { estado: "liberado", puntoId: "metro-calle-11", horario: "Hoy · 17:00 a 17:30" });
    estado.tratos[id].fechas.liberado = "2026-12-03T23:00:00.000Z";
    localStorage.setItem("safetrade:v1", JSON.stringify(estado));
  }, ID);
  await page.goto(`/t/${ID}/comprobante?como=vendedor`);
  await expect(page.getByText("$0.00 · SafeTrade Plus")).toBeVisible();
  await expect(page.getByText("$88.80")).toHaveCount(0);
});
