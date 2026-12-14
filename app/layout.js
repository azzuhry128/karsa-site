import { fontClassNames } from '@/lib/fonts';
import { routes, siteUrl } from '@/content/routes';
import './globals.css';

const home = routes[0];

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: home.title,
  description: home.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: home.title,
    description: home.description,
    url: '/',
    siteName: 'KARSA',
    locale: 'id_ID',
    type: 'website',
    images: [
      { url: '/brand/og-cover.png', width: 1200, height: 630, alt: 'KARSA - Ideas Make Real' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: home.title,
    description: home.description,
    images: ['/brand/og-cover.png'],
  },
};

const RootLayout = ({ children }) => (
  <html lang="id" className={`${fontClassNames} h-full antialiased`}>
    <body className="flex min-h-full flex-col">{children}</body>
  </html>
);

export default RootLayout;
