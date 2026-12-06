import type { CountryCode, Desk } from "@/config/countries";

export type Category =
  | "trending"
  | "technology"
  | "ai-tools"
  | "shopping"
  | "money"
  | "lifestyle"
  | "entertainment"
  | "travel";

export interface Author {
  slug: string;
  name: string;
  role: string;
  avatar?: string;
  bio?: string;
  /** Public profile URLs (used for schema.org sameAs). */
  sameAs?: string[];
}

/** One block of an article body. Headings get stable ids for the table of contents. */
export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; caption?: string; head: string[]; rows: string[][] }
  | { type: "callout"; title?: string; text: string }
  | { type: "products"; slugs: string[] };

export interface Source {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Article {
  id: string;
  /** Edition this article belongs to. Mandatory — content never crosses editions. */
  country: CountryCode;
  /** BCP-47 language of the article text. */
  lang: string;
  slug: string;
  title: string;
  /** SEO title if different from the on-page H1. */
  seoTitle?: string;
  subtitle?: string;
  excerpt: string;
  category: Desk;
  categoryName: string;
  categoryAccent?: string;
  tags?: string[];
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  heroImage: string;
  heroImageAlt?: string;
  featured?: boolean;
  trending?: boolean;
  isSponsored?: boolean;
  url: string;
  /** Short answer-first summary, shown at the top (helps readers and AI answer engines). */
  keyTakeaways?: string[];
  body?: ArticleBlock[];
  faq?: FaqItem[];
  sources?: Source[];
  /** How the information was gathered — shown honestly at the end of the article. */
  methodology?: string;
  /** Products shown in the "Where to buy" box. */
  productSlugs?: string[];
}

export type Merchant =
  | "amazon"
  | "flipkart"
  | "nykaa"
  | "myntra"
  | "ajio"
  | "boat"
  | "noise"
  | "other";

export interface Product {
  id: string;
  /** Edition this product (and its affiliate link) is valid for. */
  country: CountryCode;
  /** ISO 4217 currency of price/originalPrice. */
  currency: string;
  slug: string;
  name: string;
  brand: string;
  /** Top-level shopping category, e.g. "Electronics" or "Beauty & Skincare". */
  category: string;
  /** Narrower type within the category, e.g. "Wireless Earbuds". */
  subcategory?: string;
  image: string;
  /** Selling price on the merchant's own site when last verified. Omitted when not verified. */
  price?: number;
  /** MRP shown by the merchant when last verified. */
  originalPrice?: number;
  discount?: number;
  /** Only set when taken from a reliable, named source. Never invented. */
  rating?: number;
  reviewCount?: number;
  /** Who the rating comes from (e.g. "Flipkart"). Shown next to every rating. */
  ratingSource?: string;
  merchant: Merchant;
  merchantName: string;
  /** Full, tested affiliate tracking URL (never a shortener). Empty until the programme is approved. */
  affiliateUrl?: string;
  /** Plain merchant product page the affiliate link resolves to. */
  sourceUrl: string;
  affiliateNetwork: "earnkaro" | "amazon" | "awin" | "impact" | "cj" | "rakuten" | "admitad" | "commission-factory" | "a8" | "mercadolivre" | "cuelinks" | "other";
  /** Manufacturer-stated specs, as published on the product page. */
  keyFeatures?: string[];
  verdict?: string;
  verifiedAt: string;
  availability?: "in_stock" | "limited" | "out_of_stock";
}

export interface Trend {
  id: string;
  country: CountryCode;
  topic: string;
  category: Desk | "trending";
  categoryName: string;
  summary?: string;
  direction?: "up" | "steady" | "down";
  /** Only present when computed from collected signals. */
  interestScore?: number;
  discoveredAt: string;
  sources?: Source[];
  relatedArticles?: Pick<Article, "slug" | "title" | "url">[];
}
