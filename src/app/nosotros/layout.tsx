import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre Nosotros — Casa Creativa e Imprenta | RufPixel',
  description: 'Conoce RufPixel: taller directo de artículos promocionales, grabado láser, bordado computarizado, DTF e impresión gran formato en La Chorrera, Panamá.',
  alternates: {
    canonical: 'https://rufpixel.com/nosotros',
  },
  openGraph: {
    title: 'Sobre Nosotros — Casa Creativa e Imprenta | RufPixel',
    description: 'Taller directo de artículos promocionales, grabado láser, bordado computarizado, DTF e impresión gran formato en Panamá.',
    url: 'https://rufpixel.com/nosotros',
    siteName: 'RufPixel',
    locale: 'es_PA',
    type: 'website',
    images: [
      {
        url: 'https://rufpixel.com/images/services/grabado-laser-termos-vasos-panama.webp',
        width: 1200,
        height: 630,
        alt: 'RufPixel — Casa Creativa e Imprenta en Panamá',
      },
    ],
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function NosotrosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
