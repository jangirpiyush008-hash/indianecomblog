import type { Product } from "@/types/content";
import type { CountryCode } from "@/config/countries";

/**
 * Digital tools and subscriptions (courses, travel eSIMs, VPN, hosting, AI apps),
 * linked through Cuelinks (TrendNations channel 340051).
 *
 * Links are the full Link Kit format — https://linksredirect.com/?cid=340051&source=linkkit&url=…
 * — never the Cuelinks shortener. Every link below was followed on 6 Dec 2026 and
 * passed through the merchant's affiliate network (Impact, Rakuten, partnerlinks
 * etc.) before landing on the page in `sourceUrl`. Campaigns whose links went
 * straight to the store without tracking (Udemy, DataCamp, Semrush, Hostinger,
 * Skyscanner at the time of checking) are deliberately left out.
 *
 * Only campaigns that accept traffic from the edition's country are listed for
 * that edition (Cuelinks "Countries Allowed"). Prices change often and vary by
 * country, so none are shown: the card says "check current price".
 * Descriptions and ratings are the merchant's own, read from its page.
 */

export const TOOLS_VERIFIED = "2026-12-06T12:00:00+05:30";
const CUELINKS_CHANNEL = 340051;

export const cuelinks = (url: string) =>
  `https://linksredirect.com/?cid=${CUELINKS_CHANNEL}&source=linkkit&url=${encodeURIComponent(url)}`;

export function assertFullCuelinksUrl(url: string) {
  const u = new URL(url);
  if (u.hostname !== "linksredirect.com" || u.searchParams.get("cid") !== String(CUELINKS_CHANNEL) || !u.searchParams.get("url")) {
    throw new Error(`Tool links must be full Cuelinks Link Kit URLs for channel ${CUELINKS_CHANNEL}, got: ${url}`);
  }
}

type Tool = {
  key: string;
  name: string;
  brand: string;
  subcategory: string;
  image: string;
  url: string;
  keyFeatures: string[];
  verdict: string;
  rating?: number;
  reviewCount?: number;
  /** Editions the Cuelinks campaign accepts traffic from. */
  editions: CountryCode[];
};

const EVERYWHERE: CountryCode[] = ["in", "us", "gb"];

