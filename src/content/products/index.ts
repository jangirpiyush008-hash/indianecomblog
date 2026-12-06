import type { Product } from "@/types/content";
import type { CountryCode } from "@/config/countries";
import { products as inProducts } from "./in";
import { toolsFor } from "./tools";
import { usRetail, gbRetail, caRetail, auRetail, aeRetail, saRetail, deRetail, frRetail, brRetail } from "./retail";

/**
 * Products keyed by edition. India uses tested affiliate links; other editions
 * link to the brand's own store (plain retailer links) until an affiliate
 * programme is approved. Every product is real and priced from the store — no placeholders.
 */
export const PRODUCTS: Record<CountryCode, Product[]> = {
  in: [...inProducts, ...toolsFor("in")], us: [...usRetail, ...toolsFor("us")], gb: [...gbRetail, ...toolsFor("gb")], ca: caRetail, au: auRetail, ae: aeRetail, sa: saRetail, de: deRetail, fr: frRetail, br: brRetail,
};

for (const [code, list] of Object.entries(PRODUCTS)) {
  for (const p of list) {
    if (p.country !== code) throw new Error(`Product ${p.slug} has country ${p.country} but is registered under ${code}`);
  }
}
