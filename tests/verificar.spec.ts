import { expect, test, type Page } from "@playwright/test";

// Next 16 en desarrollo bloquea sus recursos pedidos desde 127.0.0.1 y la página no se hidrata.
// Mientras ST-016 agrega allowedDevOrigins, esta prueba entra por localhost.
test.use({ baseURL: `http://localhost:${process.env.UAK_PORT ?? 3000}` });

// PNG de 1×1 para la foto de la identificación.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64",
);

async function llenarDatos(page: Page, curp: string) {
  await page.getByLabel("Nombre Completo").fill("Daniela Ramírez Ortega");
  await page.getByLabel("CURP").fill(curp);
  await page.getByRole("button", { name: "Continuar" }).click();
}

async function completarPasos(page: Page) {
  await llenarDatos(page, "RAOD040822MDFMRNA9");
  await page.getByLabel("Identificación oficial vigente").setInputFiles({ name: "ine.png", mimeType: "image/png", buffer: PNG });
  await expect(page.getByRole("img", { name: "Vista previa de tu identificación" })).toBeVisible();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("button", { name: "Iniciar captura" }).click();
  await expect(page.getByText("Captura lista")).toBeVisible();
  await page.getByRole("button", { name: "Validar identidad" }).click();
}

test("a_malformed_curp_shows_a_spanish_error", async ({ page }) => {
  await page.goto("/verificar");
  await llenarDatos(page, "ABC123");
  await expect(page.getByText("La CURP tiene 18 caracteres")).toBeVisible();
  await expect(page.getByLabel("Identificación oficial vigente")).toHaveCount(0);
});

test("completing_the_steps_shows_the_verified_badge", async ({ page }) => {
  await page.goto("/verificar");
  await completarPasos(page);
  await expect(page.getByText("Identidad Verificada")).toBeVisible();
  await expect(page.getByText("RAOD••••••••••••A9")).toBeVisible();
  await expect(page.getByText("RAOD040822MDFMRNA9")).toHaveCount(0);
});

test("with_a_trade_id_it_continues_to_the_match", async ({ page }) => {
  await page.goto("/verificar?t=ST-20481");
  await completarPasos(page);
  await page.getByRole("link", { name: "Continuar al Match" }).click();
  await expect(page).toHaveURL(/\/t\/ST-20481\/match$/);
});
