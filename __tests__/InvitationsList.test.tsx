import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { InvitationsList } from "@/components/features/templates/InvitationsList";
import { TemplatesGrid } from "@/components/features/templates/TemplatesGrid";
import { getTemplates } from "@/services/templates";
import type { Template } from "@/utils/types";

jest.mock("@/services/templates", () => ({ getTemplates: jest.fn() }));
jest.mock("@/hooks/useCategories", () => ({ useCategories: () => ({ data: [] }) }));
jest.mock("@/utils/analytics", () => ({ analytics: {} }));
jest.mock("next-intl", () => ({
  useLocale: () => "es",
  useTranslations: () => (key: string) => key,
}));
jest.mock("swiper/css", () => ({}));
jest.mock("swiper/react", () => ({ Swiper: "div", SwiperSlide: "div" }));

const templates: Template[] = ["Zeta", "Beta", "Omega", "Alfa", "Autumn"].map((name, index) => ({
  id: String(index),
  name: name.toLowerCase(),
  display_name: name,
  priority: index,
  category: null,
  preview_url: null,
}));

function renderList(content = <InvitationsList />, cached?: Template[]) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  if (cached) client.setQueryData(["templates", []], cached);
  return render(<QueryClientProvider client={client}>{content}</QueryClientProvider>);
}

beforeEach(() => {
  jest.mocked(getTemplates).mockReset();
});

it.each([1, 3, 4, 5])("respeta el orden de la API y muestra hasta cuatro de %i", async (count) => {
  const data = templates.slice(0, count);
  jest.mocked(getTemplates).mockResolvedValue(data);
  renderList();

  const cards = await screen.findAllByRole("article");
  const names = cards.map((card) => within(card).getByRole("heading").textContent);
  expect(names).toEqual(["Zeta", "Beta", "Omega", "Alfa"].slice(0, count));
  expect(screen.getByRole("link", { name: "seeAllCta" })).toHaveAttribute("href", "/es/templates");
});

it("revalida incluso una lista recién hidratada y deja el catálogo completo en el orden nuevo", async () => {
  jest.mocked(getTemplates).mockResolvedValue(templates);
  renderList(<TemplatesGrid />, [templates[4]]);

  await screen.findByRole("heading", { name: "Zeta" });
  expect(screen.getAllByRole("heading").map((node) => node.textContent)).toEqual([
    "Zeta", "Beta", "Omega", "Alfa", "Autumn",
  ]);
});

it("mantiene el acceso al catálogo vacío sin inventar tarjetas", async () => {
  jest.mocked(getTemplates).mockResolvedValue([]);
  renderList();

  expect(await screen.findByText("empty")).toBeInTheDocument();
  expect(screen.queryAllByRole("article")).toHaveLength(0);
  expect(screen.getByRole("link", { name: "seeAllCta" })).toHaveAttribute("href", "/es/templates");
});

it("permite reintentar tras un error sin mostrar ejemplos fijos", async () => {
  jest.mocked(getTemplates).mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce([templates[1]]);
  renderList();

  const retry = await screen.findByRole("button", { name: "retry" });
  expect(screen.queryAllByRole("article")).toHaveLength(0);
  expect(screen.getByRole("link", { name: "seeAllCta" })).toBeInTheDocument();
  fireEvent.click(retry);
  expect(await screen.findByRole("heading", { name: "Beta" })).toBeInTheDocument();
});
