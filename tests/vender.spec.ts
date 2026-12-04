import { expect, test } from "@playwright/test";

// Next 16 en desarrollo bloquea sus recursos pedidos desde 127.0.0.1 y la página no se hidrata.
// Mientras ST-016 agrega allowedDevOrigins, esta prueba entra por localhost (igual que tests/verificar.spec.ts).
test.use({ baseURL: `http://localhost:${process.env.UAK_PORT ?? 3000}` });

const ENLACE = /\/t\/(ST-\d{5})\?como=comprador$/;

test("seller_creates_a_trade_and_copies_its_link", async ({ page, context, baseURL }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"], { origin: baseURL });
  await page.goto("/vender");

  await expect(page.getByLabel("Concepto")).toHaveValue("Sudadera estampada edición Metro CDMX");
  await expect(page.getByLabel("Precio")).toHaveValue("1200");
  await page.getByRole("button", { name: "Crear enlace seguro" }).click();

  const enlace = page.getByTestId("enlace-trato");
  await expect(enlace).toHaveText(ENLACE);
  const texto = (await enlace.textContent()) ?? "";
  const id = texto.match(ENLACE)?.[1];
  expect(id).toBeTruthy();
  await expect(page.getByText(id!, { exact: true }).first()).toBeVisible();

  await page.getByRole("button", { name: "Copiar enlace" }).click();
  await expect(page.getByRole("status")).toHaveText("Enlace copiado");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(texto);

  const whatsapp = page.getByRole("link", { name: /WhatsApp/ });
  await expect(whatsapp).toHaveAttribute("href", new RegExp(`^https://wa\\.me/\\?text=.*${id}`));
});

test("opening_the_link_as_buyer_goes_to_identity_check", async ({ page }) => {
  await page.goto("/vender");
  await page.getByRole("button", { name: "Crear enlace seguro" }).click();
  const texto = (await page.getByTestId("enlace-trato").textContent()) ?? "";
  const id = texto.match(ENLACE)?.[1];
  expect(id).toBeTruthy();

  // La compradora abre el enlace en otra pestaña del mismo navegador.
  const compradora = await page.context().newPage();
  await compradora.goto(texto);
  await expect(compradora).toHaveURL(new RegExp(`/verificar\\?t=${id}$`));
});

test("unknown_trade_id_shows_an_empty_state", async ({ page }) => {
  await page.goto("/t/ST-00000?como=comprador");
  await expect(page.getByRole("heading", { name: "No encontramos este trato" })).toBeVisible();
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/\/$/);
});
