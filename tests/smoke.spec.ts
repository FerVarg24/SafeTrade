import { expect, test } from "@playwright/test";

test("la página de inicio responde 200", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
});

// Next 16 en desarrollo bloquea sus recursos pedidos desde un origen no permitido: la página se ve pero no se hidrata.
test("la página se hidrata al abrirse desde la baseURL de Playwright", async ({ page }) => {
  await page.goto("/verificar");
  await page.getByRole("button", { name: "Continuar" }).click();
  await expect(page.getByText("Escribe tu CURP.")).toBeVisible();
});
