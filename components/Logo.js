import Link from 'next/link';
import { ChefHat } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <ChefHat size={34} strokeWidth={1.6} className="text-secondary" aria-hidden="true" />
      <span className="font-display text-2xl font-bold">Cater<span className="text-secondary">Pro</span></span>
    </Link>
  );
}
