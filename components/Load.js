'use client';
import { useApi } from '@/lib/api';
import { ErrorBox, Spinner } from './ui';

// fetches a protected endpoint and renders children once data exists
export default function Load({ path, title, children }) {
  const { data, error, reload } = useApi(path, true);
  return (
    <>
      {title && <h1 className="text-2xl">{title}</h1>}
      {error ? <ErrorBox message={error} retry={reload} /> : !data ? <Spinner /> : children(data, reload)}
    </>
  );
}
