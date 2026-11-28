import Image from "next/image";
import { Play, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const poster = "/videos/acreditacion-qr-16x9-poster.jpg";
const video = "/videos/acreditacion-qr-16x9.mp4";

export function AccreditationDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label="Ver demo de Acreditación QR"
          className="group relative isolate block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffa459]"
        >
          <Image
            src={poster}
            alt=""
            fill
            sizes="(min-width: 1024px) 46vw, 90vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.025]"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute bottom-3 left-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-3.5 text-sm font-semibold text-neutral-950 shadow-lg transition-colors group-hover:bg-[#ffa459] sm:bottom-5 sm:left-5">
            <Play size={15} fill="currentColor" aria-hidden="true" />
            Ver demo
            <span className="border-l border-black/15 pl-2 text-xs tabular-nums text-neutral-600">0:50</span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        showCloseButton={false}
        className="gap-0 overflow-hidden rounded-2xl border-white/15 bg-neutral-950 p-0 text-white sm:max-w-4xl"
      >
        <div className="flex items-center justify-between gap-4 px-4 py-2">
          <DialogTitle>Demo de Acreditación QR</DialogTitle>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="Cerrar demo"
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#ffa459]"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </DialogClose>
        </div>
        <video
          aria-label="Video de Acreditación QR para eventos corporativos"
          className="block aspect-video max-h-[calc(100dvh-5rem)] w-full bg-black object-contain"
          autoPlay
          controls
          playsInline
          poster={poster}
          width={1920}
          height={1080}
        >
          <source src={video} type="video/mp4" />
        </video>
      </DialogContent>
    </Dialog>
  );
}
