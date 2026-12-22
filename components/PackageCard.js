import Link from 'next/link';
import { Users } from 'lucide-react';
import { taka } from '@/lib/format';

export default function PackageCard({ item }) {
  return (
    <article className="card-box group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-base-200">
        <img src={item.images[0]} alt={item.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="eyebrow">{item.categoryName}</p>
        <h3 className="line-clamp-1 text-xl">{item.name}</h3>
        <p className="line-clamp-2 min-h-10 text-sm opacity-70">{item.description}</p>
        <div className="mt-auto flex items-end justify-between border-t border-dashed border-base-300 pt-3">
          <p><span className="font-display text-2xl text-primary">{taka(item.pricePerPerson)}</span><span className="text-xs"> / person</span></p>
          <p className="flex items-center gap-1 text-xs"><Users size={14} /> Min {item.minGuests}</p>
        </div>
        <Link href={`/packages/${item._id}`} className="btn btn-primary mt-2">View Details</Link>
      </div>
    </article>
  );
}
