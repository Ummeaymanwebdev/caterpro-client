'use client';
import { usePathname } from 'next/navigation';
import ChatWidget from './ChatWidget';
import Footer from './Footer';
import Navbar from './Navbar';

export default function SiteFrame({ children }) {
  const dashboard = usePathname().startsWith('/dashboard');
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh]">{children}</main>
      {!dashboard && <Footer />}
      <ChatWidget />
    </>
  );
}
