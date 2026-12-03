import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { site } from '@/data/site';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} - Web & Software Developer, Cybersecurity & Penetration Testing`,
    template: `%s - ${site.name}`,
  },
  description: site.description,
  keywords: [
    'Jeric Septimo',
    'web developer',
    'software developer',
    'cybersecurity',
    'penetration testing',
    'portfolio',
  ],
  authors: [{ name: site.name, url: site.socials.github }],
  creator: site.name,
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: `${site.name} - Web & Software Developer`,
    description: site.description,
    siteName: `${site.name} Portfolio`,
    images: [{ url: '/images/ako.jpg', width: 1920, height: 1434, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} - Web & Software Developer`,
    description: site.description,
    images: ['/images/ako.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/css/vendor/icomoon/style.css" />
        <link rel="stylesheet" href="/css/vendor/animate.min.css" />
        <link rel="stylesheet" href="/css/vendor/bootstrap.min.css" />
        <link rel="stylesheet" href="/css/vendor/owl.carousel.min.css" />
        <link rel="stylesheet" href="/css/vendor/jquery.fancybox.min.css" />
        <link rel="stylesheet" href="/css/style.css" />
      </head>
      <body data-spy="scroll" data-target=".site-nav-target" data-offset="200">
        <div className="unslate_co--site-wrap">
          <div className="unslate_co--site-inner">
            <div className="lines-wrap">
              <div className="lines-inner">
                <div className="lines" />
              </div>
            </div>

            <Nav />

            {children}
          </div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
