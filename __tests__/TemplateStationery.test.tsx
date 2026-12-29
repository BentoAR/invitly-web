import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TemplateStationery } from "@/components/features/templates/TemplateStationery";
import { getTemplateDetail, TEMPLATE_DETAIL_SLUGS } from "@/src/content/templateDetails";
import messages from "@/messages/es/templates.json";
import { trackMixpanel } from "@/utils/mixpanel";

jest.mock("@/utils/mixpanel", () => ({ trackMixpanel: jest.fn() }));

jest.mock("next-intl", () => ({
  useTranslations: () => (key: keyof typeof messages.Templates.stationery, values?: Record<string, string>) =>
    messages.Templates.stationery[key].replace(/\{(\w+)\}/g, (_, name) => values?.[name] ?? ""),
}));

const previews = "https://invitation-bucket-aws.s3.us-east-2.amazonaws.com/templates-preview/stationery";

it.each(TEMPLATE_DETAIL_SLUGS)("usa las tres muestras públicas de S3 para %s", (slug) => {
  const { container } = render(<TemplateStationery slug={slug} name={slug} plate="#ECE8DF" />);
  const sources = Array.from(container.querySelectorAll("img"), (img) => img.src);
  expect(sources).toEqual([
    `${previews}/${slug}/table.webp`,
    `${previews}/${slug}/place.webp`,
    `${previews}/${slug}/thanks.webp`,
  ]);
});

it("incluye Olivo y Corona y descarta claves ajenas al catálogo", () => {
  expect(getTemplateDetail("olivo")).toBeTruthy();
  expect(getTemplateDetail("jardin-de-epoca")).toBeTruthy();
  expect(getTemplateDetail("constructor")).toBeNull();
});

it.each([
  ["Cartel de mesa", "table_cards"],
  ["Tarjeta de lugar", "place_cards"],
  ["Etiqueta de agradecimiento", "thank_you_tags"],
])("registra sólo en Mixpanel cada apertura de %s", async (label, resource) => {
  jest.mocked(trackMixpanel).mockClear();
  const user = userEvent.setup();
  render(<TemplateStationery slug="jardin-de-epoca" name="Corona" plate="#ECE8DF" />);
  const trigger = screen.getByRole("button", { name: new RegExp(`Ampliar ${label}`) });
  await user.hover(trigger);
  expect(trackMixpanel).not.toHaveBeenCalled();

  await user.click(trigger);
  const payload = { template_name: "jardin-de-epoca", resource };
  expect(trackMixpanel).toHaveBeenCalledWith("Print Preview Opened", payload);
  await user.click(screen.getByRole("button", { name: "Cerrar vista previa" }));
  expect(trackMixpanel).toHaveBeenCalledTimes(1);
  await user.keyboard("{Enter}");
  expect(screen.getByRole("dialog", { name: label })).toBeVisible();
  await user.keyboard("{Escape}");
  expect(trackMixpanel).toHaveBeenCalledTimes(2);
  expect(trackMixpanel).toHaveBeenLastCalledWith("Print Preview Opened", payload);
  expect(window.dataLayer).toBeUndefined();
  expect(window.bentoMetaQueue).toBeUndefined();
});

it("amplía la pieza elegida y devuelve el foco al cerrar con Escape", async () => {
  const user = userEvent.setup();
  render(<TemplateStationery slug="jardin-de-epoca" name="Corona" plate="#ECE8DF" />);

  const section = screen.getByRole("region", { name: "Corona para imprimir" });
  expect(section).toHaveAttribute("id", "para-imprimir");
  expect(section.querySelector("#papeleria")).toHaveAttribute("aria-hidden", "true");
  expect(within(section).getByText("En todos los planes pagos")).toBeVisible();
  expect(within(section).getAllByRole("button")).toHaveLength(3);
  const trigger = within(section).getByRole("button", { name: /Ampliar Tarjeta de lugar/ });
  await user.click(trigger);

  const dialog = screen.getByRole("dialog", { name: "Tarjeta de lugar" });
  expect(dialog).toHaveAccessibleDescription("Corona · 9 × 5 cm");
  expect(within(dialog).getByRole("img")).toHaveAttribute("src", `${previews}/jardin-de-epoca/place.webp`);
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});
