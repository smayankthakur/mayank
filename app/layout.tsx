import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
 title: 'Mayank Thakur | Software Engineer, Founder & Technical Lead',
 description: 'Mayank Thakur — software engineer, founder and technical delivery lead working across web engineering, e-commerce, digital products and AI automation.'
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}