import './globals.css';
import type { Metadata } from 'next';
import { AnalyticsConsent } from './components/AnalyticsConsent';

const siteUrl = 'https://mayank.sitelytc.com';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mayank Thakur',
  url: siteUrl,
  jobTitle: 'Technical Founder and Full-Stack Developer',
  description: 'Technical founder and full-stack developer building web applications, business systems and digital products through Sitelytc and Kritvia.',
  email: 'mailto:smayankthakur25@gmail.com',
  telephone: '+91-7291849403',
  sameAs: ['https://github.com/Smayankthakur', 'https://www.linkedin.com/in/mayank-thakur-438101138/'],
  worksFor: { '@type': 'Organization', name: 'Sitelytc Digital Media', url: 'https://sitelytc.com' },
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Technical Founder & Full-Stack Developer | Mayank Thakur',
    template: '%s | Mayank Thakur',
  },
  description: 'Mayank Thakur is a Full-Stack Developer building web applications, e-commerce platforms and digital products with Next.js, Node.js, WordPress, Shopify, Supabase PostgreSQL and Firebase Firestore.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Mayank Thakur — Technical Founder & Full-Stack Developer',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Mayank Thakur — Full-Stack Developer & Product Builder' }],
    title: 'Technical Founder & Full-Stack Developer | Mayank Thakur',
    description: 'Full-stack web development, e-commerce, backend integrations and production delivery.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mayank Thakur | Full-Stack Developer & Product Builder',
    description: 'Full-stack engineering, e-commerce systems and digital products — from idea to production delivery.',
    images: ['/opengraph-image'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(personSchema).replace(/</g, '\\u003c')}}/><AnalyticsConsent /></body></html>;
}
