import { expect, test, type Page } from "@playwright/test";

const ID = "ST-20481";
const leer = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}"));

test("reset_restores_the_demo_trade", async ({ page }) => {
  await page.goto("/presentador");
  await page.getByRole("button", { name: "Ir a Pago en custodia" }).click();
  await expect(page).toHaveURL(new RegExp(`/t/${ID}/custodia`));
  expect((await leer(page)).tratos[ID].estado).toBe("punto");
  await page.goto("/presentador");
  await page.getByRole("button", { name: "Reiniciar demo" }).click();
  await expect(page.getByText("Demo reiniciada")).toBeVisible();
  const estado = await leer(page);
  expect(estado.tratos[ID].estado).toBe("borrador");
  expect(estado.usuarios.daniela.verificado).toBe(false);
});

test("shortcuts_open_each_step", async ({ page, context }) => {
  const pasos: [string, RegExp][] = [
    ["Sala de Match", new RegExp(`/t/${ID}/match\\?como=comprador$`)],
    ["Punto seguro en el mapa", new RegExp(`/t/${ID}/punto\\?como=comprador$`)],
    ["Entrega con QR", new RegExp(`/t/${ID}/entrega\\?como=comprador$`)],
    ["Comprobante de venta", new RegExp(`/t/${ID}/comprobante\\?como=vendedor$`)],
    ["Historial", /\/historial\?como=vendedor$/],
    ["Perfil y SafeTrade Plus", /\/perfil$/],
  ];
  for (const [paso, url] of pasos) {
    await page.goto("/presentador");
    await page.getByRole("button", { name: `Ir a ${paso}` }).click();
    // La URL debe quedarse en el paso: si el estado preparado no le sirviera, la página redirigiría.
    await expect(page).toHaveURL(url);
    await page.waitForTimeout(500);
    await expect(page).toHaveURL(url);
  }
  await page.goto("/presentador");
  const [daniela] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("button", { name: "Abrir como Daniela" }).click(),
  ]);
  await expect(daniela).toHaveURL(new RegExp(`/t/${ID}\\?como=comprador`));
});
