'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useApi } from '@/lib/api';
import PackageCard from './PackageCard';
import { Empty, ErrorBox, Field, SkeletonGrid } from './ui';

const BLANK = { search: '', category: '', minPrice: '', maxPrice: '', sort: 'newest' };

export default function PackageBrowser() {
  const params = useSearchParams();
  const [filters, setFilters] = useState({ ...BLANK, category: params.get('category') || '' });
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState(null);
  const categories = useApi('/categories');

  // debounce typing before hitting the API
  useEffect(() => {
    const t = setTimeout(() => {
      setQuery(new URLSearchParams(Object.entries({ ...filters, page }).filter(([, v]) => v !== '')).toString());
    }, 300);
    return () => clearTimeout(t);
  }, [filters, page]);

  const list = useApi(query === null ? null : `/packages?${query}`);
  const set = (key) => (e) => { setFilters({ ...filters, [key]: e.target.value }); setPage(1); };

  return (
    <>
      <div className="card-box mb-6 grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
        <Field title="Search"><input className="input w-full" value={filters.search} onChange={set('search')} placeholder="Package name" /></Field>
        <Field title="Category">
          <select className="select w-full" value={filters.category} onChange={set('category')}>
            <option value="">All categories</option>
            {categories.data?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
        </Field>
        <Field title="Min price (৳)"><input type="number" min="0" className="input w-full" value={filters.minPrice} onChange={set('minPrice')} /></Field>
        <Field title="Max price (৳)"><input type="number" min="0" className="input w-full" value={filters.maxPrice} onChange={set('maxPrice')} /></Field>
        <Field title="Sort by">
          <select className="select w-full" value={filters.sort} onChange={set('sort')}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </Field>
      </div>
      <div className="mb-4 flex items-center justify-between text-sm">
        <p><strong>{list.data?.total ?? 0}</strong> packages found</p>
        <button className="btn btn-ghost btn-sm" onClick={() => { setFilters(BLANK); setPage(1); }}>Clear filters</button>
      </div>
      {list.error ? <ErrorBox message={list.error} retry={list.reload} />
        : list.loading || !list.data ? <SkeletonGrid count={6} />
        : !list.data.items.length ? <Empty title="No packages match">Try a different search or price range.</Empty>
        : <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.data.items.map((p) => <PackageCard key={p._id} item={p} />)}</div>}
      {list.data?.pages > 1 && (
        <div className="join mt-10 flex justify-center">
          {Array.from({ length: list.data.pages }, (_, i) => (
            <button key={i} className={`btn join-item ${list.data.page === i + 1 ? 'btn-primary' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
        </div>
      )}
    </>
  );
}
