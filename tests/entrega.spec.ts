import { expect, test, type Page } from "@playwright/test";
import { confirmarMatch, confirmarPunto, pagar, verificar } from "../src/lib/trade/machine";
import { TRATO_DEMO, USUARIOS } from "../src/lib/trade/seed";

const ID = TRATO_DEMO.id;
const AHORA = "2026-12-03T18:00:00.000Z";
const [gael, daniela] = USUARIOS;

// El trato de demo con el pago ya retenido: listo para la entrega en el punto.
const enCustodia = pagar(
  confirmarPunto(
    confirmarMatch(confirmarMatch(verificar(TRATO_DEMO, AHORA), "vendedor", AHORA), "comprador", AHORA),
    "metro-calle-11",
    "Hoy · 17:00 a 17:30",
    AHORA,
  ),
  AHORA,
);
const ESTADO = JSON.stringify({
  usuarios: { gael, daniela: { ...daniela, verificado: true } },
  tratos: { [ID]: enCustodia },
});

async function sembrar(page: Page) {
  // Solo si la pestaña aún no tiene estado: las navegaciones posteriores conservan lo que escribió la app.
  await page.addInitScript((estado) => {
    if (!localStorage.getItem("safetrade:v1")) localStorage.setItem("safetrade:v1", estado);
  }, ESTADO);
}

async function tratoGuardado(page: Page) {
  return page.evaluate((id) => JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}").tratos?.[id], ID);
}

test("qr_token_changes_every_30_seconds", async ({ page }) => {
  // El reloj falso corre en tiempo real tras install: lo congelamos a las 18:00:05 ya con la página cargada.
  await page.clock.install({ time: new Date("2026-12-03T18:00:00.000Z") });
  await sembrar(page);
  await page.goto(`/t/${ID}/entrega?como=vendedor`);
  await page.clock.pauseAt(new Date("2026-12-03T18:00:05.000Z"));

  await expect(page.getByRole("img", { name: `Código QR del trato ${ID}` })).toBeVisible();
  await expect(page.getByText("Escanea el código QR de la otra persona para liberar los fondos")).toBeVisible();
  await expect(page.getByText("Sin señal: confirma con el PIN de 6 dígitos")).toBeVisible();
  const token = page.getByTestId("token-qr");
  const primero = (await token.textContent()) ?? "";
  expect(primero).toMatch(/^[0-9A-Z]{6}$/);
  await expect(page.getByTestId("cuenta-qr")).toHaveText("0:25");

  await page.clock.fastForward(10_000);
  await expect(page.getByTestId("cuenta-qr")).toHaveText("0:15");
  await expect(token).toHaveText(primero);

  await page.clock.fastForward(15_000);
  await expect(page.getByTestId("cuenta-qr")).toHaveText("0:30");
  await expect(token).not.toHaveText(primero);
});

test("confirming_delivery_releases_the_payment", async ({ page, context }) => {
  await sembrar(page);
  await page.goto(`/t/${ID}/entrega?como=vendedor`);
  const compradora = await context.newPage();
  await compradora.goto(`/t/${ID}/entrega?como=comprador`);

  await compradora.getByRole("button", { name: "Escanear / Confirmar Entrega" }).click();
  await expect(compradora.getByRole("status").filter({ hasText: "Escaneando" })).toBeVisible();

  await expect(compradora).toHaveURL(new RegExp(`/t/${ID}/comprobante`));
  await expect(page).toHaveURL(new RegExp(`/t/${ID}/comprobante`));
  expect((await tratoGuardado(page)).estado).toBe("liberado");
});

test("on_site_rejection_refunds_the_buyer", async ({ page, context }) => {
  await sembrar(page);
  await page.goto(`/t/${ID}/entrega?como=vendedor`);
  const compradora = await context.newPage();
  await compradora.goto(`/t/${ID}/entrega?como=comprador`);

  await compradora.getByRole("button", { name: "Rechazo en Sitio por Discrepancia" }).click();
  await compradora.getByLabel("Defectos no informados").check();
  await compradora.getByRole("button", { name: "Confirmar rechazo" }).click();

  const devolucion = "Devolución íntegra de $1,200.00 MXN en proceso por la pasarela";
  await expect(compradora.getByText(devolucion)).toBeVisible();
  await expect(page.getByText(devolucion)).toBeVisible();
  const trato = await tratoGuardado(page);
  expect(trato.estado).toBe("devuelto");
  expect(trato.motivoRechazo).toBe("Defectos no informados");
});
