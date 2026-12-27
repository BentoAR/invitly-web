"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { analytics } from "@/utils/analytics";

type Props = {
  posterSrc: string;
  label: string;
  slug: string;
  demoUrl: string;
  videoSrc: string;
  action: string;
  eager: boolean;
};

export default function InvitationPreview({ posterSrc, label, slug, demoUrl, videoSrc, action, eager }: Props) {
  const t = useTranslations("Bespoke");
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (!visible || reduced.matches || pausedByUser.current) {
        player.pause();
      } else {
        void player.play().catch(() => {});
      }
    };

    // La home tiene varias pantallas antes de llegar al ejemplo.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && player.getAttribute("poster") !== posterSrc) player.poster = posterSrc;
      sync();
    });
    observer.observe(player);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
      player.pause();
    };
  }, [posterSrc]);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;
    pausedByUser.current = !player.paused;
    if (pausedByUser.current) player.pause();
    else void player.play().catch(() => {});
  }

  return (
    <div className="relative w-[min(50vw,clamp(140px,23svh,235px))] rounded-[14%/6.7%] bg-[#211e1b] p-[6px] shadow-[0_24px_46px_-12px_#50250866,0_5px_10px_#34180844,inset_0_0_0_2px_#937e6b,inset_0_0_0_3px_#f8e1c4] md:w-[min(28vw,clamp(220px,33svh,312px))] md:p-2">
      <a
        className="block rounded-[12%/5.7%] focus-visible:outline-2 focus-visible:outline-offset-8"
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={action + " · " + label}
        onClick={() => analytics.templateDemoClicked(slug, "custom")}
      >
        <video
          ref={video}
          src={videoSrc}
          poster={eager ? posterSrc : undefined}
          width={390}
          height={844}
          className="block aspect-[390/844] w-full rounded-[12%/5.7%] bg-[#f1dfbd] object-cover"
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      </a>
      {!failed && (
        <button
          type="button"
          aria-label={playing ? t("pause") : t("play")}
          onClick={togglePlayback}
          className="absolute -right-14 bottom-3 grid size-11 cursor-pointer place-items-center rounded-full border border-[#63341d]/25 bg-[#fffaf0]/95 text-[#5a2920] shadow-sm transition-colors hover:bg-white focus-visible:outline-2"
        >
          {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
        </button>
      )}
    </div>
  );
}
