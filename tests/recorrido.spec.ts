import { expect, test, type BrowserContext, type Page, type TestInfo } from "@playwright/test";

// Recorrido de la demo (IDEA.md §4, pasos 1-6) con Gael y Daniela en dos pestañas del mismo navegador.
// Contra la build de producción: `npm run build && npm start -- -p $UAK_PORT` antes de correrlo
// (playwright.config.ts reutiliza el servidor que ya escucha en ese puerto).

// PNG de 1×1 para la foto de la identificación.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=",
  "base64",
);

let n = 0;
async function captura(info: TestInfo, page: Page, paso: string) {
  n += 1;
  const nombre = `${info.title.split("_")[0]}-${info.project.name}-${String(n).padStart(2, "0")}-${paso}.png`;
  await page.screenshot({ path: `.uak-shots/ST-014/${nombre}` });
}

/** Pasos 1-5: Gael crea el trato, Daniela se verifica, Match, punto seguro y pago en custodia. */
async function hastaLaEntrega(context: BrowserContext, info: TestInfo) {
  n = 0;
  // 1 · Gael crea el trato y copia el enlace.
  const gael = await context.newPage();
  await gael.goto("/vender");
  await gael.getByRole("button", { name: "Crear enlace seguro" }).click();
  const enlace = (await gael.getByTestId("enlace-trato").textContent()) ?? "";
  const id = enlace.match(/\/t\/(ST-\d{5})\?/)?.[1] ?? "";
  expect(id).toMatch(/^ST-\d{5}$/);
  await captura(info, gael, "enlace");
  await gael.goto(`/t/${id}?como=vendedor`);
  await expect(gael.getByRole("heading", { name: "Esperando a tu comprador" })).toBeVisible();

  // 2 · Daniela abre el enlace en otra pestaña y valida su identidad.
  const daniela = await context.newPage();
  await daniela.goto(enlace);
  await expect(daniela).toHaveURL(new RegExp(`/verificar\\?t=${id}$`));
  await daniela.getByLabel("Nombre Completo").fill("Daniela Ramírez Ortega");
  await daniela.getByLabel("CURP").fill("RAOD040822MDFMRNA9");
  await daniela.getByRole("button", { name: "Continuar" }).click();
  await daniela
    .getByLabel("Identificación oficial vigente")
    .setInputFiles({ name: "ine.png", mimeType: "image/png", buffer: PNG });
  await daniela.getByRole("button", { name: "Continuar" }).click();
  await daniela.getByRole("button", { name: "Iniciar captura" }).click();
  await expect(daniela.getByText("Captura lista")).toBeVisible();
  await daniela.getByRole("button", { name: "Validar identidad" }).click();
  await expect(daniela.getByText("Identidad Verificada", { exact: true }).filter({ visible: true }).first()).toBeVisible();
  await captura(info, daniela, "identidad");
  await daniela.getByRole("link", { name: "Continuar al Match" }).click();

  // 3 · Los dos confirman en la Sala de Match; la pestaña de Gael llega sola.
  await expect(gael).toHaveURL(new RegExp(`/t/${id}/match$`));
  await expect(daniela).toHaveURL(new RegExp(`/t/${id}/match$`));
  await gael.getByRole("button", { name: "Confirmar Match" }).click();
  await captura(info, gael, "match-espera");
  await daniela.getByRole("button", { name: "Confirmar Match" }).click();

  // 4 · Eligen el punto seguro en el mapa: confirmar mueve las dos pestañas a la custodia.
  await expect(gael).toHaveURL(new RegExp(`/t/${id}/punto`));
  await expect(daniela).toHaveURL(new RegExp(`/t/${id}/punto`));
  await gael.getByRole("button", { name: "Iniciar ruta segura" }).click();
  await captura(info, gael, "punto");
  await gael.getByRole("button", { name: "Confirmar Punto de Encuentro" }).click();

  // 5 · Daniela paga: "Fondos asegurados" en las dos pantallas a la vez.
  await expect(gael).toHaveURL(new RegExp(`/t/${id}/custodia`));
  await expect(daniela).toHaveURL(new RegExp(`/t/${id}/custodia`));
  await daniela.getByRole("button", { name: "Pagar con pasarela regulada" }).click();
  const asegurados = "Fondos asegurados: retenidos en custodia por la pasarela";
  await expect(daniela.getByText(asegurados).filter({ visible: true }).first()).toBeVisible();
  await expect(gael.getByText(asegurados).filter({ visible: true }).first()).toBeVisible();
  await captura(info, daniela, "custodia");
  await gael.getByRole("link", { name: "Ir a la entrega" }).click();
  await daniela.getByRole("link", { name: "Ir a la entrega" }).click();
  await expect(gael.getByRole("img", { name: `Código QR del trato ${id}` })).toBeVisible();
  await captura(info, gael, "qr");
  return { gael, daniela, id };
}

test("full_demo_reaches_the_receipt_with_the_net_amount", async ({ context }, info) => {
  const { gael, daniela, id } = await hastaLaEntrega(context, info);

  // 6 · Daniela confirma la entrega: las dos pestañas llegan al comprobante con el neto de Gael.
  await daniela.getByRole("button", { name: "Escanear / Confirmar Entrega" }).click();
  await expect(daniela).toHaveURL(new RegExp(`/t/${id}/comprobante`));
  await expect(gael).toHaveURL(new RegExp(`/t/${id}/comprobante`));
  await expect(gael.getByText("Transferencia exitosa")).toBeVisible();
  await expect(gael.getByTestId("comprobante")).toContainText("$1,111.20");
  await expect(gael.getByTestId("comprobante")).toContainText("$88.80");
  await captura(info, gael, "comprobante");
});

test("rejection_path_reaches_the_refund", async ({ context }, info) => {
  const { gael, daniela } = await hastaLaEntrega(context, info);

  // Ruta alterna (RF8): Rechazo en Sitio por Discrepancia con devolución íntegra.
  await daniela.getByRole("button", { name: "Rechazo en Sitio por Discrepancia" }).click();
  await daniela.getByLabel("Artículo clonado").check();
  await daniela.getByRole("button", { name: "Confirmar rechazo" }).click();
  const devolucion = "Devolución íntegra de $1,200.00 MXN en proceso por la pasarela";
  await expect(daniela.getByText(devolucion)).toBeVisible();
  await expect(gael.getByText(devolucion)).toBeVisible();
  await captura(info, daniela, "devolucion");
});
