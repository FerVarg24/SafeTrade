import type { Metadata } from 'next';
import { Perfil } from '@/components/perfil/Perfil';

export const metadata: Metadata = { title: 'Perfil · SafeTrade CDMX' };

export default function PerfilPage() {
  return <Perfil />;
}
