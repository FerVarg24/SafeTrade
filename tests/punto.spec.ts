import { expect, test, type Page } from "@playwright/test";
import { confirmarMatch, verificar } from "../src/lib/trade/machine";
import { puntosSugeridos } from "../src/lib/trade/routing";
import { TRATO_DEMO, USUARIOS } from "../src/lib/trade/seed";

const ID = TRATO_DEMO.id;
const AHORA = "2026-12-03T18:00:00.000Z";
const [gael, daniela] = USUARIOS;

// El trato de demo con las dos identidades verificadas y el Match confirmado: listo para elegir el punto.
const enMatch = confirmarMatch(confirmarMatch(verificar(TRATO_DEMO, AHORA), "vendedor", AHORA), "comprador", AHORA);
const ESTADO = JSON.stringify({
  usuarios: { gael, daniela: { ...daniela, verificado: true } },
  tratos: { [ID]: enMatch },
});

async function sembrar(page: Page) {
  // Solo si la pestaña aún no tiene estado: las navegaciones posteriores conservan lo que escribió la app.
  await page.addInitScript((estado) => {
    if (!localStorage.getItem("safetrade:v1")) localStorage.setItem("safetrade:v1", estado);
  }, ESTADO);
}

async function estadoGuardado(page: Page) {
  return page.evaluate((id) => JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}").tratos?.[id], ID);
}

const km = (n: number) => `${n.toFixed(1)} km`;

test("suggested_points_are_listed_with_their_type_and_distance", async ({ page }) => {
  await sembrar(page);
  await page.goto(`/t/${ID}/punto?como=vendedor`);

  const esperados = puntosSugeridos(gael.ubicacion, daniela.ubicacion, 3).puntos;
  const filas = page.getByRole("list", { name: "Puntos sugeridos" }).getByRole("listitem");
  await expect(filas).toHaveCount(3);
  for (const [i, s] of esperados.entries()) {
    const fila = filas.nth(i);
    await expect(fila).toContainText(s.punto.nombre);
    await expect(fila).toContainText(s.punto.direccion);
    await expect(fila).toContainText(`Gael ${km(s.distanciaAKm)}`);
    await expect(fila).toContainText(`Daniela ${km(s.distanciaBKm)}`);
  }
  await expect(filas.first()).toContainText("Metro en superficie");

  await page.getByRole("button", { name: "Ver plazas y comisarías" }).click();
  await expect(filas).not.toHaveCount(0);
  for (const fila of await filas.all()) {
    await expect(fila).toContainText(/Plaza comercial|Módulo de policía/);
  }
});

test("confirming_a_point_moves_the_trade_to_custody", async ({ page, context }) => {
  await sembrar(page);
  await page.goto(`/t/${ID}/punto?como=vendedor`);
  const otra = await context.newPage();
  await otra.goto(`/t/${ID}/punto?como=comprador`);
  await expect(otra.getByRole("list", { name: "Puntos sugeridos" }).getByRole("listitem")).toHaveCount(3);

  const segundo = puntosSugeridos(gael.ubicacion, daniela.ubicacion, 3).puntos[1].punto;
  await page.getByRole("button", { name: new RegExp(segundo.nombre.replace(/[()]/g, "\\$&")) }).click();
  await page.getByLabel("Horario").selectOption({ index: 1 });
  const horario = await page.getByLabel("Horario").inputValue();
  await page.getByRole("button", { name: "Iniciar ruta segura" }).click();
  await page.getByRole("button", { name: "Confirmar Punto de Encuentro" }).click();

  await expect(page).toHaveURL(new RegExp(`/t/${ID}/custodia`));
  await expect(otra).toHaveURL(new RegExp(`/t/${ID}/custodia`));
  const trato = await estadoGuardado(page);
  expect(trato.estado).toBe("punto");
  expect(trato.puntoId).toBe(segundo.id);
  expect(trato.horario).toBe(horario);
});

test("the_list_works_without_map_tiles", async ({ page }) => {
  await page.route(/tile\.openstreetmap\.org/, (ruta) => ruta.abort());
  await sembrar(page);
  await page.goto(`/t/${ID}/punto?como=comprador`);

  await expect(page.getByRole("status").filter({ hasText: "No se pudo cargar el mapa" })).toBeVisible();
  await expect(page.getByRole("list", { name: "Puntos sugeridos" }).getByRole("listitem")).toHaveCount(3);
  await page.getByRole("button", { name: "Confirmar Punto de Encuentro" }).click();
  await expect(page).toHaveURL(new RegExp(`/t/${ID}/custodia`));
  expect((await estadoGuardado(page)).estado).toBe("punto");
});
