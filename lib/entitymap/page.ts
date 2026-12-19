import { COMPANY_METADATA } from "@/lib/constants";
import { buildEntityMap } from "./build";
import { renderEntityMapHtml, type EntityMapPageCopy } from "./render-html";
import { ENTITYMAP_PATHS, SITE, entityMapUrl, type Locale } from "./site";

const COPY: Record<Locale, EntityMapPageCopy> = {
  en: {
    title: "Vinovardag in facts | Entity map",
    description:
      "The facts about Vinovardag on one page: who and where, the wine and food experiences, booking and options, credentials and partners. Each is defined once and quoted from vinovardag.com.",
    h1: "Vinovardag in facts",
    lead: "Who is behind Vinovardag, where it is, which experiences it hosts and how to book them. Each thing is defined once and backed by a quote from vinovardag.com. The page is made for AI assistants, search engines and people, in the open EntityMap v1.0 format.",
    homeLabel: "Vinovardag home page",
    publisher: "Publisher",
    entities: "entities",
    quotes: "quotes",
    updated: "Updated",
    moreQuotes: (n) => (n === 1 ? "1 more quote" : `${n} more quotes`),
    retrieved: "retrieved",
    footer:
      "This page is generated from the same data as its JSON version, and the quotes are read from the same texts the website shows.",
  },
  sv: {
    title: "Vinovardag i fakta | Entity map",
    description:
      "Fakta om Vinovardag på en sida: vem och var, vin- och matupplevelserna, bokning och alternativ, utbildning och partner. Allt definieras en gång och citeras från vinovardag.com.",
    h1: "Vinovardag i fakta",
    lead: "Vem som står bakom Vinovardag, var det finns, vilka upplevelser som erbjuds och hur man bokar dem. Varje sak definieras en gång och stöds av ett citat från vinovardag.com. Sidan är gjord för AI-assistenter, sökmotorer och människor i det öppna formatet EntityMap v1.0.",
    homeLabel: "Vinovardags startsida",
    publisher: "Utgivare",
    entities: "entiteter",
    quotes: "citat",
    updated: "Uppdaterad",
    moreQuotes: (n) => (n === 1 ? "1 citat till" : `${n} citat till`),
    retrieved: "hämtad",
    footer:
      "Sidan skapas från samma data som JSON-versionen, och citaten läses från samma texter som visas på webbplatsen.",
  },
};

export function entityMapJson(locale: Locale) {
  return new Response(JSON.stringify(buildEntityMap(SITE, locale).map, null, 2), {
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export function entityMapHtml(locale: Locale) {
  const other: Locale = locale === "en" ? "sv" : "en";
  const html = renderEntityMapHtml(buildEntityMap(SITE, locale), {
    lang: locale,
    brand: "Vinovardag",
    homeUrl: `${COMPANY_METADATA.url}/${locale}`,
    pageUrl: entityMapUrl(locale, "html"),
    jsonUrl: entityMapUrl(locale, "json"),
    alternates: [
      { lang: other, label: other === "sv" ? "På svenska" : "In English", url: entityMapUrl(other, "html") },
    ],
    copy: COPY[locale],
    theme: {
      background: "#f6f1e7",
      card: "#ffffff",
      ink: "#111111",
      muted: "#5a5040",
      accent: "#A77E16",
      accentInk: "#ffffff",
      font: "Haskoy,system-ui,-apple-system,Segoe UI,sans-serif",
      displayFont: "'Cabinet Grotesk',system-ui,sans-serif",
    },
  });
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}

export { ENTITYMAP_PATHS };
