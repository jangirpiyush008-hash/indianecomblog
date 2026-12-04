import { siteConfig } from "@/config/site";
import { ALL_COUNTRIES, urls } from "@/config/countries";
import { articlesFor } from "@/lib/content";

export const revalidate = 3600;

/**
 * /llms.txt — a plain-text map of the site for AI answer engines (GEO).
 * Lists each edition's main sections and its latest articles with a one-line summary,
 * so assistants can find and cite the right page. Generated from the same content as the site.
 */
export function GET() {
  const o = siteConfig.url;
  const lines: string[] = [
    "# TrendNations",
    "",
    "> Independent explainers on what's trending in 10 countries: technology, AI tools, money, shopping, lifestyle, entertainment and travel. Every article lists its sources, the date facts and prices were checked, and how the information was gathered. Product guides compare published specs, store prices and named buyer ratings; we say when we have not tested a product.",
    "",
    "Full answers (key takeaways, FAQs and sources): " + `${o}/llms-full.txt`,
    "",
    "Editorial standards: " + `${o}/editorial-policy` + " · Corrections: " + `${o}/corrections-policy` + " · Affiliate disclosure: " + `${o}/affiliate-disclosure`,
    "",
  ];
  for (const c of ALL_COUNTRIES) {
    const arts = [...articlesFor(c.code)].sort(
      (a, b) => +new Date(b.updatedAt ?? b.publishedAt) - +new Date(a.updatedAt ?? a.publishedAt)
    );
    lines.push(`## ${c.name} edition (${c.lang})`, "");
    lines.push(`- [Home](${o}${urls.home(c.code)})`);
    lines.push(`- [Shopping](${o}${urls.section(c.code, "shopping")})`);
    lines.push(`- [Deals](${o}${urls.section(c.code, "deals")})`);
    lines.push(`- [Buying guides](${o}${urls.section(c.code, "guides")})`);
    for (const a of arts.slice(0, 40)) {
      lines.push(`- [${a.title}](${o}${a.url}): ${a.excerpt.replace(/\s+/g, " ").trim()}`);
    }
    lines.push("");
  }
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
