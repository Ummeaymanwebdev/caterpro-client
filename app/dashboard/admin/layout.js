import Shell from '@/components/Shell';

export const metadata = { title: 'Admin Dashboard' };

export default function Layout({ children }) {
  return <Shell role="admin">{children}</Shell>;
}
