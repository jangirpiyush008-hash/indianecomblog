import type { Product } from "@/types/content";
import type { CountryCode } from "@/config/countries";

/**
 * Products outside India, linked straight to the brand's own regional store.
 *
 * No affiliate programme is attached yet: `affiliateUrl` stays empty, so the
 * card renders a plain retailer link (with our UTM tags added at click time).
 * When an affiliate programme is approved, add the full tracking URL here and
 * set `affiliateNetwork` — never a shortened link.
 *
 * Prices are the first listed variant on the brand's regional store, read from
 * the store's own product data on the `verifiedAt` date. Other sizes or colours
 * may cost more or less. Features are the brand's own descriptions.
 */

const VERIFIED = "2026-12-02T12:00:00+00:00";
const pct = (price: number, was?: number) => (was && was > price ? Math.round(((was - price) / was) * 100) : undefined);

type Raw = Omit<Product, "discount" | "affiliateNetwork" | "country" | "currency" | "merchant" | "merchantName" | "verifiedAt">;

function retail(country: CountryCode, currency: string, merchantName: string, list: Raw[]): Product[] {
  return list.map((p) => ({
    ...p,
    country,
    currency,
    merchant: "other",
    merchantName,
    affiliateNetwork: "other",
    verifiedAt: VERIFIED,
    discount: p.price != null ? pct(p.price, p.originalPrice) : undefined,
  }));
}

export const usRetail = retail("us", "USD", "Allbirds US", [
  {
    id: "p-us-allbirds-wool-runner-nz-waterproof",
    slug: "us-allbirds-womens-wool-runner-nz-waterproof",
    name: "Allbirds Women's Wool Runner NZ Waterproof – Natural Black",
    brand: "Allbirds",
    category: "Waterproof sneakers",
    image: "https://cdn.shopify.com/s/files/1/1104/4168/files/A12019_25Q3_Wool-Runner-NZ-Waterproof-Natural-Black-Natural-Black-Sole_PDP_LEFT_c8ea63c3-de51-42aa-b782-44d01cdd024c.png?v=1757524534",
    price: 85,
    originalPrice: 150,
    sourceUrl: "https://www.allbirds.com/products/womens-wool-runner-nz-waterproof-natural-black",
    keyFeatures: ["Waterproof", "Merino wool upper", "Everyday sneaker shape"],
    verdict: "The pick for slushy commutes: waterproof, and heavily reduced when we checked.",
    availability: "in_stock",
  },
  {
    id: "p-us-allbirds-mens-wool-cruiser-black",
    slug: "us-allbirds-mens-wool-cruiser-natural-black",
    name: "Allbirds Men's Wool Cruiser – Natural Black",
    brand: "Allbirds",
    category: "Wool sneakers",
    image: "https://cdn.shopify.com/s/files/1/1104/4168/files/A11813_25Q3_Wool-Cruiser-Natural-Black-Natural-White-Sole_PDP_LEFT__1_7e07a1de-3e6c-4a74-b5a9-ec33c6fd3281.png?v=1756337613",
    price: 83.5,
    originalPrice: 105,
    sourceUrl: "https://www.allbirds.com/products/mens-wool-cruiser-natural-black-white",
    keyFeatures: ["Merino wool upper", "Casual court-style design"],
    verdict: "A dressier wool sneaker for dry winter days.",
    availability: "in_stock",
  },
  {
    id: "p-us-allbirds-wool-runner-mizzle",
    slug: "us-allbirds-womens-wool-runner-mizzle",
    name: "Allbirds Women's Wool Runner Mizzle – Natural Black",
    brand: "Allbirds",
    category: "Water-repellent sneakers",
    image: "https://cdn.shopify.com/s/files/1/1104/4168/files/AB006YM_SHOE_ANGLE_GLOBAL_MENS_WOOL_RUNNER_MIZZLE2_NATURAL_BLACK_RUGGED_KHAKI.png?v=1776206836",
    price: 109,
    originalPrice: 125,
    sourceUrl: "https://www.allbirds.com/products/womens-wool-runner-mizzles-natural-black-1",
    keyFeatures: ["Water-repellent", "Merino wool upper", "Designed for wet weather"],
    verdict: "For drizzle rather than downpours — a middle ground between the two others.",
    availability: "in_stock",
  },
]);

