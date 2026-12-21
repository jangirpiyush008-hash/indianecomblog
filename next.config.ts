import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  // cacheComponents + partialPrefetching disabled — we use dynamic dates in server components
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // The site launched with India-only URLs. Keep them working: 301 to the India edition.
  async redirects() {
    const desks = ["technology", "ai-tools", "shopping", "money", "lifestyle", "entertainment", "travel"];
    return [
      ...desks.map((d) => ({ source: `/${d}/:path*`, destination: `/in/${d}/:path*`, permanent: true })),
      ...desks.map((d) => ({ source: `/${d}`, destination: `/in/${d}`, permanent: true })),
      { source: "/trending", destination: "/in/trending", permanent: true },
      { source: "/deals", destination: "/in/deals", permanent: true },
      { source: "/buying-guides", destination: "/in/buying-guides", permanent: true },
      { source: "/trending-products", destination: "/in/deals", permanent: true },
      { source: "/product-comparisons", destination: "/in/buying-guides", permanent: true },
      { source: "/compare/:slug", destination: "/in/technology/:slug", permanent: true },
      { source: "/collections/:slug", destination: "/in", permanent: true },
      { source: "/search", destination: "/in/search", permanent: true },
      { source: "/tag/:tag", destination: "/in/tag/:tag", permanent: true },
      { source: "/feed.xml", destination: "/in/feed.xml", permanent: true },
      // Duplicate Lifestyle articles merged into the existing article on the same topic (Nov 2026).
      { source: "/in/entertainment/ott-releases-this-week-november-25-2026", destination: "/in/entertainment/ott-releases-this-week-december-27-2026", permanent: true },
      { source: "/in/entertainment/ott-releases-this-week-december-20-2026", destination: "/in/entertainment/ott-releases-this-week-december-27-2026", permanent: true },
      { source: "/in/entertainment/ott-releases-this-week-december-4-2026", destination: "/in/entertainment/ott-releases-this-week-december-27-2026", permanent: true },
      { source: "/in/lifestyle/ayushman-vay-vandana-card-70-plus-how-to-apply", destination: "/in/money/ayushman-vay-vandana-card-70-plus", permanent: true },
      { source: "/us/lifestyle/medicare-open-enrollment-ends-december-7-what-to-check", destination: "/us/money/medicare-open-enrollment-2027-part-d-premiums", permanent: true },
      { source: "/ca/lifestyle/canadian-dental-care-plan-eligibility-co-payment", destination: "/ca/money/canadian-dental-care-plan-eligibility", permanent: true },
      { source: "/de/lifestyle/elektronische-patientenakte-epa-nutzen-widersprechen", destination: "/de/technologie/elektronische-patientenakte-epa-nutzen-widersprechen", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.shopify.com" },
      { protocol: "https", hostname: "www.apple.com" },
      { protocol: "https", hostname: "store.storeimages.cdn-apple.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "m.media-amazon.com" },
      { protocol: "https", hostname: "rukminim2.flixcart.com" },
      { protocol: "https", hostname: "contents.mediadecathlon.com" },
      { protocol: "https", hostname: "assets.myntassets.com" },
      { protocol: "https", hostname: "cdn-image.oliveyoung.com" },
      { protocol: "https", hostname: "www.lizearle.com" },
      { protocol: "https", hostname: "cdn11.bigcommerce.com" },
      { protocol: "https", hostname: "images-static.nykaa.com" },
      { protocol: "https", hostname: "s3.amazonaws.com" },
      { protocol: "https", hostname: "video.udacity-data.com" },
      { protocol: "https", hostname: "cdn.builder.io" },
      { protocol: "https", hostname: "saily.com" },
      { protocol: "https", hostname: "cdn-revamp.airalo.com" },
      { protocol: "https", hostname: "res.klook.com" },
      { protocol: "https", hostname: "www.expressvpn.com" },
      { protocol: "https", hostname: "www.bluehost.com" },
      { protocol: "https", hostname: "cdn.prod.website-files.com" },
      { protocol: "https", hostname: "corp-backend.brevo.com" },
      { protocol: "https", hostname: "pro-static-assets.invideo.io" },
      { protocol: "https", hostname: "cdn-webex-media.manychat.com" },
      { protocol: "https", hostname: "static-assets.veed.io" },
      { protocol: "https", hostname: "us-wn-g.gr-cdn.com" },
      { protocol: "https", hostname: "avatars.preply.com" },
      { protocol: "https", hostname: "d2o2utebsixu4k.cloudfront.net" },
      { protocol: "https", hostname: "**.supabase.co" },
      { protocol: "https", hostname: "**.googleusercontent.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
