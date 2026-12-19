import en from "@/messages/en.json";
import sv from "@/messages/sv.json";
import { COMPANY_METADATA, SITE_CONFIG } from "@/lib/constants";
import type { EntitySpec, PageSpec, SiteSpec } from "./build";

/**
 * Vinovardag (vinovardag.com) as an entity map. Quotes point at message keys
 * in messages/en.json and sv.json, the same text the pages show, so the map
 * follows copy edits. Entity ids are permanent.
 */

export type Locale = "en" | "sv";
type PageKey = "home" | "services" | "about" | "contact";

const BASE_URL = COMPANY_METADATA.url.replace(/\/$/, "");
const ROUTES = SITE_CONFIG.i18n.routes;
const MESSAGES = { en, sv };

/** The <title> each page renders: the layout adds " | Vinovardag" where the message lacks it. */
function title(locale: Locale, key: "homepage" | "services" | "about" | "contact") {
  const value = MESSAGES[locale].page[key].metadata.title;
  return value.endsWith("| Vinovardag") ? value : `${value} | Vinovardag`;
}

function page(route: keyof typeof ROUTES | null, key: "homepage" | "services" | "about" | "contact"): PageSpec<Locale> {
  const path = (locale: Locale) => (route ? `/${locale}/${ROUTES[route][locale]}` : `/${locale}`);
  return {
    en: { path: path("en"), title: title("en", key) },
    sv: { path: path("sv"), title: title("sv", key) },
  };
}

const faq = (item: number) => `component.faq.items.${item}.answer`;
const experience = (index: number) => `page.services.services.privateServices.service.${index}`;
const testimonial = (index: number) => `component.testimonials.items.${index}.quote`;
const servicesUrl = { en: `${BASE_URL}/en/${ROUTES.services.en}`, sv: `${BASE_URL}/sv/${ROUTES.services.sv}` };

function experienceTag(index: number) {
  const tag = (locale: Locale) => {
    const details = MESSAGES[locale].page.services.services.privateServices.service[index].details;
    return `${details.duration} · ${details.capacity}`;
  };
  return { en: tag("en"), sv: tag("sv") };
}