export const gbRetail = retail("gb", "GBP", "Allbirds UK", [
  {
    id: "p-gb-allbirds-wool-cruiser-waterproof",
    slug: "gb-allbirds-mens-wool-cruiser-waterproof",
    name: "Allbirds Men's Wool Cruiser Waterproof – Dark Grey",
    brand: "Allbirds",
    category: "Waterproof sneakers",
    image: "https://cdn.shopify.com/s/files/1/0074/1307/1990/files/A11660_25Q3_Wool-Cruiser-Waterproof-Dark-Grey-Light-Grey-Sole_PDP_LEFT_51ed17d3-0ae4-43ea-a6d4-beddefe018d9_1.png?v=1792712112",
    price: 125,
    sourceUrl: "https://www.allbirds.co.uk/products/mens-wool-cruiser-waterproof-dark-grey",
    keyFeatures: ["Waterproof", "Merino wool upper", "Casual court-style design"],
    verdict: "Full price, but the only fully waterproof option here.",
    availability: "in_stock",
  },
  {
    id: "p-gb-allbirds-mens-wool-runner-mizzle",
    slug: "gb-allbirds-mens-wool-runner-mizzle",
    name: "Allbirds Men's Wool Runner Mizzle – Stony Cream",
    brand: "Allbirds",
    category: "Water-repellent sneakers",
    image: "https://cdn.shopify.com/s/files/1/0074/1307/1990/files/A11021_24Q4_Wool_Runner_Mizzle_Stony_Cream_Natural_White_PDP_LEFT-2000x2000.png?v=1751056772",
    price: 60,
    originalPrice: 120,
    sourceUrl: "https://www.allbirds.co.uk/products/mens-wool-runner-mizzles-stony-cream",
    keyFeatures: ["Water-repellent", "Merino wool upper", "Designed for wet weather"],
    verdict: "Half price when we checked — good value for drizzly British winters.",
    availability: "in_stock",
  },
  {
    id: "p-gb-allbirds-womens-wool-runner-mizzle",
    slug: "gb-allbirds-womens-wool-runner-mizzle",
    name: "Allbirds Women's Wool Runner Mizzle – Natural Black",
    brand: "Allbirds",
    category: "Water-repellent sneakers",
    image: "https://cdn.shopify.com/s/files/1/0074/1307/1990/products/AB006YM_SHOE_LEFT_GLOBAL_MENS_WOOL_RUNNER_MIZZLE2_NATURAL_BLACK_RUGGED_KHAKI.png?v=1703567575",
    price: 48,
    originalPrice: 120,
    sourceUrl: "https://www.allbirds.co.uk/products/womens-wool-runner-mizzles-natural-black-rugged-khaki",
    keyFeatures: ["Water-repellent", "Merino wool upper", "Rugged outsole"],
    verdict: "The cheapest of the three when we checked, at 60% off.",
    availability: "in_stock",
  },
]);

export const caRetail = retail("ca", "CAD", "Allbirds Canada", [
  {
    id: "p-ca-allbirds-wool-runner-nz-waterproof",
    slug: "ca-allbirds-mens-wool-runner-nz-waterproof",
    name: "Allbirds Men's Wool Runner NZ Waterproof – Weathered Brown",
    brand: "Allbirds",
    category: "Waterproof sneakers",
    image: "https://cdn.shopify.com/s/files/1/0806/5967/7504/files/A12071_25Q4_Wool-Runner-NZ-Waterproof-Weathered-Brown-Weathered-Brown-Sole_PDP_LEFT.jpg?v=1757434061",
    price: 95,
    originalPrice: 190,
    sourceUrl: "https://www.allbirds.ca/products/mens-wool-runner-nz-waterproof-weathered-brown",
    keyFeatures: ["Waterproof", "Merino wool upper", "Everyday sneaker shape"],
    verdict: "Half price when we checked, and waterproof for slush season.",
    availability: "in_stock",
  },
  {
    id: "p-ca-allbirds-mens-wool-cruiser-black",
    slug: "ca-allbirds-mens-wool-cruiser-natural-black",
    name: "Allbirds Men's Wool Cruiser – Natural Black",
    brand: "Allbirds",
    category: "Wool sneakers",
    image: "https://cdn.shopify.com/s/files/1/0806/5967/7504/files/A11800_25Q3_Wool_Cruiser_Natural_Black_Natural_Black_Sole_PDP_LEFT_32d4e731-bb9a-412e-b015-f72dec076f11.jpg?v=1786034371",
    price: 67.5,
    originalPrice: 135,
    sourceUrl: "https://www.allbirds.ca/products/mens-wool-cruiser-natural-black-natural-black-sole",
    keyFeatures: ["Merino wool upper", "All-black colourway", "Casual court-style design"],
    verdict: "The cheapest pick here — best for dry, cold days in the city.",
    availability: "in_stock",
  },
  {
    id: "p-ca-allbirds-womens-wool-runner-mizzle",
    slug: "ca-allbirds-womens-wool-runner-mizzle",
    name: "Allbirds Women's Wool Runner Mizzle – Natural Black",
    brand: "Allbirds",
    category: "Water-repellent sneakers",
    image: "https://cdn.shopify.com/s/files/1/0806/5967/7504/files/A10107M100-Wool_Runner_Mizzle-Side-Global-Mens-Wool-Natural_Black-Natural_Black.png?v=1766087338",
    price: 85,
    originalPrice: 170,
    sourceUrl: "https://www.allbirds.ca/products/womens-wool-runner-mizzles-natural-black",
    keyFeatures: ["Water-repellent", "Merino wool upper", "Designed for wet weather"],
    verdict: "Water-repellent rather than waterproof — good for fall and early winter.",
    availability: "in_stock",
  },
]);

