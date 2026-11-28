"use client";

import type { ReactNode } from "react";
import { analytics } from "@/utils/analytics";

const number = "541157572713";
const defaultMessage = "Hola, organizo eventos y quiero conversar sobre una invitación digital para un cliente.";

export function AgencyContactCta({
  children,
  className,
  location,
  message = defaultMessage,
}: {
  children: ReactNode;
  className: string;
  location: string;
  message?: string;
}) {
  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => analytics.whatsappClicked(location)}
    >
      {children}
    </a>
  );
}
