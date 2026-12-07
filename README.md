# SafeTrade CDMX

SafeTrade hace seguras las compraventas entre desconocidos en la Ciudad de México: verifica la identidad de ambas partes, propone un punto de encuentro seguro y retiene el dinero en custodia hasta que el comprador confirma la entrega con un código QR.

Este repositorio es el prototipo del pitch de FEPI (ESCOM-IPN).

**En vivo:** <https://safetrade-cdmx.vercel.app> · para presentar, abre [`/presentador`](https://safetrade-cdmx.vercel.app/presentador), pulsa «Reiniciar demo» y abre una pestaña como Gael y otra como Daniela.

## Cómo correrlo

```bash
npm ci
npm run dev
```

Abre <http://localhost:3000>.

Para volver a publicar en Vercel después de un cambio: `npx vercel@latest --prod --yes` desde la carpeta del repo.

## Qué es simulado

Es un prototipo sin backend. Los pagos, la custodia del dinero, la verificación de identidad y la conexión con el C5 son simulaciones; la app lo indica con el distintivo «Modo demostración». Los datos (personas y lugares) son de ejemplo.
