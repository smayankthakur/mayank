import './globals.css';
import type { Metadata } from 'next';

const siteUrl = 'https://mayank.sitelytc.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Mayank Thakur | Senior Software Engineer & Technical Lead',
    template: '%s | Mayank Thakur',
  },
  description: 'Mayank Thakur is a Senior Software Engineer, Technical Lead and founder building production-ready web applications, digital products and business systems.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Mayank Thakur — Engineering & Technical Leadership',
    title: 'Mayank Thakur | Senior Software Engineer & Technical Lead',
    description: 'Production-ready web applications, digital products and business systems built with engineering and delivery ownership.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Thakur | Senior Software Engineer & Technical Lead',
    description: 'Software engineering, technical leadership and founder-led product delivery.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
