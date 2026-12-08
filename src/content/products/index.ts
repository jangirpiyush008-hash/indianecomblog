import type { Product } from "@/types/content";
import type { CountryCode } from "@/config/countries";
import { products as inProducts } from "./in";
import { toolsFor } from "./tools";
import { usRetail, gbRetail, caRetail, auRetail, aeRetail, saRetail, deRetail, frRetail, brRetail } from "./retail";
import { usRetail2, gbRetail2, caRetail2, auRetail2, aeRetail2, saRetail2, deRetail2, frRetail2, brRetail2 } from "./retail-2";

/**
 * Products keyed by edition. India uses tested affiliate links; other editions
 * link to the brand's own store (plain retailer links) until an affiliate
 * programme is approved. Every product is real and priced from the store — no placeholders.
 */
export const PRODUCTS: Record<CountryCode, Product[]> = {
  in: [...inProducts, ...toolsFor("in")], us: [...usRetail, ...usRetail2, ...toolsFor("us")], gb: [...gbRetail, ...gbRetail2, ...toolsFor("gb")], ca: [...caRetail, ...caRetail2], au: [...auRetail, ...auRetail2], ae: [...aeRetail, ...aeRetail2], sa: [...saRetail, ...saRetail2], de: [...deRetail, ...deRetail2], fr: [...frRetail, ...frRetail2], br: [...brRetail, ...brRetail2],
};

for (const [code, list] of Object.entries(PRODUCTS)) {
  for (const p of list) {
    if (p.country !== code) throw new Error(`Product ${p.slug} has country ${p.country} but is registered under ${code}`);
  }
}
