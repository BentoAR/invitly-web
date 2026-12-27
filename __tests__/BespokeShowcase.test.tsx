import { renderToStaticMarkup } from "react-dom/server";
import Showcase from "@/components/features/bespoke/Showcase";

jest.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
jest.mock("@/utils/analytics", () => ({ analytics: {} }));

const originalUrl = process.env.HECHIZO_PORTFOLIO_DEMO_URL;
const video = "https://invitation-bucket-aws.s3.us-east-2.amazonaws.com/media/videos/portfolio/hechizo/preview-a9a51f59.mp4";
const poster = "/a-medida/hechizo/poster.webp?v=3";
const localDemo = "http://localhost:5196/demo/hechizo?embed=1";
const portfolioDemo = "https://example.org/portfolio/hechizo";

afterEach(() => {
  if (originalUrl === undefined) delete process.env.HECHIZO_PORTFOLIO_DEMO_URL;
  else process.env.HECHIZO_PORTFOLIO_DEMO_URL = originalUrl;
});

it.each([
  [undefined, video, "watchVideo"],
  ["", video, "watchVideo"],
  ["invalid", video, "watchVideo"],
  ["http://example.org/hechizo", video, "watchVideo"],
  [localDemo, localDemo, "explore"],
  [portfolioDemo, portfolioDemo, "explore"],
] as const)("solo expone el material del portfolio al configurar %s", async (value, href, action) => {
  if (value === undefined) delete process.env.HECHIZO_PORTFOLIO_DEMO_URL;
  else process.env.HECHIZO_PORTFOLIO_DEMO_URL = value;

  for (const home of [true, false]) {
    const content = await Showcase({ locale: "es", home });
    const html = renderToStaticMarkup(<>{content}</>);
    const root = new DOMParser().parseFromString(html, "text/html");
    const player = root.querySelector("video");
    const phone = player?.closest("a");
    const cta = root.querySelector("a");

    expect(player?.getAttribute("src")).toBe(video);
    expect(player?.getAttribute("poster")).toBe(home ? null : poster);
    expect(phone?.getAttribute("href")).toBe(href);
    expect(phone?.getAttribute("aria-label")).toContain(action);
    expect(cta?.getAttribute("href")).toBe(home ? "/es/a-medida" : href);
    expect(cta?.textContent).toContain(home ? "seeProject" : action);
    expect(html).not.toContain("inv.bento.com.ar/demo/hechizo");
  }
});
