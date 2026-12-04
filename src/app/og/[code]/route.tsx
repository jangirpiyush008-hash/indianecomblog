import { ImageResponse } from "next/og";
import { isCountryCode, COUNTRIES } from "@/config/countries";

/**
 * Share/preview image for edition homes, section and tag pages (1200×630 PNG).
 * Articles use their own hero image; this fills the gap for everything else so links
 * shared on X/Facebook and cited by AI answer engines get a branded card.
 *   /og/in?t=Shopping%20guides%20for%20India
 */
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const country = isCountryCode(code) ? COUNTRIES[code] : null;
  const raw = new URL(req.url).searchParams.get("t") ?? "What's trending, explained";
  const title = raw.replace(/\s*\|\s*TrendNations.*$/, "").slice(0, 110);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111111", color: "#f6f1e8", padding: "64px 72px" }}>
        <div style={{ display: "flex", alignItems: "center", fontSize: 30, letterSpacing: 2 }}>
          <div style={{ width: 18, height: 18, background: "#d4502c", marginRight: 18 }} />
          <span style={{ fontWeight: 700 }}>TrendNations</span>
          {country ? <span style={{ marginLeft: 16, color: "#d4502c" }}>{country.name.toUpperCase()}</span> : null}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 60 ? 60 : 76, fontWeight: 700, lineHeight: 1.1, maxWidth: 1050 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#bdb6aa" }}>
          <span>What's trending, explained — with sources and dates</span>
          <span>trendnations.com</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } }
  );
}
