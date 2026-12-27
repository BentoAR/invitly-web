import { Suspense, lazy } from "react";
import type { Metadata } from "next";
import Hero from "@/components/features/home/Hero";
import ProblemSection from "@/components/features/home/ProblemSection";

const SocialProofBanner = lazy(() => import("@/components/features/home/SocialProofBanner"));
import StructuredData from "@/components/shared/StructuredData";
import { generatePageMetadata } from "@/src/utils/metadata";
import {
  getOrganizationSchema,
  getWebSiteSchema,
  getServiceSchema,
  getEventSchema,
} from "@/src/utils/structuredData";

const LiveDemo = lazy(() => import("@/components/features/home/LiveDemo"));
const DashboardShowcase = lazy(() => import("@/components/features/home/DashboardShowcase"));
const TemplatesSection = lazy(() => import("@/components/features/home/TemplatesSection"));
const Showcase = lazy(() => import("@/components/features/bespoke/Showcase"));
const WhatYouCanTry = lazy(() => import("@/components/features/home/WhatYouCanTry"));
const Pricing = lazy(() => import("@/components/features/home/Pricing"));
const RiskReversal = lazy(() => import("@/components/features/home/RiskReversal"));
const FAQ = lazy(() => import("@/components/features/home/FAQ"));
const FinalCta = lazy(() => import("@/components/features/home/FinalCta"));
const IntentAssistBar = lazy(() => import("@/components/features/home/IntentAssistBar"));

import { FeaturesSkeleton } from "@/components/shared/skeletons/FeaturesSkeleton";
import {
  TemplatesSectionSkeleton,
  BannerSkeleton,
  FAQSkeleton,
} from "@/components/shared/skeletons/HomeSectionSkeletons";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const description =
    locale === "es"
      ? "Creá invitaciones digitales para bodas, 15 años, cumpleaños y eventos. Gestioná RSVP, invitados, álbum y playlist desde un solo lugar."
      : "Create digital invitations for weddings, birthdays and events. Manage RSVPs, guests, photos and playlists from one place.";

  const keywords =
    locale === "es"
      ? [
          "invitaciones digitales argentina",
          "crear invitaciones online",
          "invitaciones para bodas",
          "invitaciones para cumpleaños",
          "rsvp automático",
          "plantillas de invitaciones",
          "alternativa a invitaciones impresas",
          "confirmación de asistencia online",
        ]
      : [
          "digital invitations argentina",
          "create online invitations",
          "wedding invitations",
          "birthday invitations",
          "automatic rsvp",
          "invitation templates",
          "alternative to printed invitations",
          "online rsvp",
        ];

  const baseMetadata = generatePageMetadata({
    title: "",
    description,
    path: "",
    locale,
    keywords,
  });

  const absoluteTitle =
    locale === "es"
      ? "Invitaciones Digitales y Gestión de Eventos | Bento"
      : "Digital Invitations & Event Management | Bento";

  return {
    ...baseMetadata,
    title: {
      absolute: absoluteTitle,
    },
  };
}

/**
 * ─────────────────────────────────────────────────────────────────────────────
 * HOME — estructura de embudo
 * ─────────────────────────────────────────────────────────────────────────────
 * El orden NO es estético, es un argumento de venta. Cada bloque responde a la
 * objeción que deja abierta el anterior:
 *
 *   1  Hero              → podés empezar gratis
 *   2  Templates         → cómo se va a ver el mío
 *      A medida         → qué podemos diseñar desde cero
 *   3  Modo prueba       → qué puedo hacer antes de pagar
 *   4  Problema          → por qué te importa
 *   5  Demo interactiva  → cómo se siente (evento publicado de muestra)
 *   6  Panel real        → qué desbloqueás al publicar
 *   7  Precio            → cuánto sale exactamente
 *   8  Sin riesgo        → qué pasa si me arrepiento
 *   9  FAQ               → objeciones de compra restantes
 *  10  CTA final         → dónde hago click
 *
 * Antes la home terminaba en el FAQ, sin CTA de cierre, y el precio vivía en
 * otra página. Si movés un bloque, movés el argumento.
 *
 * `HowItWorksSection` quedó DESMONTADA a propósito: la demo interactiva del
 * bloque 3 cumple su función de forma verificable, y su pin costaba ~7
 * viewports de scroll. El componente sigue en el repo por si se quiere volver.
 * ─────────────────────────────────────────────────────────────────────────────
 */
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const structuredData = [
    getOrganizationSchema(locale),
    getWebSiteSchema(locale),
    getServiceSchema(locale),
    getEventSchema(locale),
  ];

  return (
    <div className="min-h-screen">
      <StructuredData data={structuredData} />

      <Hero />

      <Suspense fallback={<BannerSkeleton />}>
        <SocialProofBanner />
      </Suspense>

      <Suspense fallback={<TemplatesSectionSkeleton />}>
        <TemplatesSection />
      </Suspense>

      <Suspense fallback={<FeaturesSkeleton />}>
        <Showcase locale={locale} home />
      </Suspense>

      <WhatYouCanTry />

      <ProblemSection />

      <Suspense fallback={<FeaturesSkeleton />}>
        <LiveDemo />
      </Suspense>

      <Suspense fallback={<FeaturesSkeleton />}>
        <DashboardShowcase />
      </Suspense>

      <Suspense fallback={<FeaturesSkeleton />}>
        <Pricing />
      </Suspense>

      <Suspense fallback={<FeaturesSkeleton />}>
        <RiskReversal />
      </Suspense>

      <Suspense fallback={<FAQSkeleton />}>
        <FAQ />
      </Suspense>

      <Suspense fallback={<BannerSkeleton />}>
        <FinalCta />
      </Suspense>

      <IntentAssistBar />
    </div>
  );
}
