import { Playfair_Display, Inter, Manrope } from 'next/font/google';

export const playfair = Playfair_Display({
  variable: '--font-display-face',
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
});

export const inter = Inter({
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
});

export const manrope = Manrope({
  variable: '--font-manrope',
  weight: ['800'],
  subsets: ['latin'],
  display: 'swap',
});

export const fontClassNames = `${playfair.variable} ${inter.variable} ${manrope.variable}`;
