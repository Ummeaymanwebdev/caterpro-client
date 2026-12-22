import Shell from '@/components/Shell';

export const metadata = { title: 'Customer Dashboard' };

export default function Layout({ children }) {
  return <Shell role="customer">{children}</Shell>;
}
