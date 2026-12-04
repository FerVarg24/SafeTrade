'use client';

import { QRCodeSVG } from 'qrcode.react';
import { useEffect, useState } from 'react';
import { Surface } from '@/components/ui';
import { pinEntrega, segundosRestantes, tokenEntrega } from './token';

/** QR en papel (objeto que se entrega) con su cuenta regresiva de 30 s. Copia el ticket de /design-lock/ticket. */
export function QrEntrega({ tratoId }: { tratoId: string }) {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const reloj = setInterval(() => setAhora(Date.now()), 1000);
    return () => clearInterval(reloj);
  }, []);
  const token = tokenEntrega(tratoId, ahora);
  const pin = pinEntrega(tratoId, ahora);
  const quedan = segundosRestantes(ahora);
  return (
    <Surface tone="paper" className="flex flex-col items-center gap-4 text-center">
      <span className="font-mono text-sm">Transacción Segura C2C</span>
      <QRCodeSVG
        value={`safetrade:${tratoId}:${token}`}
        size={192}
        bgColor="transparent"
        fgColor="currentColor"
        level="M"
        role="img"
        aria-label={`Código QR del trato ${tratoId}`}
        className="size-qr"
      />
      <span className="tabular font-mono text-sm">
        Se renueva en <span data-testid="cuenta-qr">0:{String(quedan).padStart(2, '0')}</span>
        {' · '}
        <span data-testid="token-qr">{token}</span>
      </span>
      <p className="text-sm">Escanea el código QR de la otra persona para liberar los fondos.</p>
      <p className="text-xs">
        Sin señal: confirma con el PIN de 6 dígitos <span className="tabular font-mono">{pin}</span>
      </p>
    </Surface>
  );
}
