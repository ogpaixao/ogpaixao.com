import { Modak, Space_Grotesk, JetBrains_Mono, Permanent_Marker } from 'next/font/google';
import { site } from '@/data/site';
import Header from '@/components/Header';
import './globals.css';

const display = Modak({ weight: '400', subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = Space_Grotesk({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
// Permanent Marker: usada somente no título do hero (.ink)
const marker = Permanent_Marker({ weight: '400', subsets: ['latin'], variable: '--font-marker', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Portfólio`, template: `%s | ${site.name}` },
  description: `${site.name}: ${site.role}. ${site.focus}.`,
  openGraph: { type: 'website', title: `${site.name} | Portfólio`, url: '/' },
};
export const viewport = { themeColor: '#040a26' };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable} ${marker.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
