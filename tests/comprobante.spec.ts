import { expect, test, type Page } from "@playwright/test";
import { confirmarMatch, confirmarPunto, liberar, pagar, rechazar, verificar } from "../src/lib/trade/machine";
import { TRATO_DEMO, USUARIOS } from "../src/lib/trade/seed";
import type { Plan, Trato } from "../src/lib/trade/types";

const ID = TRATO_DEMO.id;
const AHORA = "2026-12-03T18:00:00.000Z";
const [gael, daniela] = USUARIOS;

const enCustodia = pagar(
  confirmarPunto(
    confirmarMatch(confirmarMatch(verificar(TRATO_DEMO, AHORA), "vendedor", AHORA), "comprador", AHORA),
    "metro-calle-11",
    "Hoy · 17:00 a 17:30",
    AHORA,
  ),
  AHORA,
);

async function sembrar(page: Page, trato: Trato, plan: Plan = "comision") {
  const estado = JSON.stringify({
    usuarios: { gael: { ...gael, plan }, daniela: { ...daniela, verificado: true } },
    tratos: { [ID]: trato },
  });
  await page.addInitScript((e) => {
    if (!localStorage.getItem("safetrade:v1")) localStorage.setItem("safetrade:v1", e);
  }, estado);
}

// El valor (dd) que sigue a la etiqueta (dt) del desglose.
const fila = (page: Page, concepto: string) =>
  page.locator(`xpath=//dt[normalize-space()="${concepto}"]/following-sibling::dd[1]`);

test("receipt_shows_price_fee_and_net", async ({ page }) => {
  await sembrar(page, liberar(enCustodia, AHORA));
  await page.goto(`/t/${ID}/comprobante?como=vendedor`);

  await expect(page.getByText("Transferencia exitosa")).toBeVisible();
  await expect(fila(page, "Precio de venta")).toHaveText("$1,200.00 MXN");
  await expect(fila(page, "Comisión SafeTrade CDMX (7.4%)")).toHaveText("− $88.80 MXN");
  await expect(fila(page, "Neto al vendedor")).toHaveText(/^\$1,111\.20\s*MXN$/);
  const recibo = page.getByTestId("comprobante");
  await expect(recibo).toContainText(ID);
  await expect(recibo).toContainText("Gael Arizmendi");
  await expect(recibo).toContainText("Daniela Ramírez Ortega");
  await expect(recibo).toContainText("Metro Calle 11 (Línea 12)");
  await expect(recibo).toContainText(/3 de diciembre de 2026/);

  // "Descargar comprobante" imprime solo el recibo: sin barra de navegación.
  await expect(page.getByRole("button", { name: "Descargar comprobante" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(recibo).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Principal" })).toBeHidden();
});

test("plus_plan_shows_zero_fee", async ({ page }) => {
  await sembrar(page, liberar(enCustodia, AHORA), "plus");
  await page.goto(`/t/${ID}/comprobante?como=vendedor`);

  await expect(page.getByText("$0.00 · SafeTrade Plus")).toBeVisible();
  await expect(fila(page, "Neto al vendedor")).toHaveText(/^\$1,200\.00\s*MXN$/);
});

test("refunded_trade_shows_the_refund_receipt", async ({ page }) => {
  await sembrar(page, rechazar(enCustodia, "Defectos no informados", AHORA));
  await page.goto(`/t/${ID}/comprobante?como=comprador`);

  await expect(page.getByRole("heading", { name: "Comprobante de devolución" })).toBeVisible();
  await expect(fila(page, "Devolución íntegra")).toHaveText(/^\$1,200\.00\s*MXN$/);
  await expect(page.getByTestId("comprobante")).toContainText("Defectos no informados");
  await expect(page.getByText("Transferencia exitosa")).toHaveCount(0);
  await expect(page.getByText("Neto al vendedor")).toHaveCount(0);
});
