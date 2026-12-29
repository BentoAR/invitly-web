"use client";

import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { isDarkPlate } from "@/src/content/templateDetails";
import { analytics } from "@/utils/analytics";

const TEMPLATE_PREVIEW_BASE =
  "https://invitation-bucket-aws.s3.us-east-2.amazonaws.com/templates-preview";

const pieces = [
  { id: "table", resource: "table_cards", width: 800, height: 1200, size: "10 × 15 cm", imageClass: "w-full max-w-64" },
  { id: "place", resource: "place_cards", width: 1080, height: 600, size: "9 × 5 cm", imageClass: "w-full max-w-96" },
  { id: "thanks", resource: "thank_you_tags", width: 720, height: 720, size: "6 × 6 cm", imageClass: "w-[80%] max-w-56" },
] as const;

interface TemplateStationeryProps {
  slug: string;
  name: string;
  plate: string;
}

export function TemplateStationery({ slug, name, plate }: TemplateStationeryProps) {
  const t = useTranslations("Templates.stationery");
  const dark = isDarkPlate(plate);
  const paper = `color-mix(in srgb, ${plate} 84%, ${dark ? "#fff" : "#988572"})`;

  return (
    <section id="para-imprimir" aria-labelledby="stationery-title" className="mt-16 scroll-mt-28 md:mt-24">
      <span id="papeleria" aria-hidden="true" className="block scroll-mt-28" />
      <div className="grid items-end gap-4 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-[#915e12] uppercase">{t("included")}</p>
          <h2
            className="mt-3 font-display text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-tight text-balance text-[var(--bento-ink)]"
            id="stationery-title"
          >
            {t("title", { name })}
          </h2>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-[rgba(32,0,65,0.75)]">
          {t("description")}
        </p>
      </div>

      <div
        className="grain relative mt-7 grid grid-cols-2 items-center gap-x-4 gap-y-6 rounded-3xl px-4 py-8 sm:px-8 md:grid-cols-[1fr_1.3fr_1fr] md:items-stretch md:gap-8 md:px-[5%] md:py-12"
        style={{ backgroundColor: paper, color: dark ? "#fff" : "var(--bento-ink)" }}
      >
        {pieces.map(({ id, resource, width, height, size, imageClass }) => {
          const label = t(id);
          const src = `${TEMPLATE_PREVIEW_BASE}/stationery/${slug}/${id}.webp`;

          return (
            <Dialog
              key={id}
              onOpenChange={(open) => {
                if (open) analytics.printPreviewOpened(slug, resource);
              }}
            >
              <DialogTrigger asChild>
                <button
                  type="button"
                  className="group relative z-10 flex min-w-0 cursor-zoom-in flex-col items-center gap-4 rounded-sm first:row-span-2 focus-visible:outline-2 focus-visible:outline-offset-4 md:gap-7 md:first:row-span-1"
                  aria-label={t("zoom", { piece: label }) + ", " + size}
                >
                  <span className="flex w-full flex-1 items-center justify-center">
                    <Image
                      src={src}
                      width={width}
                      height={height}
                      alt=""
                      unoptimized
                      className={`h-auto shadow-[0_12px_24px_-8px_rgba(32,18,12,0.34)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1 ${imageClass}`}
                    />
                  </span>
                  <span className="flex flex-col items-center gap-1 text-xs leading-snug text-balance sm:text-sm">
                    <span className="font-medium">{label}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      {size}
                      <ZoomIn size={15} aria-hidden="true" />
                    </span>
                  </span>
                </button>
              </DialogTrigger>

              <DialogContent
                showCloseButton={false}
                className="max-h-[95dvh] gap-0 overflow-y-auto rounded-2xl border-0 bg-white p-0 sm:w-max sm:max-w-[calc(100%-2rem)]"
              >
                <div className="sticky top-0 flex items-center justify-between gap-3 bg-white py-3 pr-2 pl-5 text-[var(--bento-ink)]">
                  <div>
                    <DialogTitle className="text-base leading-tight">{label}</DialogTitle>
                    <DialogDescription className="mt-1 text-sm text-[rgba(32,0,65,0.7)]">
                      {name} · {size}
                    </DialogDescription>
                  </div>
                  <DialogClose
                    className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-black/5 focus-visible:outline-2"
                    aria-label={t("close")}
                  >
                    <X aria-hidden="true" size={20} />
                  </DialogClose>
                </div>
                <div className="flex min-w-0 justify-center p-4 sm:p-8" style={{ backgroundColor: paper }}>
                  <Image
                    src={src}
                    width={width}
                    height={height}
                    alt={label}
                    unoptimized
                    className="h-auto max-h-[max(27rem,90dvh-10rem)] w-auto max-w-full shadow-xl"
                  />
                </div>
              </DialogContent>
            </Dialog>
          );
        })}
      </div>
    </section>
  );
}
