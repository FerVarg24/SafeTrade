'use client';

import { Camera, CheckCircle, IdentificationCard } from '@phosphor-icons/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import {
  Button,
  buttonClass,
  cx,
  Field,
  PageHeader,
  PageLayout,
  PASOS_TRATO,
  Surface,
  TradeLayout,
  VerifiedBadge,
} from '@/components/ui';
import { verificar } from '@/lib/trade/machine';
import { actualizarTrato, actualizarUsuario, useTrato } from '@/lib/trade/store';
import { enmascararCurp, errorCurp, normalizarCurp } from './curp';

// Simulaciones (IDEA.md §9): cualquier dato con formato válido verifica.
const CAPTURA_MS = 1500;
const REVISION_MS = 1200;

type Paso = 'datos' | 'documento' | 'vida' | 'listo';

/** Copia la pantalla fija de identidad: una sola vista; cada fila se agrega y se palomea al completarse. */
export function VerificarPantalla() {
  const tratoId = useSearchParams().get('t') ?? undefined;
  const trato = useTrato(tratoId ?? '');
  const pantalla = (
    <PageLayout
      recipe="flow"
      header={
        <PageHeader
          title="Valida tu Identidad"
          lead={
            trato
              ? 'Gael ya está verificado. Falta que confirmes quién eres para entrar al trato.'
              : 'Toma un minuto: confirma quién eres para que la otra persona sepa que eres real.'
          }
        />
      }
    >
      <VerificarFlujo tratoId={tratoId} />
    </PageLayout>
  );
  if (!trato) return pantalla;
  return (
    <TradeLayout
      resumen={{ id: trato.id, concepto: trato.concepto, monto: trato.monto, estado: trato.estado }}
      pasos={PASOS_TRATO(trato.id)}
      actual={0}
    >
      {pantalla}
    </TradeLayout>
  );
}

function Fila({
  icono,
  titulo,
  detalle,
  lista,
  children,
}: {
  icono: ReactNode;
  titulo: string;
  detalle: ReactNode;
  lista: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-md border border-line-strong p-4">
      {icono}
      <span className="flex min-w-0 flex-col">
        <span className="truncate">{titulo}</span>
        <span className="text-sm text-text-2">{detalle}</span>
      </span>
      {lista ? <CheckCircle weight="fill" aria-label="Listo" className="ml-auto size-5 shrink-0 text-ok" /> : null}
      {children}
    </div>
  );
}

