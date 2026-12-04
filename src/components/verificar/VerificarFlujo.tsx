'use client';

import { Camera, IdentificationCard } from '@phosphor-icons/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Button, buttonClass, Field, Stepper, Surface, VerifiedBadge, cx } from '@/components/ui';
import { verificar } from '@/lib/trade/machine';
import { actualizarTrato, actualizarUsuario, useTrato } from '@/lib/trade/store';
import { enmascararCurp, errorCurp, normalizarCurp } from './curp';

const PASOS = [
  { id: 'datos', label: 'Tus datos' },
  { id: 'documento', label: 'Carga de documento' },
  { id: 'vida', label: 'Prueba de vida' },
  { id: 'listo', label: 'Listo' },
];

// Simulaciones (IDEA.md §9): cualquier dato con formato válido verifica.
const CAPTURA_MS = 1500;
const REVISION_MS = 1200;

export function VerificarFlujo() {
  const tratoId = useSearchParams().get('t') ?? undefined;
  const trato = useTrato(tratoId ?? '');
  const [paso, setPaso] = useState(0);
  const [nombre, setNombre] = useState('');
  const [curp, setCurp] = useState('');
  const [errores, setErrores] = useState<{ nombre?: string; curp?: string }>({});
  const [foto, setFoto] = useState<{ nombre: string; url: string } | null>(null);
  const [errorFoto, setErrorFoto] = useState<string>();
  const [vida, setVida] = useState<'espera' | 'capturando' | 'lista'>('espera');
  const [revisando, setRevisando] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);

  // Al cambiar de paso, el foco va al título para que el teclado y el lector de pantalla sigan el flujo.
  useEffect(() => {
    if (paso > 0) titulo.current?.focus();
  }, [paso]);

  useEffect(() => () => (foto ? URL.revokeObjectURL(foto.url) : undefined), [foto]);

  function enviarDatos(e: FormEvent) {
    e.preventDefault();
    const nuevos = { nombre: nombre.trim() ? undefined : 'Escribe tu nombre como aparece en tu INE.', curp: errorCurp(curp) };
    setErrores(nuevos);
    if (!nuevos.nombre && !nuevos.curp) setPaso(1);
  }

  function enviarDocumento(e: FormEvent) {
    e.preventDefault();
    if (!foto) return setErrorFoto('Sube una foto de tu INE o pasaporte para continuar.');
    setPaso(2);
  }

  function capturar() {
    setVida('capturando');
    setTimeout(() => setVida('lista'), CAPTURA_MS);
  }

  function validar() {
    setRevisando(true);
    setTimeout(() => {
      const usuarioId = trato?.compradorId ?? 'daniela';
      actualizarUsuario(usuarioId, { nombre: nombre.trim(), curp: normalizarCurp(curp), verificado: true });
      if (trato?.estado === 'borrador') actualizarTrato(trato.id, (t) => verificar(t));
      setRevisando(false);
      setPaso(3);
    }, REVISION_MS);
  }

  return (
    <div className="flex flex-col gap-8">
      <nav aria-label="Pasos de la verificación">
        <Stepper pasos={PASOS} actual={paso} orientation="horizontal" size="sm" />
      </nav>

      <h2 ref={titulo} tabIndex={-1} className="font-mono text-lead font-medium outline-none">
        {PASOS[paso].label}
      </h2>

      {paso === 0 && (
        <form className="flex flex-col gap-6" onSubmit={enviarDatos} noValidate>
          <Field
            id="nombre"
            label="Nombre Completo"
            autoComplete="name"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            error={errores.nombre}
          />
          <Field
            id="curp"
            label="CURP"
            mono
            maxLength={18}
            autoComplete="off"
            spellCheck={false}
            value={curp}
            onChange={(e) => setCurp(e.target.value.toUpperCase())}
            error={errores.curp}
            hint="18 caracteres. Después solo se muestra enmascarada."
          />
          <Button type="submit">Continuar</Button>
        </form>
      )}

      {paso === 1 && (
        <form className="flex flex-col gap-6" onSubmit={enviarDocumento} noValidate>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="documento"
              className="flex cursor-pointer items-center gap-3 rounded-md border border-line-strong p-4 hover:border-text-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
            >
              <IdentificationCard aria-hidden="true" className="size-6 shrink-0 text-text-2" />
              <span className="flex min-w-0 flex-col">
                <span className="font-semibold">Identificación oficial vigente</span>
                <span className="truncate text-sm text-text-2">
                  {foto ? foto.nombre : 'INE o pasaporte · foto clara, sin reflejos'}
                </span>
              </span>
              <input
                id="documento"
                type="file"
                accept="image/*"
                className="sr-only"
                aria-describedby={errorFoto ? 'documento-error' : undefined}
                onChange={(e) => {
                  const archivo = e.target.files?.[0];
                  if (!archivo) return;
                  setErrorFoto(undefined);
                  setFoto({ nombre: archivo.name, url: URL.createObjectURL(archivo) });
                }}
              />
            </label>
            {errorFoto ? (
              <span id="documento-error" className="text-sm text-bad">
                {errorFoto}
              </span>
            ) : null}
          </div>
          {foto ? (
            // eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:), no pasa por next/image
            <img
              src={foto.url}
              alt="Vista previa de tu identificación"
              className="aspect-video w-full rounded-md border border-line bg-surface object-contain"
            />
          ) : null}
          <Button type="submit">Continuar</Button>
        </form>
      )}

      {paso === 2 && (
        <div className="flex flex-col gap-6">
          <div
            className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-md border border-line bg-surface"
            aria-hidden="true"
          >
            <span
              className={cx(
                'size-2/3 rounded-full border-2 border-dashed',
                vida === 'lista' ? 'border-ok' : 'border-line-strong',
                vida === 'capturando' && 'animate-spin [animation-duration:6s]',
              )}
            />
            <Camera className="absolute size-10 text-text-2" />
          </div>
          <p role="status" className={cx('font-semibold', vida === 'lista' ? 'text-ok' : 'text-text-2')}>
            {vida === 'espera' && 'Mira al frente y parpadea una vez cuando empiece la captura.'}
            {vida === 'capturando' && 'Capturando… no muevas el teléfono.'}
            {vida === 'lista' && 'Captura lista'}
          </p>
          {vida === 'lista' ? (
            <Button onClick={validar} disabled={revisando}>
              {revisando ? 'Verificando…' : 'Validar identidad'}
            </Button>
          ) : (
            <Button onClick={capturar} disabled={vida === 'capturando'}>
              Iniciar captura
            </Button>
          )}
        </div>
      )}

      {paso === 3 && (
        <div className="flex flex-col gap-6">
          <Surface size="sm" className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex flex-col">
              <span className="font-semibold">{nombre.trim()}</span>
              <span className="tabular font-mono text-sm text-text-2">{enmascararCurp(curp)}</span>
            </span>
            <VerifiedBadge />
          </Surface>
          {tratoId ? (
            <Link href={`/t/${tratoId}/match`} className={buttonClass('primary')}>
              Continuar al Match
            </Link>
          ) : (
            <Link href="/" className={buttonClass('ghost')}>
              Volver al inicio
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
