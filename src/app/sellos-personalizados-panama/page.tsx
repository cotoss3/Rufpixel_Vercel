/**
 * /sellos-personalizados-panama
 *
 * Página de servicio (SEO) para sellos personalizados y automáticos en Panamá.
 * Palabra clave principal: "sellos personalizados panamá" (+ "sello automático personalizado",
 * "sello autoentintable", "cuños personalizados", "tarjeta de fidelidad con sello").
 * Incluye: metadata, JSON-LD (Service + Breadcrumb + FAQ), caso real de Jacob Hair Salon & Spa
 * y enlaces internos hacia la pilar de promocionales, el cotizador y el blog.
 * No publica precios ni plazos de sellos: se cotiza por WhatsApp / cotizador.
 */
import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import {
  CheckCircle2, ArrowRight, PhoneCall, Sparkles, HelpCircle, Stamp,
  Building2, Gift, FileCheck2, PenTool, PackageCheck, ShieldCheck,
} from 'lucide-react';
import { BreadcrumbListSchema, FAQPageSchema } from '@/components/seo/SchemaOrg';

const PAGE_URL = 'https://rufpixel.com/sellos-personalizados-panama';
const SEO_TITLE = 'Sellos Personalizados en Panamá con tu Logo | RufPixel';
const SEO_DESCRIPTION =
  'Sellos personalizados y automáticos en Panamá con tu logo para negocios, salones y empresas. Diseño en vectores y tarjetas de fidelidad. Cotiza hoy.';

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'RufPixel',
    locale: 'es_PA',
    type: 'website',
    images: [
      {
        url: 'https://rufpixel.com/images/blog/sello-automatico-shiny-r512-jacob-hair-salon.jpg',
        width: 371,
        height: 434,
        alt: 'Sello automático personalizado Shiny Printer R-512 en Panamá',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: SEO_TITLE, description: SEO_DESCRIPTION },
};

const WHATSAPP_URL =
  'https://wa.me/50764454084?text=' +
  encodeURIComponent('Hola RufPixel, quiero cotizar un sello personalizado con mi logo en Panamá.');

const faqs = [
  {
    question: '¿Qué es un sello automático o autoentintable?',
    answer:
      'Es un sello con la almohadilla de tinta integrada: lo presionas sobre el papel o la tarjeta y queda estampado, sin usar una almohadilla aparte. Al agotarse la tinta se recarga, por lo que el mismo sello dura muchos usos.',
  },
  {
    question: '¿Qué archivo necesito para hacer mi sello con logo?',
    answer:
      'Lo ideal es tu logo en vectores (AI, EPS o PDF vectorial). Si solo tienes una imagen, envíanos la de mayor tamaño que encuentres y la revisamos antes de producir. Las líneas muy finas se simplifican para que el sello salga nítido.',
  },
  {
    question: '¿Puedo pedir el sello junto con tarjetas de fidelidad?',
    answer:
      'Sí. Es la combinación que hicimos para Jacob Hair Salon & Spa: 300 tarjetas de fidelidad con el sello del salón, con entrega en 5 días hábiles. Cada vez que el cliente recibe un servicio, se estampa un círculo de la tarjeta.',
  },
  {
    question: '¿Cómo cotizo un sello personalizado en Panamá?',
    answer:
      'Escríbenos por WhatsApp al +507 6445-4084 con tu logo, el uso que le darás al sello y la cantidad. También puedes empezar desde el cotizador de Zona Pixel.',
  },
];

const uses = [
  {
    icon: Building2,
    title: 'Sello de empresa con logo',
    desc: 'Marca documentos, entregas, recibos y empaques con tu logo y datos de contacto. Un sello de empresa deja tu marca en cada papel que sale de tu negocio.',
  },
  {
    icon: Gift,
    title: 'Sello para tarjetas de fidelidad',
    desc: 'Estampa cada visita o servicio en una tarjeta de sellos. Es la forma más simple de premiar a tus clientes frecuentes, sin apps ni sistemas.',
  },
  {
    icon: Stamp,
    title: 'Otros usos de tu marca',
    desc: 'Si necesitas un sello para otro uso (firmas, nombres, cuños con texto), cuéntanos qué quieres marcar y te proponemos la mejor opción.',
  },
];

