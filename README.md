# SafeTrade CDMX

SafeTrade hace seguras las compraventas entre desconocidos en la Ciudad de México: verifica la identidad de ambas partes, propone un punto de encuentro seguro y retiene el dinero en custodia hasta que el comprador confirma la entrega con un código QR.

Este repositorio es el prototipo del pitch de FEPI (ESCOM-IPN).

## Cómo correrlo

```bash
npm ci
npm run dev
```

Abre <http://localhost:3000>.

## Qué es simulado

Es un prototipo sin backend. Los pagos, la custodia del dinero, la verificación de identidad y la conexión con el C5 son simulaciones; la app lo indica con el distintivo «Modo demostración». Los datos (personas y lugares) son de ejemplo.
