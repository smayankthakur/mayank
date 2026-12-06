import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Mayank Thakur | Software Engineer & Technical Lead',
  description: 'Hands-on software engineer, founder and technical delivery lead specialising in web applications, e-commerce and AI automation.'
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
