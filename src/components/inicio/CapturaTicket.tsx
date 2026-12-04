import Image from 'next/image';

// Recorte de la captura real de /design-lock/ticket (1280×720): título, monto en custodia y QR, sin el botón
// turquesa de la pantalla (un solo turquesa por pantalla: el del inicio).
const RECORTE = { x: 392, y: 120, ancho: 856, alto: 470 };

/** Hero del inicio: la captura real del pago en custodia. */
export function CapturaTicket() {
  return (
    <figure className="flex flex-col gap-3">
      <div
        className="relative w-full overflow-hidden rounded-md border border-line"
        style={{ aspectRatio: `${RECORTE.ancho} / ${RECORTE.alto}` }}
      >
        <Image
          src="/design-lock/screens/ticket-1280.png"
          alt="Pantalla Pago Retenido en Custodia: $1,200.00 MXN con Fondos asegurados, el punto Metro Calle 11 y el QR de entrega."
          width={1280}
          height={720}
          priority
          className="absolute max-w-none"
          style={{
            width: `${(1280 / RECORTE.ancho) * 100}%`,
            left: `${(-RECORTE.x / RECORTE.ancho) * 100}%`,
            top: `${(-RECORTE.y / RECORTE.alto) * 100}%`,
          }}
        />
      </div>
      <figcaption className="text-sm text-text-2">
        Así ve Daniela su pago en la demo: retenido en custodia hasta que confirma la entrega.
      </figcaption>
    </figure>
  );
}