const TOOLS: Tool[] = [
  // ── Online courses ───────────────────────────────────────────────
  {
    key: "coursera-google-ai",
    name: "Google AI Professional Certificate (Coursera)",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/XDP/XDP~SPECIALIZATION!~google-ai/XDP~SPECIALIZATION!~google-ai.jpeg",
    url: "https://www.coursera.org/professional-certificates/google-ai",
    keyFeatures: ["Offered by Google", "Practical AI skills for everyday work", "Free to enrol; certificate needs a paid plan"],
    verdict: "The most practical start if you want to use AI at work rather than build it.",
    rating: 4.8,
    editions: EVERYWHERE,
  },
  {
    key: "coursera-generative-ai-for-everyone",
    name: "Generative AI for Everyone — Andrew Ng (Coursera)",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/XDP/XDP~COURSE!~generative-ai-for-everyone/XDP~COURSE!~generative-ai-for-everyone.jpeg",
    url: "https://www.coursera.org/learn/generative-ai-for-everyone",
    keyFeatures: ["Offered by DeepLearning.AI", "Taught by Andrew Ng", "No coding needed"],
    verdict: "A short, non-technical explainer of what generative AI can and can't do.",
    rating: 4.8,
    reviewCount: 5414,
    editions: EVERYWHERE,
  },
  {
    key: "coursera-ai-for-everyone",
    name: "AI For Everyone — Andrew Ng (Coursera)",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/XDP/XDP~COURSE!~ai-for-everyone/XDP~COURSE!~ai-for-everyone.jpeg",
    url: "https://www.coursera.org/learn/ai-for-everyone",
    keyFeatures: ["Offered by DeepLearning.AI", "For managers and non-engineers", "No coding needed"],
    verdict: "Good for managers who need to decide where AI fits in their team.",
    editions: EVERYWHERE,
  },
  {
    key: "coursera-google-data-analytics",
    name: "Google Data Analytics Professional Certificate (Coursera)",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/XDP/XDP~SPECIALIZATION!~google-data-analytics/XDP~SPECIALIZATION!~google-data-analytics.jpeg",
    url: "https://www.coursera.org/professional-certificates/google-data-analytics",
    keyFeatures: ["Offered by Google", "Beginner level, career-focused", "Spreadsheets, SQL, Tableau and R"],
    verdict: "A well-known first certificate for a switch into data analysis.",
    rating: 4.8,
    editions: EVERYWHERE,
  },
  {
    key: "coursera-ibm-data-science",
    name: "IBM Data Science Professional Certificate (Coursera)",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/XDP/XDP~SPECIALIZATION!~ibm-data-science/XDP~SPECIALIZATION!~ibm-data-science.jpeg",
    url: "https://www.coursera.org/professional-certificates/ibm-data-science",
    keyFeatures: ["Offered by IBM", "Python, SQL and machine-learning basics", "Includes AI skills modules"],
    verdict: "The next step after data analytics if you want to code.",
    rating: 4.6,
    editions: EVERYWHERE,
  },
  {
    key: "coursera-plus",
    name: "Coursera Plus subscription",
    brand: "Coursera",
    subcategory: "Online courses",
    image: "https://s3.amazonaws.com/coursera/media/Grid_Coursera_Partners_updated.png",
    url: "https://www.coursera.org/courseraplus",
    keyFeatures: ["Unlimited access to most Coursera courses", "Includes Professional Certificates", "Monthly or annual plan"],
    verdict: "Cheaper than paying per certificate if you plan to finish more than one.",
    editions: EVERYWHERE,
  },
  {
    key: "udacity-ai-programming-python",
    name: "AI Programming with Python Nanodegree (Udacity)",
    brand: "Udacity",
    subcategory: "Online courses",
    image: "https://video.udacity-data.com/topher/2024/October/6709877c_nd089/nd089.jpg",
    url: "https://www.udacity.com/course/ai-programming-python-nanodegree--nd089",
    keyFeatures: ["Python, NumPy, Pandas, PyTorch", "Build and train neural networks", "Project-based, with reviews"],
    verdict: "For people who want to write AI code, not just use AI apps.",
    rating: 5,
    reviewCount: 666,
    editions: EVERYWHERE,
  },
  {
    key: "udacity-school-of-ai",
    name: "Udacity School of Artificial Intelligence",
    brand: "Udacity",
    subcategory: "Online courses",
    image: "https://cdn.sanity.io/images/tlr8oxjg/production/7cc0b59f97026b44887add8983f9ed3b5664a3eb-1200x630.webp",
    url: "https://www.udacity.com/school/artificial-intelligence",
    keyFeatures: ["All Udacity AI programmes in one place", "Beginner to advanced tracks"],
    verdict: "Browse here if you're not sure which AI track fits.",
    editions: EVERYWHERE,
  },
  {
    key: "skillshare-membership",
    name: "Skillshare membership",
    brand: "Skillshare",
    subcategory: "Online courses",
    image: "https://cdn.builder.io/api/v1/image/assets%2F8d23724fcd03491988e72adbef2f87fc%2F480158f2aff04ea59ce9808bb3737311",
    url: "https://www.skillshare.com/",
    keyFeatures: ["Video classes for creative skills", "Design, video, illustration, writing", "Project-based classes"],
    verdict: "Best for creative skills like design and video editing.",
    editions: EVERYWHERE,
  },
  // ── Travel ──────────────────────────────────────────────────────
  {
    key: "saily-esim",
    name: "Saily travel eSIM",
    brand: "Saily",
    subcategory: "Travel eSIM",
    image: "https://saily.com/saily-meta.png",
    url: "https://saily.com/",
    keyFeatures: ["eSIM data plans for travel", "From the team behind NordVPN", "Install before you fly, no SIM swap"],
    verdict: "A simple way to have mobile data the moment you land abroad.",
    editions: EVERYWHERE,
  },
  {
    key: "airalo-esim",
    name: "Airalo travel eSIM",
    brand: "Airalo",
    subcategory: "Travel eSIM",
    image: "https://cdn-revamp.airalo.com/img/logo-homepage-header.png",
    url: "https://www.airalo.com/",
    keyFeatures: ["eSIM data packs for travel", "Top up from the app", "Country, regional and global packs"],
    verdict: "Wide country coverage; handy for multi-country trips.",
    editions: EVERYWHERE,
  },
  {
    key: "airalo-thailand-esim",
    name: "Airalo Thailand eSIM",
    brand: "Airalo",
    subcategory: "Travel eSIM",
    image: "https://cdn-revamp.airalo.com/img/logo-homepage-header.png",
    url: "https://www.airalo.com/thailand-esim",
    keyFeatures: ["Data packs for Thailand", "Install before you fly", "Top up from the app"],
    verdict: "Saves hunting for a SIM counter at Bangkok or Phuket airport.",
    editions: ["in"],
  },
  {
    key: "klook-activities",
    name: "Klook — tours, attraction tickets and airport transfers",
    brand: "Klook",
    subcategory: "Travel bookings",
    image: "https://res.klook.com/image/upload/q_auto,c_fill,w_1120,h_584/v1645439471/fyhpxzhcyqrzhpxnthoo.jpg",
    url: "https://www.klook.com/",
    keyFeatures: ["Attraction tickets and day tours", "Airport transfers", "Book on the app or web"],
    verdict: "Useful for pre-booking tickets and transfers in Asia and the Middle East.",
    editions: EVERYWHERE,
  },
  // ── Privacy and websites ────────────────────────────────────────
  {
    key: "expressvpn",
    name: "ExpressVPN",
    brand: "ExpressVPN",
    subcategory: "VPN",
    image: "https://www.expressvpn.com/wp-ws-cache/uploads-expressvpn/2025/11/ff-fb-badge-e0c00340498c9742be8948c3f6f7f2156a0b6c76.png",
    url: "https://www.expressvpn.com/",
    keyFeatures: ["Servers in 113 countries", "24/7 support", "30-day risk-free trial"],
    verdict: "Worth it if you often use airport, hotel or café Wi-Fi.",
    editions: EVERYWHERE,
  },
  {
    key: "bluehost-hosting",
    name: "Bluehost website hosting",
    brand: "Bluehost",
    subcategory: "Web hosting",
    image: "https://www.bluehost.com/content/dam/bluehost/default-og-image.png",
    url: "https://www.bluehost.com/",
    keyFeatures: ["Hosting and WordPress sites", "AI site builder", "24/7 support"],
    verdict: "A common first host for a WordPress blog or small business site.",
    editions: EVERYWHERE,
  },
  // ── AI and productivity apps ────────────────────────────────────
  {
    key: "beautiful-ai",
    name: "Beautiful.ai presentation software",
    brand: "Beautiful.ai",
    subcategory: "AI apps",
    image: "https://cdn.prod.website-files.com/59deb588800ae30001ec19c9/679345319c7f2f3d2301228b_Open%20Graph_final.jpg",
    url: "https://www.beautiful.ai/",
    keyFeatures: ["AI-assisted slide design", "Keeps decks on-brand", "Team sharing"],
    verdict: "Saves time if you make a lot of slide decks.",
    editions: EVERYWHERE,
  },
  {
    key: "brevo",
    name: "Brevo email and SMS marketing",
    brand: "Brevo",
    subcategory: "AI apps",
    image: "https://corp-backend.brevo.com/wp-content/uploads/2025/10/brevo_logo.webp",
    url: "https://www.brevo.com/",
    keyFeatures: ["Email and SMS campaigns", "CRM and automation", "Free plan available"],
    verdict: "A low-cost newsletter and email tool for small businesses.",
    editions: EVERYWHERE,
  },
];

const CURRENCY: Partial<Record<CountryCode, string>> = { in: "INR", us: "USD", gb: "GBP" };

export function toolsFor(country: CountryCode): Product[] {
  return TOOLS.filter((t) => t.editions.includes(country)).map((t) => {
    const affiliateUrl = cuelinks(t.url);
    assertFullCuelinksUrl(affiliateUrl);
    return {
      id: `p-${country}-tool-${t.key}`,
      slug: `${country}-tool-${t.key}`,
      country,
      currency: CURRENCY[country] ?? "USD",
      name: t.name,
      brand: t.brand,
      category: "Tools & subscriptions",
      subcategory: t.subcategory,
      image: t.image,
      rating: t.rating,
      reviewCount: t.reviewCount,
      ratingSource: t.rating ? t.brand : undefined,
      merchant: "other",
      merchantName: t.brand,
      affiliateUrl,
      sourceUrl: t.url,
      affiliateNetwork: "cuelinks",
      keyFeatures: t.keyFeatures,
      verdict: t.verdict,
      verifiedAt: TOOLS_VERIFIED,
      availability: "in_stock",
    } satisfies Product;
  });
}
