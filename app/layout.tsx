import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '@/styles/resume.scss';

const title = 'flipfrog - Web and Mobile App Engineer in Nagoya, Japan';
const description = 'flipfrog - Web and Mobile App Programmer in Nagoya, Japan';

export const metadata: Metadata = {
  metadataBase: new URL('https://flipfrog.github.io'),
  title,
  description,
  authors: [{ name: 'flipfrog' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'flipfrog',
    title,
    description,
    images: ['/img/arduboy.png'],
  },
  twitter: { card: 'summary' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link href="https://fonts.googleapis.com/css?family=Saira+Extra+Condensed:500,700" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css?family=Muli:400,400i,800,800i" rel="stylesheet" />
      </head>
      <body id="page-top">{children}</body>
    </html>
  );
}
