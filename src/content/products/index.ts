import type { Product } from "@/types/content";
import type { CountryCode } from "@/config/countries";
import { products as inProducts } from "./in";
import { toolsFor } from "./tools";
import { usRetail, gbRetail, caRetail, auRetail, aeRetail, saRetail, deRetail, frRetail, brRetail } from "./retail";
import { usRetail2, gbRetail2, caRetail2, auRetail2, aeRetail2, saRetail2, deRetail2, frRetail2, brRetail2 } from "./retail-2";
import { usCuelinks, gbCuelinks, caCuelinks, auCuelinks, aeCuelinks, saCuelinks, deCuelinks, frCuelinks, brCuelinks } from "./retail-cuelinks";

/**
 * Products keyed by edition. India uses tested affiliate links; other editions
 * link to the brand's own store (plain retailer links) until an affiliate
 * programme is approved. Every product is real and priced from the store — no placeholders.
 */
export const PRODUCTS: Record<CountryCode, Product[]> = {
  in: [...inProducts, ...toolsFor("in")], us: [...usRetail, ...usRetail2, ...usCuelinks, ...toolsFor("us")], gb: [...gbRetail, ...gbRetail2, ...gbCuelinks, ...toolsFor("gb")], ca: [...caRetail, ...caRetail2, ...caCuelinks], au: [...auRetail, ...auRetail2, ...auCuelinks], ae: [...aeRetail, ...aeRetail2, ...aeCuelinks], sa: [...saRetail, ...saRetail2, ...saCuelinks], de: [...deRetail, ...deRetail2, ...deCuelinks], fr: [...frRetail, ...frRetail2, ...frCuelinks], br: [...brRetail, ...brRetail2, ...brCuelinks],
};

for (const [code, list] of Object.entries(PRODUCTS)) {
  for (const p of list) {
    if (p.country !== code) throw new Error(`Product ${p.slug} has country ${p.country} but is registered under ${code}`);
  }
}