function VerificarFlujo({ tratoId }: { tratoId?: string }) {
  const trato = useTrato(tratoId ?? '');
  const [paso, setPaso] = useState<Paso>('datos');
  const [nombre, setNombre] = useState('');
  const [curp, setCurp] = useState('');
  const [errores, setErrores] = useState<{ nombre?: string; curp?: string }>({});
  const [foto, setFoto] = useState<{ nombre: string; url: string } | null>(null);
  const [errorFoto, setErrorFoto] = useState<string>();
  const [vida, setVida] = useState<'espera' | 'capturando' | 'lista'>('espera');
  const [revisando, setRevisando] = useState(false);
  // Una fila a la vez recibe el foco: div o fieldset, por eso el ref se fija con una función.
  const siguiente = useRef<HTMLElement | null>(null);
  const fijar = (el: HTMLElement | null) => {
    siguiente.current = el;
  };
  const orden: Paso[] = ['datos', 'documento', 'vida', 'listo'];
  const llego = (p: Paso) => orden.indexOf(paso) >= orden.indexOf(p);

  // Al aparecer la fila siguiente, el foco va a ella para que el teclado siga el flujo.
  useEffect(() => {
    if (paso !== 'datos') siguiente.current?.focus();
  }, [paso]);

  useEffect(() => () => (foto ? URL.revokeObjectURL(foto.url) : undefined), [foto]);

  function enviarDatos(e: FormEvent) {
    e.preventDefault();
    const nuevos = { nombre: nombre.trim() ? undefined : 'Escribe tu nombre como aparece en tu INE.', curp: errorCurp(curp) };
    setErrores(nuevos);
    if (!nuevos.nombre && !nuevos.curp) setPaso('documento');
  }

  function enviarDocumento() {
    if (!foto) return setErrorFoto('Sube una foto de tu INE o pasaporte para continuar.');
    setPaso('vida');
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
      setPaso('listo');
    }, REVISION_MS);
  }

  if (paso === 'listo') {
    return (
      <div ref={fijar} tabIndex={-1} className="flex flex-col gap-6 outline-none">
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
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <form className="flex flex-col gap-6" onSubmit={enviarDatos} noValidate aria-label="Verificación de identidad">
        <Field
          id="nombre"
          label="Nombre Completo"
          autoComplete="name"
          value={nombre}
          readOnly={paso !== 'datos'}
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
          readOnly={paso !== 'datos'}
          onChange={(e) => setCurp(e.target.value.toUpperCase())}
          error={errores.curp}
          hint="18 caracteres. Después solo se muestra enmascarada."
        />
        {paso === 'datos' ? <Button type="submit">Continuar</Button> : null}
      </form>

      {llego('documento') ? (
        <fieldset ref={paso === 'documento' ? fijar : undefined} tabIndex={-1} className="flex flex-col gap-2 outline-none">
          <legend className="mb-1 text-sm font-semibold">Identificación oficial vigente</legend>
          <label
            htmlFor="documento"
            className={cx(
              'flex items-center gap-3 rounded-md border border-line-strong p-4',
              paso === 'documento' &&
                'cursor-pointer hover:border-text-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
            )}
          >
            <IdentificationCard aria-hidden="true" className="size-6 shrink-0 text-text-2" />
            <span className="flex min-w-0 flex-col">
              <span className="truncate">{foto ? foto.nombre : 'Elige una foto'}</span>
              <span className="text-sm text-text-2">INE o pasaporte · foto clara, sin reflejos</span>
            </span>
            {foto ? <CheckCircle weight="fill" aria-label="Archivo cargado" className="ml-auto size-5 shrink-0 text-ok" /> : null}
            <input
              id="documento"
              type="file"
              accept="image/*"
              className="sr-only"
              disabled={paso !== 'documento'}
              aria-label="Identificación oficial vigente"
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
          {foto && paso === 'documento' ? (
            // eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:), no pasa por next/image
            <img
              src={foto.url}
              alt="Vista previa de tu identificación"
              className="aspect-video w-full rounded-md border border-line bg-surface object-contain"
            />
          ) : null}
          {paso === 'documento' ? (
            <Button className="mt-4" onClick={enviarDocumento}>
              Continuar
            </Button>
          ) : null}
        </fieldset>
      ) : null}

      {llego('vida') ? (
        <fieldset ref={paso === 'vida' ? fijar : undefined} tabIndex={-1} className="flex flex-col gap-2 outline-none">
          <legend className="mb-1 text-sm font-semibold">Prueba de vida</legend>
          {vida === 'capturando' ? (
            <div
              aria-hidden="true"
              className="flex aspect-video w-full items-center justify-center rounded-md border border-line bg-surface"
            >
              <span className="flex size-24 animate-spin items-center justify-center rounded-full border-2 border-dashed border-line-strong [animation-duration:6s]" />
              <Camera className="absolute size-8 text-text-2" />
            </div>
          ) : null}
          <Fila
            icono={<Camera aria-hidden="true" className="size-6 shrink-0 text-text-2" />}
            titulo={vida === 'lista' ? 'Captura lista' : vida === 'capturando' ? 'Capturando…' : 'Sin capturar'}
            detalle="Mira al frente y parpadea una vez."
            lista={vida === 'lista'}
          />
          <span role="status" className="sr-only">
            {vida === 'capturando' ? 'Capturando, no muevas el teléfono.' : vida === 'lista' ? 'Prueba de vida completada.' : ''}
          </span>
          <div className="mt-4">
            {vida === 'lista' ? (
              <Button className="w-full" onClick={validar} disabled={revisando}>
                {revisando ? 'Verificando…' : 'Validar identidad'}
              </Button>
            ) : (
              <Button className="w-full" onClick={capturar} disabled={vida === 'capturando'}>
                Iniciar captura
              </Button>
            )}
          </div>
        </fieldset>
      ) : null}
    </div>
  );
}
