import type { Metadata } from 'next';
import { VenderFlujo } from '@/components/vender/VenderFlujo';

export const metadata: Metadata = { title: 'Crear trato seguro · SafeTrade CDMX' };

export default function VenderPage() {
  return <VenderFlujo />;
}
