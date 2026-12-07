import './globals.css';
import type { Metadata } from 'next';

const siteUrl = 'https://mayank.sitelytc.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Full-Stack Developer | Mayank Thakur',
    template: '%s | Mayank Thakur',
  },
  description: 'Mayank Thakur is a Full-Stack Developer building web applications, e-commerce platforms and digital products with Next.js, Node.js, WordPress, Shopify, Supabase PostgreSQL and Firebase Firestore.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Full-Stack Developer | Mayank Thakur',
    title: 'Mayank Thakur | Senior Software Engineer & Technical Lead',
    description: 'Full-stack web development, e-commerce, backend integrations and production delivery.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Thakur | Senior Software Engineer & Technical Lead',
    description: 'Full-stack development with Next.js, Node.js, WordPress, Shopify and production delivery.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
