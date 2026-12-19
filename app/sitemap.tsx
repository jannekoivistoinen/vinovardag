import { execSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { COMPANY_METADATA } from "@/lib/constants";
import { routing } from "@/i18n/routing";
import { entityMapUrl } from "@/lib/entitymap/site";

type PathConfig = {
  en: string;
  sv: string;
};

type Pathnames = {
  [key: string]: PathConfig;
};

const ROUTE_SOURCES: Record<string, string[]> = {
  "": ["app/[locale]/page.tsx", "components/pages/HomePage.tsx"],
  "/services": [
    "app/[locale]/services/page.tsx",
    "components/pages/ServicesPage.tsx",
  ],
  "/about": [
    "app/[locale]/about/page.tsx",
    "components/pages/AboutPage.tsx",
  ],
  "/contact": [
    "app/[locale]/contact/page.tsx",
    "components/pages/ContactPage.tsx",
  ],
};

function getLastMod(files: string[]): string | undefined {
  try {
    const iso = execSync(
      `git log -1 --format=%cI -- ${files.map((f) => `"${f}"`).join(" ")}`,
      {
        cwd: process.cwd(),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      },
    ).trim();
    return iso || undefined;
  } catch {
    return undefined;
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const { url } = COMPANY_METADATA;
  const baseUrl = url.endsWith("/") ? url.slice(0, -1) : url;

  const pathnames = routing.pathnames as Pathnames;
  const paths = Object.keys(pathnames).filter((path) => ROUTE_SOURCES[path]);

  const homeLastMod = getLastMod(ROUTE_SOURCES[""]);

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en`,
      lastModified: homeLastMod,
      alternates: {
        languages: {
          en: `${baseUrl}/en`,
          sv: `${baseUrl}/sv`,
          "x-default": `${baseUrl}/en`,
        },
      },
    },
    {
      url: `${baseUrl}/sv`,
      lastModified: homeLastMod,
      alternates: {
        languages: {
          en: `${baseUrl}/en`,
          sv: `${baseUrl}/sv`,
          "x-default": `${baseUrl}/en`,
        },
      },
    },
  ];

  paths.forEach((path) => {
    const englishUrl = `${baseUrl}/en${pathnames[path].en}`;
    const swedishUrl = `${baseUrl}/sv${pathnames[path].sv}`;
    const lastModified = getLastMod(ROUTE_SOURCES[path]);

    entries.push({
      url: englishUrl,
      lastModified,
      alternates: {
        languages: {
          en: englishUrl,
          sv: swedishUrl,
          "x-default": englishUrl,
        },
      },
    });

    entries.push({
      url: swedishUrl,
      lastModified,
      alternates: {
        languages: {
          en: englishUrl,
          sv: swedishUrl,
          "x-default": englishUrl,
        },
      },
    });
  });

  // Entity maps: the site's facts with source quotes (EntityMap v1.0)
  for (const locale of ["en", "sv"] as const) {
    entries.push({
      url: entityMapUrl(locale, "html"),
      lastModified: homeLastMod,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: { en: entityMapUrl("en", "html"), sv: entityMapUrl("sv", "html") },
      },
    });
  }

  return entries;
}
