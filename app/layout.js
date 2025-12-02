import { Roboto_Slab, Roboto } from 'next/font/google';
import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';

const robotoSlab = Roboto_Slab({ 
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const roboto = Roboto({ 
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata = {
  title: 'Sweetlandscapes - Expert Garden Design & Landscaping Services',
  description: 'Professional garden design, fencing and walling, paving and patios services in the South East. Transform your outdoor spaces with Sweetlandscapes.',
  keywords: 'landscape design, garden maintenance, fencing and walling, paving and patios, South East landscaping, garden design',
  authors: [{ name: 'Sweetlandscapes' }],
  openGraph: {
    title: 'Sweetlandscapes - Expert Garden Design & Landscaping Services',
    description: 'Professional garden design, fencing and walling, paving and patios services in the South East.',
    type: 'website',
    locale: 'en_GB',
    siteName: 'Sweetlandscapes',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sweetlandscapes - Expert Garden Design & Landscaping Services',
    description: 'Professional garden design, fencing and walling, paving and patios services in the South East.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${robotoSlab.variable} ${roboto.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Google Analytics - Replace with your GA4 ID */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-XXXXXXXXXX');
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}