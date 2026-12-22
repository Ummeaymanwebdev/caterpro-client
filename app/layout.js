import { Toaster } from 'react-hot-toast';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/plus-jakarta-sans';
import SiteFrame from '@/components/SiteFrame';
import './globals.css';

export const metadata = {
  title: { default: 'CaterPro | Catering for every celebration', template: '%s | CaterPro' },
  description: 'Discover, book and manage catering services for your events.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="caterpro" data-scroll-behavior="smooth">
      <body className="bg-base-100 font-sans text-base-content antialiased">
        <SiteFrame>{children}</SiteFrame>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
