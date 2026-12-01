import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Contacto, Ubicación & Horario en Panamá | RufPixel',
  description: 'Contacta a RufPixel en La Chorrera y Ciudad de Panamá. Cotizaciones rápidas por WhatsApp (+507 6445-4084), pagos Yappy/ACH y envíos a todo el país.',
  keywords: [
    'Contacto RufPixel',
    'Imprenta La Chorrera',
    'Imprenta Panamá WhatsApp',
    'Ubicación RufPixel Panamá',
  ],
  alternates: {
    canonical: 'https://rufpixel.com/contacto',
  },
  openGraph: {
    title: 'Contacto & Ubicación | RufPixel Panamá',
    description: 'Atención inmediata por WhatsApp para cotizaciones, validaciones de Yappy y consultas de producción gráfica.',
    url: 'https://rufpixel.com/contacto',
    siteName: 'RufPixel',
    locale: 'es_PA',
    type: 'website',
    images: [
      {
        url: 'https://rufpixel.com/images/services/grabado-laser-termos-vasos-panama.webp',
        width: 1200,
        height: 630,
        alt: 'Contacto y Ubicación de RufPixel en Panamá',
      },
    ],
  },
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
