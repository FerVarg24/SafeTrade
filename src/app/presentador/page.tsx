import type { Metadata } from 'next';
import { Presentador } from '@/components/presentador/Presentador';

export const metadata: Metadata = { title: 'Presentador · SafeTrade CDMX', robots: { index: false } };

export default function PresentadorPage() {
  return <Presentador />;
}
