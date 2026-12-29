import { fireEvent, render, screen } from "@testing-library/react";
import { useLocale } from "next-intl";
import PricingClient from "@/components/features/home/PricingClient";
import { analytics } from "@/utils/analytics";
import es from "@/messages/es/home.json";
import en from "@/messages/en/home.json";

jest.mock("next-intl", () => ({
  useLocale: jest.fn(),
  useTranslations: () => {
    const corporate = (useLocale() === "en" ? en : es).Pricing.corporate;
    return Object.assign((key: keyof typeof corporate) => corporate[key], { raw: () => corporate.features });
  },
}));

jest.mock("@/utils/analytics", () => ({
  analytics: { planSelected: jest.fn(), pricingSectionViewed: jest.fn() },
}));

it.each([
  ["es", es.Pricing, "Carteles de mesa, tarjetas y etiquetas para imprimir"],
  ["en", en.Pricing, "Printable table signs, place cards and tags"],
] as const)("en %s incluye los impresos en Digital y Corporativo sin repetirlos en los planes que heredan Digital", (locale, pricing, label) => {
  jest.mocked(useLocale).mockReturnValue(locale);
  render(<PricingClient {...pricing} />);

  expect(pricing.plans.find((plan) => plan.code === "DIGITAL")?.features)
    .toContainEqual({ label, included: true });
  expect(pricing.corporate.features).toContain(label);
  expect(screen.getAllByText(label)).toHaveLength(2);
});

it.each([
  ["es", es.Pricing, "Ver trabajos a medida"],
  ["en", en.Pricing, "View custom work"],
] as const)("en %s solo A Medida abre el portfolio y registra la selección", (locale, pricing, cta) => {
  jest.mocked(useLocale).mockReturnValue(locale);
  render(<PricingClient {...pricing} />);

  const link = screen.getByRole("link", { name: cta });
  expect(link).toHaveAttribute("href", `/${locale}/a-medida`);
  const catalogLinks = screen.getAllByRole("link", { name: pricing.plans[0].cta });
  expect(catalogLinks).toHaveLength(2);
  catalogLinks.forEach((item) => expect(item).toHaveAttribute("href", `/${locale}/templates`));

  link.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(link);
  expect(analytics.planSelected).toHaveBeenCalledWith(
    pricing.plans.find((plan) => plan.code === "CUSTOMIZED")?.name,
    "CUSTOMIZED"
  );
});