const entities: Array<EntitySpec<Locale, PageKey>> = [
  // ── Who and where ───────────────────────────────────────────────────────
  {
    id: "e_001",
    type: "Organization",
    schemaType: "LocalBusiness",
    group: "who",
    name: "Vinovardag",
    url: { en: `${BASE_URL}/en`, sv: `${BASE_URL}/sv` },
    sameAs: [COMPANY_METADATA.social.instagram],
    description: {
      en: "A sommelier-led wine and food experience business in Kiruna, Swedish Lapland, run by certified sommelier Hanna Karkea. It hosts private wine tastings, Arctic home dining and Swedish fika in the family's 1914 home in Old Kiruna, for private guests, travellers and companies.",
      sv: "Ett företag i Kiruna i svenska Lappland som erbjuder vin- och matupplevelser ledda av den certifierade sommeliern Hanna Karkea. Vinovardag ordnar privata vinprovningar, arktiska middagar och svensk fika i familjens hem från 1914 i Gamla Kiruna, för privatpersoner, resenärer och företag.",
    },
    chunks: [
      { page: "about", key: "page.about.hero.description", contentType: "definition" },
      { page: "home", key: faq(0) },
      { page: "contact", key: "page.contact.contact.info", line: 0, contentType: "statistic" },
    ],
    relations: [
      ["OFFERS", "e_010"],
      ["OFFERS", "e_011"],
      ["OFFERS", "e_012"],
      ["RELATES_TO", "e_003"],
      ["RELATES_TO", "e_005"],
      ["RELATES_TO", "e_020"],
      ["RELATES_TO", "e_021"],
      ["RELATES_TO", "e_022"],
      ["DESCRIBED_BY", "e_013"],
      ["DESCRIBED_BY", "e_014"],
      ["DESCRIBED_BY", "e_015"],
    ],
  },
  {
    id: "e_002",
    type: "Person",
    schemaType: "Person",
    group: "who",
    name: "Hanna Karkea",
    url: { en: `${BASE_URL}/en/${ROUTES.about.en}`, sv: `${BASE_URL}/sv/${ROUTES.about.sv}` },
    description: {
      en: "Vinovardag's host and certified sommelier, originally from Finnish Lapland and now based in Kiruna, Swedish Lapland. She graduated top of her class at the Scandinavian Wine Academy in Stockholm and holds WSET Level 3.",
      sv: "Vinovardags värd och certifierade sommelier, ursprungligen från finska Lappland och numera bosatt i Kiruna i svenska Lappland. Hon tog examen som bäst i sin klass vid Scandinavian Wine Academy i Stockholm och har WSET Level 3.",
    },
    chunks: [
      { page: "about", key: "page.about.hannaProfile.bio", line: 0, contentType: "definition" },
      { page: "about", key: "page.about.hannaProfile.bio", line: 2, sentences: 2 },
      { page: "about", key: "page.about.hannaProfile.bio", line: 3, sentences: 1 },
    ],
    relations: [
      ["AFFILIATED_WITH", "e_001"],
      ["AFFILIATED_WITH", "e_017"],
      ["RELATES_TO", "e_016"],
    ],
  },
  {
    id: "e_003",
    type: "Place",
    schemaType: "City",
    group: "who",
    name: { en: "Kiruna, Sweden", sv: "Kiruna" },
    sameAs: ["https://en.wikipedia.org/wiki/Kiruna"],
    description: {
      en: "The northernmost city in Swedish Lapland, 145 km north of the Arctic Circle, where Vinovardag is based.",
      sv: "Sveriges nordligaste stad i svenska Lappland, 145 km norr om polcirkeln, där Vinovardag finns.",
    },
    chunks: [{ page: "home", key: faq(6), sentences: 2 }],
  },
  {
    id: "e_004",
    type: "Place",
    schemaType: "Residence",
    group: "who",
    name: { en: "The family home in Old Kiruna", sv: "Familjens hem i Gamla Kiruna" },
    description: {
      en: "Vinovardag's venue: the host family's private home in Kiruna's historic Old Town, built in 1914 and recently renovated.",
      sv: "Vinovardags mötesplats: värdfamiljens privata hem i Kirunas historiska gamla stadsdel, byggt 1914 och nyligen renoverat.",
    },
    chunks: [
      { page: "services", key: "page.services.hero.description", line: 0 },
      { page: "home", key: faq(8), sentences: 1 },
    ],
    relations: [["PART_OF", "e_003"]],
  },
  {
    id: "e_005",
    type: "Organization",
    schemaType: "Organization",
    group: "who",
    name: "Outdoor North 67°",
    alternateName: ["Outdoor North 67"],
    description: {
      en: "The company named with Vinovardag in the site's copyright line.",
      sv: "Företaget som nämns tillsammans med Vinovardag i sajtens upphovsrättsrad.",
    },
    chunks: [{ page: "home", text: "Vinovardag & Outdoor North 67°" }],
  },

  // ── Experiences ─────────────────────────────────────────────────────────
  {
    id: "e_010",
    type: "Service",
    schemaType: "Service",
    group: "experiences",
    name: { en: "Nordic Wine Tasting: A Sommelier's Selection", sv: "Nordisk vinprovning: sommelierns urval" },
    tag: experienceTag(0),
    url: servicesUrl,
    description: {
      en: "A private, relaxed wine tasting led by the sommelier, focused on cool-climate and Nordic wines with light local snacks. About 1.5 hours for 2–8 guests, on request; alcohol-free alternatives available and can be arranged outdoors.",
      sv: "En privat, avslappnad vinprovning ledd av sommeliern, med fokus på viner från svalt klimat och nordiska smaker och lätta lokala tilltugg. Cirka 1,5 timmar för 2–8 gäster, på förfrågan; alkoholfria alternativ finns och den kan ordnas utomhus.",
    },
    chunks: [
      { page: "services", key: `${experience(0)}.description`, line: 0, contentType: "definition" },
      { page: "services", key: `${experience(0)}.description`, line: 1 },
      { page: "services", key: `${experience(0)}.details.duration`, contentType: "statistic" },
      { page: "home", key: faq(2) },
    ],
    relations: [
      ["PRODUCED_BY", "e_002"],
      ["REQUIRES", "e_004"],
    ],
  },
  {
    id: "e_011",
    type: "Service",
    schemaType: "Service",
    group: "experiences",
    name: { en: "Heartfelt Arctic Dining", sv: "Arktisk middag från hjärtat" },
    tag: experienceTag(1),
    url: servicesUrl,
    description: {
      en: "A seasonal home-cooked dinner at the family table, with vegetarian dishes and local staples such as reindeer stew or fresh catch; Swedish traditions like a crayfish party can be arranged on request. About 2.5 hours for 2–6 guests.",
      sv: "En säsongsbetonad hemlagad middag vid familjens bord, med vegetariska rätter och lokala klassiker som renskav eller färsk fångst; svenska traditioner som kräftskiva kan ordnas på förfrågan. Cirka 2,5 timmar för 2–6 gäster.",
    },
    chunks: [
      { page: "services", key: `${experience(1)}.description`, line: 0, contentType: "definition" },
      { page: "services", key: `${experience(1)}.description`, line: 1, sentences: 3 },
      { page: "services", key: `${experience(1)}.details.capacity`, contentType: "statistic" },
    ],
    relations: [["REQUIRES", "e_004"]],
  },
  {
    id: "e_012",
    type: "Service",
    schemaType: "Service",
    group: "experiences",
    name: { en: "Authentic Swedish Fika", sv: "Äkta svensk fika" },
    tag: experienceTag(2),
    url: servicesUrl,
    description: {
      en: "A Swedish coffee break in the family home with home-baked cinnamon buns and berry cakes, coffee or tea. About 1.5 hours for 2–8 guests.",
      sv: "En svensk fika i familjens hem med hembakade kanelbullar och bärkakor, kaffe eller te. Cirka 1,5 timmar för 2–8 gäster.",
    },
    chunks: [
      { page: "services", key: `${experience(2)}.description`, line: 0, contentType: "definition" },
      { page: "services", key: `${experience(2)}.description`, line: 1 },
    ],
    relations: [["REQUIRES", "e_004"]],
  },

  // ── Booking and terms ───────────────────────────────────────────────────
  {
    id: "e_013",
    type: "Concept",
    schemaType: "DefinedTerm",
    group: "terms",
    name: { en: "Booking", sv: "Bokning" },
    description: {
      en: "All experiences are private and arranged on request: get in touch by email at hello@vinovardag.com or through the contact form with the experience, preferred dates, number of guests and any dietary needs.",
      sv: "Alla upplevelser är privata och ordnas på förfrågan: hör av dig via e-post till hello@vinovardag.com eller via kontaktformuläret med upplevelse, önskade datum, antal gäster och eventuella kostbehov.",
    },
    chunks: [
      { page: "home", key: faq(1), contentType: "procedure" },
      { page: "services", key: `${experience(0)}.details.type` },
    ],
  },
  {
    id: "e_014",
    type: "Concept",
    schemaType: "DefinedTerm",
    group: "terms",
    name: { en: "Alcohol-free and dietary options", sv: "Alkoholfritt och specialkost" },
    description: {
      en: "Non-alcoholic alternatives are offered for every tasting and experience, the cooking includes vegetarian dishes, and allergies or dietary needs are catered for when mentioned in advance.",
      sv: "Alkoholfria alternativ finns till alla provningar och upplevelser, matlagningen innehåller vegetariska rätter och allergier eller kostbehov tas hänsyn till när de nämns i förväg.",
    },
    chunks: [
      { page: "home", key: faq(3), sentences: 2 },
      { page: "home", key: faq(4) },
    ],
  },
  {
    id: "e_015",
    type: "Concept",
    schemaType: "DefinedTerm",
    group: "terms",
    name: { en: "Customised experiences", sv: "Skräddarsydda upplevelser" },
    description: {
      en: "Most experiences can be tailored, including private tastings, corporate events and special culinary experiences.",
      sv: "De flesta upplevelser kan skräddarsys, även privata provningar, företagsevenemang och särskilda matupplevelser.",
    },
    chunks: [{ page: "home", key: faq(5) }],
  },

  // ── Credentials ─────────────────────────────────────────────────────────
  {
    id: "e_016",
    type: "Standard",
    schemaType: "EducationalOccupationalCredential",
    group: "credentials",
    name: "WSET Level 3",
    alternateName: ["WSET Level 3 Award in Wines"],
    sameAs: ["https://www.wsetglobal.com/"],
    description: {
      en: "A wine qualification from the Wine & Spirit Education Trust, held by Hanna Karkea.",
      sv: "En vinutbildning från Wine & Spirit Education Trust som Hanna Karkea har.",
    },
    chunks: [{ page: "about", key: "page.about.hannaProfile.bio", line: 2, from: { en: "Since then", sv: "Sedan" }, sentences: 1 }],
  },
  {
    id: "e_017",
    type: "Organization",
    schemaType: "EducationalOrganization",
    group: "credentials",
    name: "Scandinavian Wine Academy",
    description: {
      en: "The wine school in Stockholm where Hanna Karkea began her formal wine education and graduated top of her class.",
      sv: "Vinskolan i Stockholm där Hanna Karkea började sin formella vinutbildning och tog examen som bäst i sin klass.",
    },
    chunks: [{ page: "about", key: "page.about.hannaProfile.bio", line: 2, sentences: 1 }],
  },

  // ── Partners ────────────────────────────────────────────────────────────
  ...[
    { id: "e_020", name: "Lucky Ranch", url: "https://www.luckyranch.fi/", en: "A family-owned ranch in Finnish Lapland whose founder chose Hanna to select the wines for her wedding.", sv: "En familjeägd ranch i finska Lappland vars grundare lät Hanna välja vinerna till sitt bröllop." },
    { id: "e_021", name: "Niehku Mountain Villa", url: undefined, en: "A mountain lodge that works with Vinovardag for its guests.", sv: "En fjällodge som samarbetar med Vinovardag för sina gäster." },
    { id: "e_022", name: "Nordic Connect Travel", url: undefined, en: "A travel company that works with Hanna and Vinovardag for its guests.", sv: "En resebyrå som samarbetar med Hanna och Vinovardag för sina gäster." },
  ].map(
    (partner, index): EntitySpec<Locale, PageKey> => ({
      id: partner.id,
      type: "Organization",
      schemaType: "Organization",
      group: "partners",
      name: partner.name,
      ...(partner.url ? { url: partner.url, sameAs: [partner.url] } : {}),
      description: { en: partner.en, sv: partner.sv },
      chunks: [{ page: "home", key: testimonial(index), line: 0, sentences: 2 }],
    }),
  ),
];

export const SITE: SiteSpec<Locale, PageKey> = {
  publisher: COMPANY_METADATA.name,
  baseUrl: BASE_URL,
  locales: ["en", "sv"],
  messages: MESSAGES,
  pages: {
    home: page(null, "homepage"),
    services: page("services", "services"),
    about: page("about", "about"),
    contact: page("contact", "contact"),
  },
  groups: [
    { id: "who", title: { en: "Who and where", sv: "Vem och var" } },
    { id: "experiences", title: { en: "Experiences", sv: "Upplevelser" } },
    { id: "terms", title: { en: "Booking and options", sv: "Bokning och alternativ" } },
    { id: "credentials", title: { en: "Credentials", sv: "Utbildning" } },
    { id: "partners", title: { en: "Partners and clients", sv: "Partner och kunder" } },
  ],
  entities,
};

export const ENTITYMAP_PATHS: Record<Locale, { html: string; json: string }> = {
  en: { html: "/entitymap.html", json: "/entitymap.json" },
  sv: { html: "/entitymap-sv.html", json: "/entitymap-sv.json" },
};

export const entityMapUrl = (locale: Locale, kind: "html" | "json") =>
  `${BASE_URL}${ENTITYMAP_PATHS[locale][kind]}`;