const steps = [
  { icon: FileCheck2, title: 'Envías tu logo', desc: 'Por WhatsApp o desde el cotizador. Idealmente en vectores; si no lo tienes, lo revisamos.' },
  { icon: PenTool, title: 'Preparamos el diseño', desc: 'Dejamos el logo en vectores y ajustamos el diseño al tamaño del sello. Lo aprobamos contigo antes de producir.' },
  { icon: PackageCheck, title: 'Recibes tu sello', desc: 'Te entregamos el sello listo para usar. Si lo pides con tarjetas de fidelidad, coordinamos todo en un solo pedido.' },
];

export default function SellosPersonalizadosPanamaPage() {
  const breadcrumbs = [
    { name: 'Inicio', url: 'https://rufpixel.com' },
    { name: 'Artículos Promocionales en Panamá', url: 'https://rufpixel.com/articulos-promocionales-panama' },
    { name: 'Sellos Personalizados en Panamá', url: PAGE_URL },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${PAGE_URL}#service`,
    name: 'Sellos personalizados y automáticos con logo en Panamá',
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    areaServed: { '@type': 'Country', name: 'Panamá' },
    provider: {
      '@type': 'LocalBusiness',
      name: 'RufPixel - Casa Creativa',
      telephone: '+507 6445-4084',
      url: 'https://rufpixel.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Calle Arnoldo Cano, Barrio Colón, entrando por COMASA, Local 1',
        addressLocality: 'La Chorrera',
        addressRegion: 'Panamá Oeste',
        addressCountry: 'PA',
      },
    },
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <BreadcrumbListSchema items={breadcrumbs} />
      <FAQPageSchema questions={faqs} />

      {/* HERO */}
      <section className="bg-[#0D0D0D] text-white py-14 sm:py-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center space-x-2 text-xs text-gray-400">
            <Link href="/" className="hover:text-[#FF5E14] transition-colors">Inicio</Link>
            <span>/</span>
            <Link href="/articulos-promocionales-panama" className="hover:text-[#FF5E14] transition-colors">Artículos Promocionales en Panamá</Link>
            <span>/</span>
            <span className="text-white font-semibold">Sellos Personalizados</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <span className="inline-flex items-center space-x-2 text-xs uppercase font-extrabold tracking-widest text-[#FF5E14] bg-[#FF5E14]/10 border border-[#FF5E14]/30 px-3.5 py-1.5 rounded-lg">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sellos automáticos con tu logo</span>
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-outfit leading-tight">
                Sellos Personalizados en Panamá: Automáticos y con tu Logo
              </h1>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                Hacemos <strong>sellos personalizados en Panamá</strong> para empresas, salones, barberías y negocios que quieren marcar sus documentos, entregas o tarjetas de fidelidad con su logo. Preparamos tu diseño en vectores y te entregamos un <strong>sello automático (autoentintable)</strong> listo para usar.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] hover:bg-[#1EBE5D] text-white px-6 py-3.5 rounded-xl text-sm font-extrabold shadow-md transition-all flex items-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Cotizar mi sello por WhatsApp</span>
                </a>
                <Link
                  href="/cotizador"
                  className="bg-[#FF5E14] hover:bg-[#E04700] text-white px-6 py-3.5 rounded-xl text-sm font-extrabold shadow-lg shadow-[#FF5E14]/30 transition-all flex items-center space-x-2"
                >
                  <span>Ir al cotizador</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 bg-gray-900/90 border border-gray-800 rounded-3xl p-6 space-y-4 shadow-2xl">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF5E14] border-b border-gray-800 pb-2">
                Lo que incluye tu pedido
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-gray-200">
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5E14] shrink-0 mt-0.5" />
                  <span><strong>Logo en vectores:</strong> líneas nítidas aunque el sello sea pequeño.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5E14] shrink-0 mt-0.5" />
                  <span><strong>Diseño aprobado por ti</strong> antes de producir.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5E14] shrink-0 mt-0.5" />
                  <span><strong>Sello automático:</strong> se presiona y queda estampado.</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FF5E14] shrink-0 mt-0.5" />
                  <span><strong>Opción con tarjetas de fidelidad</strong> en un solo pedido.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-14">
        {/* USOS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF5E14]">Para qué sirve</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-outfit">
              Sellos de empresa, de fidelidad y con tu marca
            </h2>
            <p className="text-gray-600 text-sm sm:text-base max-w-3xl">
              Un sello personalizado (también conocido como cuño) es una de las formas más baratas de poner tu marca en documentos, entregas y tarjetas.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {uses.map((u) => (
              <div key={u.title} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-3">
                <u.icon className="w-6 h-6 text-[#FF5E14]" />
                <h3 className="text-lg font-extrabold text-gray-900 font-outfit">{u.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CASO REAL */}
        <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF5E14]">Caso real</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-outfit">
                Sello automático y 300 tarjetas de fidelidad para Jacob Hair Salon &amp; Spa
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                El salón, ubicado en Paitilla, quería premiar a sus clientes frecuentes: por cada 5 servicios, el 6.º es gratis. Le diseñamos el logo en vectores para un <strong>sello automático personalizado Shiny Printer R-512</strong> y produjimos <strong>300 tarjetas de fidelidad</strong> con cinco círculos para sellar y un círculo dorado de GRATIS. El plazo para un pedido de 300 tarjetas es de <strong>5 días hábiles</strong> desde la aprobación del diseño.
              </p>
              <Link
                href="/blog/tarjeta-de-fidelizacion-con-sello-para-salones-jacob-hair-salon-spa-panama"
                className="inline-flex items-center space-x-1.5 text-sm font-extrabold text-[#FF5E14] hover:underline"
              >
                <span>Leer el caso completo</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-4">
              <img
                src="/images/blog/logo-jacob-hair-salon-spa-vectorizado-para-sello.jpg"
                alt="Diseño del logo de Jacob Hair Salon & Spa preparado para sello personalizado en Panamá"
                width={598}
                height={598}
                loading="lazy"
                className="rounded-2xl w-full"
              />
              <img
                src="/images/blog/sello-automatico-shiny-r512-jacob-hair-salon.jpg"
                alt="Sello automático Shiny Printer R-512 personalizado con logo en Panamá"
                width={371}
                height={434}
                loading="lazy"
                className="rounded-2xl w-full"
              />
            </div>
          </div>
        </section>

        {/* PROCESO */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF5E14]">Cómo trabajamos</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 font-outfit">
              Cómo pedir tu sello personalizado en 3 pasos
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="bg-white rounded-3xl border border-gray-200 p-6 shadow-sm space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-full bg-[#FF5E14] text-white font-extrabold text-sm flex items-center justify-center">{i + 1}</span>
                  <s.icon className="w-5 h-5 text-[#FF5E14]" />
                </div>
                <h3 className="text-lg font-extrabold text-gray-900 font-outfit">{s.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600">
            ¿Dudas con tu archivo? Lee la guía para{' '}
            <Link href="/blog/como-preparar-tus-archivos-para-impresion-sin-errores" className="text-[#FF5E14] font-bold underline">
              preparar el logo para impresión
            </Link>.
          </p>
        </section>

        {/* ENLACE A PILAR */}
        <section className="bg-[#0D0D0D] text-white rounded-3xl p-8 sm:p-10 border border-gray-800 space-y-3">
          <div className="inline-flex items-center space-x-2 text-xs font-extrabold text-[#FF5E14] uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Un solo proveedor para tu marca</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold font-outfit">¿Necesitas algo más con tu logo?</h2>
          <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
            Además de sellos, producimos <Link href="/articulos-promocionales-panama" className="text-[#FF5E14] font-bold underline">artículos promocionales en Panamá</Link> con grabado láser, DTF y bordado, y gráfica de gran formato para ferias y eventos. Pide todo en un solo pedido.
          </p>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center space-x-2 text-[#FF5E14]">
            <HelpCircle className="w-6 h-6" />
            <h2 className="text-2xl font-extrabold text-gray-900 font-outfit">Preguntas frecuentes sobre sellos personalizados</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <div key={faq.question} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2">
                <h3 className="font-bold text-sm text-gray-900 font-outfit">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
