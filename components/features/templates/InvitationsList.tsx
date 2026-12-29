"use client";

import { useSyncExternalStore } from "react";
import type { Template } from "@/utils/types";
import Image from "next/image";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { ArrowRight, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";

import { InvitationsListSkeleton } from "@/components/shared/skeletons/InvitationsListSkeleton";
import { EmptyState } from "@/components/shared/states/EmptyState";
import { ErrorState } from "@/components/shared/states/ErrorState";
import { Button } from "@/components/ui/button";
import { useTemplates } from "@/hooks/useTemplates";
import { analytics } from "@/utils/analytics";
import { HOME_PREVIEW_COUNT } from "@/src/config/templates";
import { getPersonalizationHref } from "@/src/config/personalization";

const DEMO_BASE_URL = "https://inv.bento.com.ar/demo";
const MOBILE_QUERY = "(width < 640px)";

function subscribeToViewport(onChange: () => void) {
  const query = window.matchMedia(MOBILE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function TemplatePreviewCard({ invitation, index }: { invitation: Template; index: number }) {
  const t = useTranslations("Templates");

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div
        className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F5F1E8] shadow-[0_14px_38px_rgba(32,0,65,0.1)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1"
      >
        {invitation.preview_url && (
          <Image
            src={invitation.preview_url}
            alt={invitation.display_name}
            fill
            className="object-contain"
            sizes="(max-width: 639px) 78vw, (max-width: 1023px) 45vw, (max-width: 1500px) 22vw, 305px"
            unoptimized
          />
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between px-1">
        <div className="mb-4 flex items-end justify-between gap-4">
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <p
              className="font-mono uppercase mb-1.5"
              style={{
                fontSize: "0.6rem",
                letterSpacing: "0.26em",
                color: "rgba(32, 0, 65, 0.64)",
              }}
            >
              {invitation.category?.display_name}
            </p>
            <h3
              className="font-display font-normal leading-tight"
              style={{
                fontSize: "1.4rem",
                color: "#200041",
                letterSpacing: "-0.015em",
              }}
            >
              {invitation.display_name}
            </h3>
          </div>
          <span
            className="hidden shrink-0 font-mono tabular-nums lg:block"
            style={{
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              color: "rgba(32, 0, 65, 0.28)",
            }}
            aria-hidden="true"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="flex flex-col items-stretch gap-1.5">
          <Button
            asChild
            className="group/action min-h-11 w-full rounded-full bg-[var(--bento-orange)] px-3 text-[0.8rem] text-white hover:bg-[var(--bento-orange-deep)] hover:text-white"
          >
            <a
              href={getPersonalizationHref(invitation.name, "home_templates")}
              onClick={() => {
                analytics.templateSelected(invitation.name, invitation.category?.display_name);
                analytics.personalizationStarted(invitation.name, invitation.category?.display_name, "home_templates");
              }}
            >
              {t("get")}
              <ArrowRight className="motion-safe:transition-transform motion-safe:group-hover/action:translate-x-0.5" size={13} strokeWidth={2.5} aria-hidden="true" />
            </a>
          </Button>
          <a
            href={`${DEMO_BASE_URL}/${invitation.name}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 text-xs font-medium text-[var(--bento-ink)] underline-offset-4 transition-colors hover:text-[var(--bento-orange-deep)] hover:underline"
            onClick={() => analytics.templateDemoClicked(invitation.name, invitation.category?.display_name)}
          >
            <Play size={10} fill="currentColor" aria-hidden="true" />
            {t("viewDemo")}
          </a>
        </div>
      </div>
    </article>
  );
}

function FeaturedInvitations() {
  const t = useTranslations("Templates");
  const section = useTranslations("TemplatesSection");
  const { data: invitations = [], isLoading, error, refetch } = useTemplates([]);
  const isMobile = useSyncExternalStore(
    subscribeToViewport,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false
  );

  if (isLoading) return <InvitationsListSkeleton />;
  if (error) return <ErrorState message={t("error")} onRetry={() => refetch()} retryLabel={t("retry")} />;
  if (!invitations.length) return <EmptyState message={section("empty")} />;

  const featured = invitations.slice(0, HOME_PREVIEW_COUNT);

  if (isMobile && featured.length > 1) {
    return (
      <Swiper slidesPerView={1.16} spaceBetween={20} grabCursor aria-label={t("featuredInvitations")}>
        {featured.map((invitation, index) => (
          <SwiperSlide key={invitation.id} className="!h-auto">
            <TemplatePreviewCard invitation={invitation} index={index} />
          </SwiperSlide>
        ))}
      </Swiper>
    );
  }

  return (
    <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-5">
      {featured.map((invitation, index) => (
        <div key={invitation.id} className="w-full max-w-sm sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
          <TemplatePreviewCard invitation={invitation} index={index} />
        </div>
      ))}
    </div>
  );
}

export function InvitationsList() {
  const t = useTranslations("Templates");
  const locale = useLocale();

  return (
    <div>
      <FeaturedInvitations />

      <div
        className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-6 border-t px-2 py-8 text-center sm:flex-row sm:text-left md:mt-14"
        style={{ borderColor: "rgba(32, 0, 65, 0.12)" }}
      >
        <h3
          className="font-display font-normal leading-tight"
          style={{
            fontSize: "clamp(1.25rem, 2vw, 1.7rem)",
            color: "#200041",
            letterSpacing: "-0.02em",
          }}
        >
          {t("seeAllTitle")}
        </h3>
        <Button asChild className="group/action min-h-12 shrink-0 rounded-full px-6">
          <Link href={`/${locale}/templates`}>
            {t("seeAllCta")}
            <ArrowRight
              className="motion-safe:transition-transform motion-safe:group-hover/action:translate-x-0.5"
              size={15}
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </Link>
        </Button>
      </div>
    </div>
  );
}
