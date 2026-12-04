import { Camera, CheckCircle, IdentificationCard } from '@phosphor-icons/react/ssr';
import type { Metadata } from 'next';
import {
  Button,
  Field,
  PageHeader,
  PageLayout,
  PASOS_TRATO,
  Surface,
  TradeLayout,
  VerifiedBadge,
} from '@/components/ui';
import { DANIELA, resumen } from '../muestra';

export const metadata: Metadata = { title: 'Identidad · Design lock · SafeTrade CDMX' };

export default function IdentidadLocked() {
  return (
    <TradeLayout resumen={resumen('borrador')} pasos={PASOS_TRATO('ST-20481')} actual={0}>
      <PageLayout
        recipe="flow"
        header={
          <PageHeader
            title="Valida tu Identidad"
            lead="Gael ya está verificado. Falta que confirmes quién eres para entrar al trato."
          />
        }
      >
        <form className="flex flex-col gap-6" aria-label="Verificación de identidad">
          <Field id="nombre" label="Nombre Completo" defaultValue={DANIELA.nombre} autoComplete="name" />
          <Field
            id="curp"
            label="CURP"
            defaultValue={DANIELA.curp}
            mono
            maxLength={18}
            hint="18 caracteres. Solo se muestra enmascarada."
          />
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-semibold">Identificación oficial vigente</legend>
            <label className="flex cursor-pointer items-center gap-3 rounded-md border border-line-strong p-4 hover:border-text-2">
              <IdentificationCard aria-hidden="true" className="size-6 shrink-0 text-text-2" />
              <span className="flex min-w-0 flex-col">
                <span className="truncate">ine-frente.jpg</span>
                <span className="text-sm text-text-2">INE o pasaporte · foto clara, sin reflejos</span>
              </span>
              <CheckCircle weight="fill" aria-label="Archivo cargado" className="ml-auto size-5 shrink-0 text-ok" />
              <input type="file" accept="image/*" className="sr-only" />
            </label>
          </fieldset>
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 text-sm font-semibold">Prueba de vida</legend>
            <div className="flex items-center gap-3 rounded-md border border-line-strong p-4">
              <Camera aria-hidden="true" className="size-6 shrink-0 text-text-2" />
              <span className="flex flex-col">
                <span>Captura lista</span>
                <span className="text-sm text-text-2">Mira al frente y parpadea una vez.</span>
              </span>
              <CheckCircle weight="fill" aria-label="Captura lista" className="ml-auto size-5 shrink-0 text-ok" />
            </div>
          </fieldset>
          <Button type="submit">Validar identidad</Button>
        </form>
        <Surface size="sm" className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex flex-col">
            <span className="font-semibold">{DANIELA.nombre}</span>
            <span className="tabular font-mono text-sm text-text-2">RAOD••••••••••••A9</span>
          </span>
          <VerifiedBadge />
        </Surface>
      </PageLayout>
    </TradeLayout>
  );
}
