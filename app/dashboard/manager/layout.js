import Shell from '@/components/Shell';

export const metadata = { title: 'Manager Dashboard' };

export default function Layout({ children }) {
  return <Shell role="manager">{children}</Shell>;
}
