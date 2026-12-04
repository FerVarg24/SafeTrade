'use client';

import { type FormEvent, useState } from 'react';
import { Button, Field, PageHeader, PageLayout, VerifiedBadge } from '@/components/ui';
import { nuevoId } from '@/lib/trade/fees';
import { crearTrato } from '@/lib/trade/machine';
import { TRATO_DEMO } from '@/lib/trade/seed';
import { guardarTrato, useUsuario } from '@/lib/trade/store';
import type { Trato } from '@/lib/trade/types';
import { EnlaceListo } from './EnlaceListo';

type Errores = { concepto?: string; monto?: string };

function validar(concepto: string, monto: string): Errores {
  const errores: Errores = {};
  if (concepto.trim().length < 3) errores.concepto = 'Escribe qué vendes, por ejemplo "Sudadera talla M".';
  const valor = Number(monto.replace(/[$,\s]/g, ''));
  if (!Number.isFinite(valor) || valor <= 0) errores.monto = 'Escribe el precio en pesos, por ejemplo 1200.';
  else if (valor > 50000) errores.monto = 'Para la demo, el precio va hasta $50,000.00 MXN.';
  return errores;
}

/** RF1: Gael (ya verificado) arma el trato y recibe el enlace para la compradora. */
export function VenderFlujo() {
  const vendedor = useUsuario(TRATO_DEMO.vendedorId);
  const [concepto, setConcepto] = useState(TRATO_DEMO.concepto);
  const [monto, setMonto] = useState(String(TRATO_DEMO.monto));
  const [errores, setErrores] = useState<Errores>({});
  const [trato, setTrato] = useState<Trato | null>(null);

  function crear(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const encontrados = validar(concepto, monto);
    setErrores(encontrados);
    if (encontrados.concepto || encontrados.monto) return;
    const nuevo = crearTrato({
      id: nuevoId(),
      vendedorId: TRATO_DEMO.vendedorId,
      compradorId: TRATO_DEMO.compradorId,
      concepto: concepto.trim(),
      monto: Math.round(Number(monto.replace(/[$,\s]/g, '')) * 100) / 100,
    });
    guardarTrato(nuevo);
    setTrato(nuevo);
  }

  if (trato && vendedor) {
    return <EnlaceListo trato={trato} vendedor={vendedor} onOtro={() => setTrato(null)} />;
  }

  return (
    <PageLayout
      recipe="flow"
      header={
        <PageHeader
          title="Crea tu trato seguro"
          lead="Escribe qué vendes y en cuánto. Te damos un enlace para pegar en el chat con tu comprador."
          meta={
            vendedor ? (
              <>
                <span className="text-sm text-text-2">{vendedor.nombre}</span>
                {vendedor.verificado ? <VerifiedBadge size="sm" /> : null}
              </>
            ) : null
          }
        />
      }
    >
      <form className="flex flex-col gap-6" aria-label="Datos del trato" noValidate onSubmit={crear}>
        <Field
          id="concepto"
          label="Concepto"
          value={concepto}
          onChange={(e) => setConcepto(e.target.value)}
          error={errores.concepto}
          maxLength={80}
          autoComplete="off"
        />
        <Field
          id="monto"
          label="Precio"
          value={monto}
          onChange={(e) => setMonto(e.target.value)}
          error={errores.monto}
          hint="En pesos MXN. Tu comprador paga esto; el dinero queda retenido hasta la entrega."
          inputMode="decimal"
          mono
          autoComplete="off"
        />
        <Button type="submit">Crear enlace seguro</Button>
      </form>
    </PageLayout>
  );
}
