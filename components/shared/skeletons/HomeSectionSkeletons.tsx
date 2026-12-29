import { Container } from "@/components/shared/Container";
import { InvitationsListSkeleton } from "./InvitationsListSkeleton";

export function HowItWorksSkeleton() {
  return <div className="h-screen bg-[#0a0a0f]" />;
}

export function TemplatesSectionSkeleton() {
  return (
    <div aria-hidden="true" className="bg-white py-20 md:py-24">
      <Container>
        <div className="mx-auto mb-12 max-w-3xl md:mb-16">
          <div className="mx-auto h-20 w-3/4 rounded-xl bg-[#200041]/[0.07] md:h-28" />
          <div className="mx-auto mt-5 h-12 w-4/5 rounded-xl bg-[#200041]/[0.05]" />
        </div>
        <InvitationsListSkeleton />
        <div className="mx-auto mt-16 h-12 w-52 rounded-full bg-[#200041]/[0.07]" />
      </Container>
    </div>
  );
}

export function TestimonialsSkeleton() {
  return <div className="h-screen" style={{ backgroundColor: "#fff8f0" }} />;
}

export function PricingSkeleton() {
  return <div className="min-h-[800px] bg-background" />;
}

export function BannerSkeleton() {
  return <div className="h-64 bg-background" />;
}

export function FAQSkeleton() {
  return <div className="min-h-[600px] bg-background" />;
}

export function CtaSkeleton() {
  return <div className="min-h-[400px] bg-background" />;
}
