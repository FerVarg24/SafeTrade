import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const ID = "ST-20481";
const FONDOS = "Fondos asegurados: retenidos en custodia por la pasarela";

// Las dos pestañas comparten localStorage: el trato ya tiene punto seguro confirmado.
async function abrirCustodia(context: BrowserContext): Promise<{ gael: Page; daniela: Page }> {
  const gael = await context.newPage();
  // Sembrar el estado desde la Sala de Match, que no redirige con el trato en borrador
  // (abrir la custodia en borrador manda a la entrada del enlace).
  await gael.goto(`/t/${ID}/match?como=vendedor`);
  await gael.waitForFunction(() => localStorage.getItem("safetrade:v1") !== null);
  await gael.evaluate((id) => {
    const estado = JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}");
    estado.usuarios.daniela.verificado = true;
    Object.assign(estado.tratos[id], { estado: "punto", puntoId: "metro-calle-11", horario: "Hoy · 17:00 a 17:30" });
    localStorage.setItem("safetrade:v1", JSON.stringify(estado));
  }, ID);
  await gael.goto(`/t/${ID}/custodia?como=vendedor`);
  const daniela = await context.newPage();
  await daniela.goto(`/t/${ID}/custodia?como=comprador`);
  return { gael, daniela };
}

test("buyer_pays_and_both_see_funds_secured", async ({ context }) => {
  const { gael, daniela } = await abrirCustodia(context);
  await expect(daniela.getByText("sin cargos adicionales")).toBeVisible();
  await daniela.getByRole("button", { name: "Pagar con pasarela regulada" }).click();
  for (const page of [daniela, gael]) {
    await expect(page.getByText(FONDOS)).toBeVisible();
    await expect(page.getByText("Estatus: Retenido en Custodia")).toBeVisible();
    await expect(page.getByRole("link", { name: "Ir a la entrega" })).toHaveAttribute("href", `/t/${ID}/entrega`);
  }
});

test("seller_waits_until_the_payment_settles", async ({ context }) => {
  const { gael, daniela } = await abrirCustodia(context);
  await expect(gael.getByText("Esperando el pago del comprador")).toBeVisible();
  await expect(gael.getByText(FONDOS)).toHaveCount(0);
  await expect(gael.getByRole("button", { name: "Pagar con pasarela regulada" })).toHaveCount(0);
  await daniela.getByRole("button", { name: "Pagar con pasarela regulada" }).click();
  await expect(gael.getByText(FONDOS)).toBeVisible();
});
