import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AgencyContactCta } from "@/components/features/agencias/AgencyContactCta";
import Showcase from "@/components/features/bespoke/Showcase";
import { generatePageMetadata } from "@/src/utils/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Bespoke" });
  return generatePageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/a-medida",
    locale,
  });
}

export default async function BespokePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("Bespoke");
  const steps: { title: string; text: string }[] = t.raw("process.steps");

  return (
    <div className="bg-white pt-16 text-[var(--bento-ink)]">
      <Showcase locale={locale} />

      <section className="mx-auto w-[86%] max-w-[1120px] pt-16 pb-12 md:pt-24 md:pb-16">
        <h2 className="font-display text-center text-[clamp(2rem,4vw,3.25rem)] leading-tight tracking-tight text-balance">
          {t("process.title")}
        </h2>
        <ol className="mt-10 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-12">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden="true" className="font-display mb-3 flex items-center gap-4 text-xl text-[#934819] after:h-px after:grow after:bg-[#934819]/20">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--bento-ink)]/75">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 text-center md:mt-16">
          <p className="font-display text-2xl leading-snug tracking-tight text-balance md:text-3xl">
            {t("closing")}
          </p>
          <AgencyContactCta
            location="custom_closing"
            message={t("closingMessage")}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--bento-orange)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#ff9344] sm:px-6"
          >
            <MessageCircle size={18} aria-hidden="true" /> {t("whatsapp")}
          </AgencyContactCta>
        </div>
      </section>
    </div>
  );
}