export const auRetail = retail("au", "AUD", "Allbirds Australia", [
  {
    id: "p-au-allbirds-mens-tree-runner-nz",
    slug: "au-allbirds-mens-tree-runner-nz-burnt-olive",
    name: "Allbirds Men's Tree Runner NZ – Burnt Olive",
    brand: "Allbirds",
    category: "Breathable sneakers",
    image: "https://cdn.shopify.com/s/files/1/0658/8425/8501/files/A12485_26Q1_Tree-Runner-NZ-Burnt-Olive-Burnt-Olive-Sole_PDP_LEFT_eb1fb186-e1bf-4cc2-aa7b-376a812cf5f3.png?v=1776377269",
    price: 60,
    originalPrice: 200,
    sourceUrl: "https://www.allbirds.com.au/products/tree-runner-nz-mens-burnt-olive-burnt-olive-sole",
    keyFeatures: ["Breathable eucalyptus-fibre (Tree) upper", "Lightweight everyday sneaker"],
    verdict: "The bargain here: 70% off in one colour when we checked.",
    availability: "in_stock",
  },
  {
    id: "p-au-allbirds-womens-tree-runner-nz",
    slug: "au-allbirds-womens-tree-runner-nz-blizzard",
    name: "Allbirds Women's Tree Runner NZ – Blizzard",
    brand: "Allbirds",
    category: "Breathable sneakers",
    image: "https://cdn.shopify.com/s/files/1/0658/8425/8501/files/A11918_25Q3_Tree-Runner-NZ-Blizzard-Blizzard-Sole_PDP_LEFT_415b82a2-3e40-4069-9548-32062edb3d44.png?v=1758603375",
    price: 120,
    originalPrice: 200,
    sourceUrl: "https://www.allbirds.com.au/products/tree-runner-nz-womens-blizzard-blizzard-sole",
    keyFeatures: ["Breathable eucalyptus-fibre (Tree) upper", "Light colourway for summer"],
    verdict: "The classic summer Allbirds in a light colour.",
    availability: "in_stock",
  },
  {
    id: "p-au-allbirds-womens-wool-cruiser-slip-on",
    slug: "au-allbirds-womens-wool-cruiser-slip-on",
    name: "Allbirds Women's Wool Cruiser Slip On – Natural Black",
    brand: "Allbirds",
    category: "Slip-on sneakers",
    image: "https://cdn.shopify.com/s/files/1/0658/8425/8501/files/A11749_25Q3_Wool-Cruiser-Slip-On-Natural-Black-Blizzard-Sole_PDP_LEFT_a8ccc7ce-77eb-4369-b7d8-93a01de63796.png?v=1758060080",
    price: 96,
    originalPrice: 160,
    sourceUrl: "https://www.allbirds.com.au/products/wool-cruiser-slip-on-womens-natural-black-blizzard-sole",
    keyFeatures: ["Slip-on, no laces", "Merino wool upper"],
    verdict: "Easy on, easy off — handy for travel and airport security.",
    availability: "in_stock",
  },
]);
