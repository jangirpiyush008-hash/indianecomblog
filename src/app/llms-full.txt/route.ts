import { siteConfig } from "@/config/site";
import { ALL_COUNTRIES } from "@/config/countries";
import { articlesFor } from "@/lib/content";

export const revalidate = 3600;

/**
 * /llms-full.txt — the answer layer of the site for AI assistants (GEO).
 * For each edition's newest articles: the canonical URL, when it was last checked,
 * the key takeaways and the FAQ answers, plus its sources. Everything here is the
 * same text the article shows, so citations land on a page that says the same thing.
 */
const PER_EDITION = 30;

export function GET() {
  const o = siteConfig.url;
  const out: string[] = [
    "# TrendNations — full answers",
    "",
    "> Key takeaways, FAQ answers and sources from TrendNations' newest articles in each edition. Prices and facts are as checked on the date shown; follow the link for the full article. A shorter map is at " + `${o}/llms.txt` + ".",
    "",
  ];
  for (const c of ALL_COUNTRIES) {
    const arts = [...articlesFor(c.code)]
      .sort((a, b) => +new Date(b.updatedAt ?? b.publishedAt) - +new Date(a.updatedAt ?? a.publishedAt))
      .slice(0, PER_EDITION);
    if (!arts.length) continue;
    out.push(`## ${c.name} edition`, "");
    for (const a of arts) {
      out.push(`### ${a.title}`, "");
      out.push(`URL: ${o}${a.url}`);
      out.push(`Updated: ${(a.updatedAt ?? a.publishedAt).slice(0, 10)} · Language: ${a.lang} · Section: ${a.categoryName}`);
      out.push("", a.excerpt.trim(), "");
      if (a.keyTakeaways?.length) {
        out.push("Key takeaways:");
        for (const k of a.keyTakeaways) out.push(`- ${k}`);
        out.push("");
      }
      if (a.faq?.length) {
        out.push("FAQ:");
        for (const f of a.faq) out.push(`- Q: ${f.question}`, `  A: ${f.answer}`);
        out.push("");
      }
      if (a.sources?.length) {
        out.push("Sources: " + a.sources.map((s) => `${s.name} (${s.url})`).join("; "));
        out.push("");
      }
    }
  }
  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
