import { expect, test, type BrowserContext, type Page } from "@playwright/test";

const ID = "ST-20481";

// Las dos pestañas comparten localStorage: Daniela ya verificada y el trato listo para el Match.
async function abrirSala(context: BrowserContext): Promise<{ gael: Page; daniela: Page }> {
  const gael = await context.newPage();
  await gael.goto(`/t/${ID}/match?como=vendedor`);
  // El store siembra localStorage al hidratarse: esperar a que exista antes de editarlo.
  await gael.waitForFunction(() => localStorage.getItem("safetrade:v1") !== null);
  await gael.evaluate((id) => {
    const estado = JSON.parse(localStorage.getItem("safetrade:v1") ?? "{}");
    estado.usuarios.daniela.verificado = true;
    estado.tratos[id].estado = "verificado";
    localStorage.setItem("safetrade:v1", JSON.stringify(estado));
  }, ID);
  await gael.reload();
  const daniela = await context.newPage();
  await daniela.goto(`/t/${ID}/match?como=comprador`);
  return { gael, daniela };
}

test("match_waits_for_the_other_party", async ({ context }) => {
  const { gael, daniela } = await abrirSala(context);
  await gael.getByRole("button", { name: "Confirmar Match" }).click();
  await expect(gael.getByText("Esperando a Daniela…")).toBeVisible();
  await expect(daniela.getByText("Confirmó el Match")).toBeVisible();
  await expect(daniela.getByRole("button", { name: "Confirmar Match" })).toBeEnabled();
  await expect(gael).toHaveURL(new RegExp(`/t/${ID}/match`));
});

test("both_tabs_advance_when_both_confirm", async ({ context }) => {
  const { gael, daniela } = await abrirSala(context);
  await gael.getByRole("button", { name: "Confirmar Match" }).click();
  await daniela.getByRole("button", { name: "Confirmar Match" }).click();
  await expect(daniela).toHaveURL(new RegExp(`/t/${ID}/punto`));
  await expect(gael).toHaveURL(new RegExp(`/t/${ID}/punto`));
});
