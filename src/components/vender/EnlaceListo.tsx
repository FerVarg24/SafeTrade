'use client';

import { Copy, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';
import { useEffect, useRef, useState } from 'react';
import { Button, Chip, MoneyAmount, PageHeader, PageLayout, Surface, buttonClass } from '@/components/ui';
import { calcularComprobante, formatoMXN } from '@/lib/trade/fees';
import type { Trato, Usuario } from '@/lib/trade/types';

type Copia = 'nada' | 'ok' | 'error';

async function copiar(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return false;
  }
}

export function EnlaceListo({ trato, vendedor, onOtro }: { trato: Trato; vendedor: Usuario; onOtro: () => void }) {
  const [enlace, setEnlace] = useState('');
  const [copia, setCopia] = useState<Copia>('nada');
  const campo = useRef<HTMLElement>(null);
  const { comision, neto } = calcularComprobante(trato, vendedor.plan);

  useEffect(() => {
    setEnlace(`${window.location.origin}/t/${trato.id}?como=comprador`);
  }, [trato.id]);

  async function alCopiar() {
    const ok = await copiar(enlace);
    setCopia(ok ? 'ok' : 'error');
    if (!ok && campo.current) {
      // Sin portapapeles: dejamos el enlace seleccionado para copiarlo a mano.
      const rango = document.createRange();
      rango.selectNodeContents(campo.current);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(rango);
    }
  }

  async function alInstagram() {
    await alCopiar();
    window.open('https://www.instagram.com/direct/inbox/', '_blank', 'noopener');
  }

  const mensaje = `Te comparto el trato seguro de "${trato.concepto}" por ${formatoMXN(trato.monto)}: ${enlace}`;

  return (
    <PageLayout
      recipe="flow"
      header={
        <PageHeader
          title="Tu enlace está listo"
          lead="Pégalo en el chat. Tu comprador valida su identidad y los dos confirman el trato."
          meta={<Chip size="sm">{trato.id}</Chip>}
        />
      }
    >
      <section aria-label="Enlace del trato" className="flex flex-col gap-3">
        <code
          ref={campo}
          data-testid="enlace-trato"
          className="tabular block break-all rounded-sm border border-line-strong bg-bg px-3 py-3 font-mono text-sm"
        >
          {enlace}
        </code>
        <Button onClick={alCopiar} disabled={!enlace}>
          <Copy aria-hidden="true" className="size-5" />
          Copiar enlace
        </Button>
        <p role="status" aria-live="polite" className={copia === 'error' ? 'text-sm text-warn' : 'text-sm text-ok'}>
          {copia === 'ok' ? 'Enlace copiado' : copia === 'error' ? 'No pudimos copiarlo. Ya está seleccionado: cópialo a mano.' : ''}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass('secondary', 'sm')}
          >
            <WhatsappLogo aria-hidden="true" className="size-5" />
            WhatsApp
          </a>
          <Button variant="ghost" size="sm" onClick={alInstagram} disabled={!enlace}>
            <InstagramLogo aria-hidden="true" className="size-5" />
            Instagram
          </Button>
        </div>
        <p className="text-sm text-text-2">Instagram no recibe enlaces directos: lo copiamos y abrimos tus mensajes.</p>
      </section>

      <Surface size="sm" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-text-2">Resumen del trato</span>
          <span className="font-semibold">{trato.concepto}</span>
          <MoneyAmount value={trato.monto} size="md" />
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-1 border-t border-line pt-4 text-sm">
          <dt className="text-text-2">Comisión {vendedor.plan === 'plus' ? '(SafeTrade Plus)' : '7.4%'}</dt>
          <dd className="tabular text-right font-mono">− {formatoMXN(comision)}</dd>
          <dt className="font-semibold">Recibes al entregar</dt>
          <dd className="tabular text-right font-mono font-medium">{formatoMXN(neto)}</dd>
        </dl>
      </Surface>

      <Button variant="ghost" size="sm" onClick={onOtro} className="self-start">
        Crear otro trato
      </Button>
    </PageLayout>
  );
}
