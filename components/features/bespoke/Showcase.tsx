import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { AgencyContactCta } from "@/components/features/agencias/AgencyContactCta";
import InvitationPreview from "./InvitationPreview";

function portfolioDemo(value: string | undefined) {
  if (!value?.trim()) return;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return;
  }

  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if (local && process.env.NODE_ENV === "production") return;
  if (local && url.protocol === "http:") return url.href;
  return url.protocol === "https:" ? url.href : undefined;
}

const primary = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--bento-ink)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#431a60]";

export default async function Showcase({ locale, home = false }: { locale: string; home?: boolean }) {
  const t = await getTranslations("Bespoke");
  const projects = [
    {
      slug: "hechizo",
      videoSrc: "https://invitation-bucket-aws.s3.us-east-2.amazonaws.com/media/videos/portfolio/hechizo/preview-a9a51f59.mp4",
      poster: "poster.webp?v=3",
      background: "map.webp",
      ornament: "snitch.webp",
      demo: portfolioDemo(process.env.HECHIZO_PORTFOLIO_DEMO_URL),
    },
  ] as const;
  const selection = home ? projects.slice(0, 1) : projects;

  return selection.map(({ slug, videoSrc, poster, background, ornament, demo }, index) => {
    const directory = "/a-medida/" + slug;
    const posterSrc = `${directory}/${poster}`;
    const demoUrl = demo ?? videoSrc;
    const action = t(demo ? "explore" : "watchVideo");
    const name = t(slug + ".name");
    const Heading = home || index > 0 ? "h2" : "h1";

    return (
      <section
        key={slug}
        id={home ? "a-medida" : slug}
        aria-labelledby={slug + "-title"}
        className="relative isolate scroll-mt-16 overflow-hidden bg-[var(--bento-cream)] text-[var(--bento-ink)]"
      >
        <div className="mx-auto grid w-[89%] max-w-[1180px] items-center justify-items-center gap-3 py-5 text-center [@media(min-height:700px)_and_(max-width:767px)]:gap-5 [@media(min-height:700px)_and_(max-width:767px)]:py-9 md:grid-cols-2 md:gap-x-8 md:gap-y-6 md:py-16 md:text-left lg:w-[84%]">
          <div className="contents md:flex md:w-full md:flex-col md:items-start md:gap-6">
            <div className="w-full">
              <p className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#934819] md:justify-start md:text-xs">
                <span aria-hidden="true" className="h-px w-8 bg-current opacity-60" />
                {t("title")}
              </p>
              <Heading
                id={slug + "-title"}
                className={`font-display mt-3 text-balance font-normal leading-[1.06] tracking-[-0.04em] md:mt-5 ${home ? "text-[clamp(2rem,4.4vw,3.8rem)]" : "text-[clamp(3rem,8vw,7.2rem)]"}`}
              >
                {home ? t("headline") : name}
              </Heading>
              {home && <p className="mt-5 hidden max-w-md text-lg leading-relaxed text-[var(--bento-ink)]/75 md:block">{t("intro")}</p>}
              <p className={home ? "mt-4 text-sm md:mt-7 md:text-base" : "font-display mt-3 text-[clamp(1rem,5.1vw,1.25rem)] leading-snug text-balance md:mt-5 md:text-[clamp(1.4rem,2.1vw,2rem)]"}>
                {home && <strong>{name} · </strong>}{t(slug + ".subtitle")}
              </p>
            </div>

            <p className={`order-last max-w-[46ch] text-base leading-relaxed text-[var(--bento-ink)]/75 md:order-none md:text-lg ${home ? "md:hidden" : ""}`}>
              {home ? t("intro") : t(slug + ".story")}
            </p>

            <div className="order-2 flex flex-col items-center justify-center gap-x-6 gap-y-1 md:flex-row md:flex-wrap md:justify-start">
              {home ? (
                <Link href={`/${locale}/a-medida`} className={primary}>
                  {t("seeProject", { name })} <ArrowRight size={17} aria-hidden="true" />
                </Link>
              ) : (
                <a href={demoUrl} target="_blank" rel="noopener noreferrer" className={primary}>
                  {action} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
              <AgencyContactCta
                location={home ? "custom_home" : "custom_portfolio"}
                message={t("message", { name })}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
              >
                <MessageCircle size={17} aria-hidden="true" /> {t("contact")}
              </AgencyContactCta>
            </div>
          </div>

          <div className="relative flex w-full justify-center [@media(min-height:700px)_and_(max-width:767px)]:my-2 md:static md:my-0">
            <div aria-hidden="true" className="absolute -inset-y-8 -inset-x-[6vw] md:right-0 -z-10 opacity-45 [mask-image:linear-gradient(to_bottom,transparent,black_24%,black_76%,transparent)] md:inset-y-0 md:left-[29%] md:[mask-image:linear-gradient(to_right,transparent_7%,black_70%)]">
              <Image
                src={`${directory}/${background}`}
                alt=""
                fill
                unoptimized
                loading={home ? "lazy" : "eager"}
                className="object-cover"
              />
            </div>
            <div className="relative">
              <InvitationPreview
                slug={slug}
                demoUrl={demoUrl}
                videoSrc={videoSrc}
                action={action}
                posterSrc={posterSrc}
                label={t(slug + ".preview")}
                eager={!home && index === 0}
              />
              <Image
                src={`${directory}/${ornament}`}
                width={640}
                height={205}
                alt=""
                unoptimized
                loading={home ? "lazy" : "eager"}
                className="pointer-events-none absolute top-[12%] -right-[40%] w-[57%] -rotate-[18deg] drop-shadow-[0_12px_8px_rgba(86,41,6,0.25)]"
              />
            </div>
          </div>
        </div>
      </section>
    );
  });
}
