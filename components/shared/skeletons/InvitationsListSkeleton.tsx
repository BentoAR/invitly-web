import { HOME_PREVIEW_COUNT } from "@/src/config/templates";

/** Espeja el formato de InvitationsList para evitar saltos de layout. */
export function InvitationsListSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-7xl gap-5 overflow-hidden sm:flex-wrap sm:justify-center"
    >
      {Array.from({ length: HOME_PREVIEW_COUNT }, (_, index) => (
        <div
          key={index}
          className="w-[calc((100%-3.2px)/1.16)] shrink-0 motion-safe:animate-pulse sm:w-[calc(50%-0.625rem)] sm:max-w-sm lg:w-[calc(25%-0.9375rem)]"
        >
          <div className="aspect-[3/4] rounded-2xl bg-[#200041]/[0.07]" />
          <div className="mt-5 space-y-2 px-1">
            <div className="h-3 w-16 rounded bg-[#200041]/[0.07]" />
            <div className="h-6 w-32 rounded bg-[#200041]/[0.07]" />
            <div className="mt-4 h-11 w-full rounded-full bg-[#200041]/[0.05]" />
            <div className="mx-auto h-11 w-20 rounded bg-[#200041]/[0.05]" />
          </div>
        </div>
      ))}
    </div>
  );
}
