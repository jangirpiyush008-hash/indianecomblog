import { buildArticles, type Draft } from "../build";

/**
 * Published articles.
 *
 * Rules every article here follows:
 *  - Facts are linked to a named source in `sources`.
 *  - Prices are what the merchant showed on the stated date.
 *  - Nothing is described as "tested" unless it was tested. Spec comparisons
 *    say so in `methodology`.
 */

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&h=1000&q=80`;

const drafts: Draft[] = [
  // ─────────────────────────────────────────────────────────── SHOPPING
  {
    id: "a-anc-earbuds-under-2500",
    slug: "best-anc-earbuds-under-2500-india",
    title: "Best ANC earbuds under ₹2,500 in India (November 2026)",
    seoTitle: "Best ANC Earbuds Under ₹2,500 in India — November 2026 Prices",
    subtitle: "Three boAt earbuds with active noise cancellation, compared on what the brand actually promises and what they cost today.",
    excerpt:
      "boAt sells three ANC earbuds under ₹2,500 on its own store right now. Here is how the Airdopes Plus Spark ANC, Airdopes 423 ANC and Airdopes Prime 702 ANC compare on noise cancellation, battery and price.",
    category: "shopping",
    tags: ["Earbuds", "ANC", "boAt", "Buying Guide", "Under 2500"],
    publishedAt: "2026-11-25T11:00:00+05:30",
    heroImage:
      "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/1_50445a70-f39a-4c0f-a517-5ed995744445.png?v=1793087077",
    heroImageAlt: "boAt Airdopes Prime 702 ANC earbuds and charging case",
    featured: true,
    trending: true,
    keyTakeaways: [
      "Cheapest ANC pick: boAt Airdopes Plus Spark ANC at ₹1,499 (up to 35dB ANC, up to 55 hours).",
      "Strongest ANC claim: boAt Airdopes Prime 702 ANC at ₹2,199 (up to 48dB hybrid ANC).",
      "Middle option: boAt Airdopes 423 ANC at ₹1,599 (35dB ANC, Bluetooth 6.0, 4 mics).",
      "All prices are from boAt's own store on 25 November 2026. They change often — check before you buy.",
    ],
    body: [
      { type: "h2", id: "quick-answer", text: "The quick answer" },
      {
        type: "p",
        text: "If you want noise cancellation for the least money, the Airdopes Plus Spark ANC is the pick at ₹1,499. If the main reason you want ANC is a noisy commute, spend ₹700 more on the Airdopes Prime 702 ANC, which is the only one here that boAt rates up to 48dB with hybrid ANC.",
      },
      { type: "products", slugs: ["boat-airdopes-plus-spark-anc", "boat-airdopes-423-anc", "boat-airdopes-prime-702-anc"] },
      { type: "h2", id: "comparison", text: "Side-by-side comparison" },
      {
        type: "table",
        caption: "Manufacturer-stated specs and boAt store prices, 25 November 2026",
        head: ["", "Airdopes Plus Spark ANC", "Airdopes 423 ANC", "Airdopes Prime 702 ANC"],
        rows: [
          ["Price", "₹1,499", "₹1,599", "₹2,199"],
          ["MRP", "₹4,990", "₹4,599", "₹5,990"],
          ["ANC (claimed)", "Up to 35dB", "35dB", "Up to 48dB hybrid"],
          ["Battery (claimed, with case)", "Up to 55h", "Up to 50h", "Up to 50h"],
          ["Drivers", "13mm", "12mm", "—"],
          ["Mics", "4 (Quad AI-ENx)", "4", "—"],
          ["Bluetooth", "6.0", "6.0", "—"],
        ],
      },
      {
        type: "p",
        text: "A dash means boAt's product page did not state the figure. We have not filled gaps with guesses.",
      },
      { type: "h2", id: "what-anc-numbers-mean", text: "What the ANC numbers mean" },
      {
        type: "p",
        text: "The dB figure is the brand's claim for how much background noise the earbuds can reduce at best. It is measured by the manufacturer under its own conditions, so treat it as a rough ranking rather than a guarantee. Hybrid ANC uses microphones both outside and inside the earbud, which usually handles low rumble (bus engines, AC hum, aircraft) better than feed-forward ANC alone.",
      },
      {
        type: "p",
        text: "Fit matters as much as the number. ANC works on top of the seal the ear tips make, so try every tip size in the box before deciding the ANC is weak.",
      },
      { type: "h2", id: "battery", text: "About the battery claims" },
      {
        type: "p",
        text: "The 50–55 hour figures are total playback including recharges from the case, usually measured with ANC off and at moderate volume. Expect noticeably less with ANC on. The earbuds themselves last a fraction of that per charge.",
      },
      { type: "h2", id: "who-should-buy", text: "Which one should you buy?" },
      {
        type: "ul",
        items: [
          "Students and first-time ANC buyers: Airdopes Plus Spark ANC (₹1,499).",
          "If you take a lot of calls: Airdopes 423 ANC (₹1,599) or Plus Spark ANC — both list four mics.",
          "Daily metro, bus or flight commuters: Airdopes Prime 702 ANC (₹2,199) for the highest ANC claim.",
          "If you want over-ear headphones with long battery instead: boAt Rockerz 430 Gen 2 (₹1,499) — note it has no ANC.",
        ],
      },
      { type: "products", slugs: ["boat-rockerz-430-gen-2"] },
    ],
    faq: [
      {
        question: "Which is the cheapest ANC earbud from boAt right now?",
        answer: "On 25 November 2026, the boAt Airdopes Plus Spark ANC was ₹1,499 on boAt's own store, the lowest price among its ANC earbuds we checked.",
      },
      {
        question: "Is 48dB ANC better than 35dB ANC?",
        answer: "A higher manufacturer rating usually means stronger noise reduction, but the figures are measured by the brand under its own conditions. Ear-tip fit has a large effect on real-world results.",
      },
      {
        question: "Do these prices include discounts?",
        answer: "Yes. The prices shown are the selling prices on boAt's store on 25 November 2026, below the listed MRP. Prices change frequently.",
      },
    ],
    sources: [
      { name: "boAt — Airdopes Plus Spark ANC product page", url: "https://www.boat-lifestyle.com/products/boat-airdopes-plus-spark-anc" },
      { name: "boAt — Airdopes 423 ANC product page", url: "https://www.boat-lifestyle.com/products/boat-airdopes-423-anc" },
      { name: "boAt — Airdopes Prime 702 ANC product page", url: "https://www.boat-lifestyle.com/products/boat-airdopes-prime-702-anc" },
      { name: "boAt — Rockerz 430 Gen 2 product page", url: "https://www.boat-lifestyle.com/products/boat-rockerz-430-gen-2" },
    ],
    methodology:
      "This is a specification and price comparison, not a hands-on review. Specs are taken from boAt's product pages and prices from boAt's online store on 25 November 2026. We have not measured ANC or battery life ourselves.",
    productSlugs: ["boat-airdopes-plus-spark-anc", "boat-airdopes-423-anc", "boat-airdopes-prime-702-anc"],
  },
  {
    id: "a-amoled-smartwatch-under-6000",
    slug: "amoled-smartwatch-under-6000-boat-vs-noise",
    title: "AMOLED smartwatch on a budget: boAt Ultima Vogue 2 vs Noise ColorFit Ultra 4",
    seoTitle: "boAt Ultima Vogue 2 vs Noise ColorFit Ultra 4",
    subtitle: "Both have a 1.96-inch AMOLED screen. One costs ₹2,799, the other ₹5,999. Here's what the extra money buys, according to the brands.",
    excerpt:
      "The boAt Ultima Vogue 2 and Noise ColorFit Ultra 4 both list a 1.96-inch AMOLED display. We compare what each brand promises — brightness, battery, health tracking and build — against today's prices.",
    category: "technology",
    tags: ["Smartwatch", "AMOLED", "boAt", "Noise", "Comparison"],
    publishedAt: "2026-11-25T10:00:00+05:30",
    heroImage:
      "https://cdn.shopify.com/s/files/1/0997/6284/files/Ultra_4_Black_1.png?v=1791182389",
    heroImageAlt: "Noise ColorFit Ultra 4 smartwatch in black",
    featured: true,
    keyTakeaways: [
      'Both watches list a 1.96" AMOLED display.',
      "boAt Ultima Vogue 2: ₹2,799 — metal build, Bluetooth calling, Type-C charging.",
      "Noise ColorFit Ultra 4: ₹5,999 — 600-nit AMOLED with always-on display, up to 7 days battery, functional crown and AI features.",
      "Pick the boAt for value; pick the Noise if outdoor brightness and the extra software features matter to you.",
    ],
    body: [
      { type: "h2", id: "quick-answer", text: "The quick answer" },
      {
        type: "p",
        text: "If you mostly want an AMOLED screen, notifications and calling on your wrist, the boAt Ultima Vogue 2 at ₹2,799 covers it for less than half the price of the Noise. The Noise ColorFit Ultra 4 at ₹5,999 is for buyers who want a brighter (600-nit) always-on display, a functional crown and Noise's AI features.",
      },
      { type: "products", slugs: ["boat-ultima-vogue-2", "noise-colorfit-ultra-4"] },
      { type: "h2", id: "comparison", text: "Spec comparison" },
      {
        type: "table",
        caption: "Manufacturer-stated specs; prices from each brand's own store on 25 November 2026",
        head: ["", "boAt Ultima Vogue 2", "Noise ColorFit Ultra 4"],
        rows: [
          ["Price", "₹2,799", "₹5,999"],
          ["MRP", "₹7,999", "₹8,999"],
          ["Display", '1.96" AMOLED', '1.96" AMOLED, 600 nits peak'],
          ["Always-on display", "Not stated", "Yes"],
          ["Build", "Metal", "Not stated"],
          ["Bluetooth calling", "Yes", "Not stated on product page summary"],
          ["Health tracking", "Health monitoring (not itemised)", "Heart rate, SpO₂, stress, sleep"],
          ["Battery (claimed)", "Not stated", "Up to 7 days"],
          ["Charging", "Type-C", "Type-C"],
          ["Extras", "—", "Functional crown, shortcut button, AI transcription, voice commands"],
        ],
      },
      { type: "h2", id: "display", text: "Display: same size, different brightness claim" },
      {
        type: "p",
        text: "Size is identical on paper. Noise states a 600-nit peak and an always-on mode; boAt does not publish a brightness figure on the product page. If you are outdoors in Indian afternoon sun a lot, the published brightness figure is the safer bet.",
      },
      { type: "h2", id: "health", text: "Health tracking: useful, not medical" },
      {
        type: "p",
        text: "Wrist-based heart rate, SpO₂ and stress readings on budget watches are estimates for trends, not medical measurements. Neither brand positions these as medical devices. If you need accurate readings for a health condition, use a certified device and talk to a doctor.",
      },
      { type: "h2", id: "who-should-buy", text: "Who should buy which" },
      {
        type: "ul",
        items: [
          "First smartwatch, tight budget: boAt Ultima Vogue 2.",
          "You want the watch to stay visible without a wrist flick: Noise ColorFit Ultra 4 (always-on display).",
          "Battery life matters and you want a stated figure: Noise ColorFit Ultra 4 (up to 7 days, per Noise).",
          "Under ₹1,500: Noise sells the ColorFit Kore (₹1,299) and ColorFit Pulse Air (₹1,399), but its product pages did not list full specs when we checked, so we can't compare them fairly yet.",
        ],
      },
    ],
    faq: [
      {
        question: "Which is cheaper, boAt Ultima Vogue 2 or Noise ColorFit Ultra 4?",
        answer: "On 25 November 2026 the boAt Ultima Vogue 2 was ₹2,799 on boAt's store and the Noise ColorFit Ultra 4 was ₹5,999 on Noise's store.",
      },
      {
        question: "Do both have AMOLED displays?",
        answer: 'Yes. Both brands list a 1.96" AMOLED display. Noise additionally states 600 nits peak brightness and an always-on display.',
      },
    ],
    sources: [
      { name: "boAt — Ultima Vogue 2 product page", url: "https://www.boat-lifestyle.com/products/boat-ultima-vogue-2" },
      { name: "Noise — ColorFit Ultra 4 product page", url: "https://www.gonoise.com/products/noise-colorfit-ultra-4-smartwatch" },
    ],
    methodology:
      "Specification comparison based on each manufacturer's product page, with prices read from the brands' own online stores on 25 November 2026. We have not tested these watches hands-on.",
    productSlugs: ["boat-ultima-vogue-2", "noise-colorfit-ultra-4"],
  },

  // ─────────────────────────────────────────────────────────── TECHNOLOGY
  {
    id: "a-check-phone-imei-sanchar-saathi",
    slug: "check-phone-genuine-imei-sanchar-saathi",
    title: "How to check if a phone is genuine using its IMEI (and block it if it's stolen)",
    seoTitle: "Check IMEI on Sanchar Saathi and Block a Lost Phone",
    subtitle: "The government's Sanchar Saathi service lets you verify any handset by SMS in a minute, and block a lost or stolen phone across every network in India.",
    excerpt:
      "Buying a used phone? Send one SMS to 14422 to check its IMEI. Lost your phone? Here's how to block it on CEIR via Sanchar Saathi, and how to unblock it later.",
    category: "technology",
    tags: ["Sanchar Saathi", "IMEI", "CEIR", "Used Phones", "How To"],
    publishedAt: "2026-11-25T09:00:00+05:30",
    heroImage: unsplash("1511707171634-5f897ff02aa9"),
    heroImageAlt: "Smartphone showing app icons on a desk",
    keyTakeaways: [
      "Dial *#06# to see a phone's IMEI.",
      "Check it by SMS: send KYM <15-digit IMEI> to 14422, or use the Sanchar Saathi portal/app.",
      "Lost or stolen phone: file a police report, get a duplicate SIM, then submit a block request on Sanchar Saathi (CEIR).",
      "A blocked phone cannot be used on any Indian network. You can unblock it after informing the police it was found.",
    ],
    body: [
      { type: "h2", id: "what-is-sanchar-saathi", text: "What Sanchar Saathi is" },
      {
        type: "p",
        text: "Sanchar Saathi is a citizen portal and app from the Department of Telecommunications (DoT). Two of its services matter most to phone owners: KYM (Know Your Mobile), which checks whether an IMEI is genuine and not blacklisted, and CEIR (Central Equipment Identity Register), which blocks lost or stolen phones across all networks.",
      },
      { type: "h2", id: "find-imei", text: "Step 1: Find the IMEI" },
      {
        type: "ul",
        items: [
          "Dial *#06# on the phone. The IMEI (15 digits) appears on screen. Dual-SIM phones show two.",
          "It is also printed on the box and in Settings → About phone.",
          "For a used phone, make sure the IMEI on screen matches the box. A mismatch is a red flag.",
        ],
      },
      { type: "h2", id: "check-imei", text: "Step 2: Check the IMEI (KYM)" },
      {
        type: "ol",
        items: [
          "Open your SMS app.",
          "Type KYM, a space, then the 15-digit IMEI.",
          "Send it to 14422.",
          "Read the reply. It shows the brand and model registered to that IMEI, and whether it is blacklisted, duplicate or already in use.",
        ],
      },
      {
        type: "callout",
        title: "Before you pay for a used phone",
        text: "If the model in the reply doesn't match the phone in your hand, or the IMEI is flagged as blacklisted or duplicate, don't buy it.",
      },
      { type: "h2", id: "block-lost-phone", text: "Step 3: Block a lost or stolen phone" },
      {
        type: "ol",
        items: [
          "File a police complaint and keep a copy (FIR/complaint number).",
          "Get a duplicate SIM for your lost number from your operator. The block request needs an OTP on that number; it may take up to 24 hours after SIM activation before OTPs work.",
          "On Sanchar Saathi, choose the option to block your lost/stolen mobile and fill in the phone details, police report and ID proof.",
          "Save the Request ID you receive. You'll need it to check status or unblock.",
        ],
      },
      {
        type: "p",
        text: "Once processed, the handset is blocked within about 24 hours and can't be used on any network in India. Police can still trace it.",
      },
      { type: "h2", id: "unblock", text: "Step 4: Unblock it if you get it back" },
      {
        type: "p",
        text: "Inform the police that the phone has been recovered, then use the unblock option on Sanchar Saathi with your Request ID.",
      },
    ],
    faq: [
      {
        question: "What is the SMS number to check IMEI in India?",
        answer: "Send KYM followed by the 15-digit IMEI to 14422.",
      },
      {
        question: "Can a blocked phone be tracked?",
        answer: "Yes. According to the Department of Telecommunications, blocking does not stop police from tracing the device.",
      },
      {
        question: "Do I need a police report to block my phone?",
        answer: "Yes. The block request on Sanchar Saathi asks for the police report details along with ID proof.",
      },
    ],
    sources: [
      { name: "Sanchar Saathi (Department of Telecommunications)", url: "https://www.sancharsaathi.gov.in/" },
      { name: "CEIR — Sanchar Saathi", url: "https://ceir.sancharsaathi.gov.in/Home/index.jsp" },
      { name: "National Government Services Portal — Verify mobile device using IMEI", url: "https://services.india.gov.in/service/detail/verify-mobile-device-using-imei-number" },
      { name: "PIB — Ministry of Communications release on Sanchar Saathi", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1924552" },
    ],
    methodology: "Compiled from the Department of Telecommunications' Sanchar Saathi portal and official government releases.",
  },

  // ─────────────────────────────────────────────────────────── AI TOOLS
  {
    id: "a-free-ai-offers-india-status",
    slug: "free-chatgpt-gemini-perplexity-offers-india-status",
    title: "Free ChatGPT Go, Gemini Pro and Perplexity Pro in India: what's still running (November 2026)",
    seoTitle: "Free ChatGPT Go, Gemini & Perplexity Pro Offers in India",
    subtitle: "The free AI years handed out in 2025 are ending. Here's what has closed, what renews at a price, and how to avoid a surprise charge.",
    excerpt:
      "OpenAI's free ChatGPT Go year and Airtel's Perplexity Pro offer have closed to new sign-ups, and early claimants are reaching renewal. Here's the status, and how to cancel before you're billed.",
    category: "ai-tools",
    tags: ["ChatGPT Go", "Gemini", "Perplexity", "Jio", "Airtel"],
    publishedAt: "2026-11-25T08:30:00+05:30",
    heroImage: unsplash("1677442136019-21780ecad995"),
    heroImageAlt: "Abstract illustration of artificial intelligence",
    featured: true,
    trending: true,
    keyTakeaways: [
      "ChatGPT Go free year: closed to new users on 21 January 2026, per OpenAI's release notes. It renews at ₹399/month unless you cancel.",
      "Perplexity Pro via Airtel: promotion ended 16 January 2026, per Perplexity's help centre. 12-month claims from mid-2025 are expiring.",
      "Google AI Pro (Gemini) via Jio: reports disagree on whether new sign-ups are still open — check the MyJio app.",
      "Set a reminder a few days before your free year ends and cancel in the app store or account settings if you don't want to pay.",
    ],
    body: [
      { type: "h2", id: "why-it-matters", text: "Why this matters now" },
      {
        type: "p",
        text: "In 2025, three big AI subscriptions were offered free to Indian users for up to a year: ChatGPT Go directly from OpenAI, Perplexity Pro through Airtel, and Google's AI Pro plan (Gemini) through Jio. Most people who claimed these in mid-to-late 2025 are now reaching the end of the free period.",
      },
      { type: "h2", id: "status", text: "Status of each offer" },
      {
        type: "table",
        caption: "Compiled 25 November 2026 from official help pages and news reports",
        head: ["Offer", "New sign-ups", "What happens at the end"],
        rows: [
          ["ChatGPT Go (OpenAI)", "Closed 21 Jan 2026", "Renews at ₹399/month unless cancelled"],
          ["Perplexity Pro (via Airtel)", "Closed 16 Jan 2026", "Free year ends; check your Perplexity billing settings"],
          ["Google AI Pro / Gemini (via Jio)", "Reports conflict", "Check the MyJio app for your plan's end date"],
        ],
      },
      { type: "h2", id: "avoid-charges", text: "How to avoid an unexpected charge" },
      {
        type: "ol",
        items: [
          "Find the date you claimed the offer (check your email for the welcome message).",
          "Open the subscription where you're billed — Google Play, the App Store, or the provider's website account page.",
          "If you don't want to pay, cancel auto-renewal before the end date. You normally keep access until the paid period would start.",
          "Remove saved cards or UPI mandates you don't recognise from the subscription.",
        ],
      },
      { type: "h2", id: "free-alternatives", text: "If you don't want to pay" },
      {
        type: "p",
        text: "ChatGPT, Gemini and Perplexity all still have free tiers with daily limits. For most everyday tasks — drafting messages, summarising articles, quick research — the free tiers are enough. Paid plans mainly add higher limits, newer models and features such as longer file uploads.",
      },
    ],
    faq: [
      {
        question: "Is ChatGPT Go still free in India?",
        answer: "No new free sign-ups. OpenAI's release notes say the 12-month free ChatGPT Go offer ended on 21 January 2026. Existing users renew at ₹399 per month unless they cancel.",
      },
      {
        question: "Is Perplexity Pro still free with Airtel?",
        answer: "Perplexity's help centre says the Airtel promotion ended on 16 January 2026. People who claimed it earlier keep it until their 12 months run out.",
      },
      {
        question: "Is Gemini Pro still free with Jio?",
        answer: "Published reports conflict on whether new Jio sign-ups are still accepted. Check the MyJio app, which shows the current offer and your plan's end date.",
      },
    ],
    sources: [
      { name: "OpenAI — ChatGPT release notes", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes" },
      { name: "Perplexity Help Center", url: "https://www.perplexity.ai/help-center" },
      { name: "Dataquest India — Free AI tools in India 2026", url: "https://www.dqindia.com/data-and-ai/free-ai-tools-in-india-are-gemini-chatgpt-perplexity-really-free-in-2026-10965188" },
      { name: "Croma Unboxed — Jio's Gemini vs Airtel's Perplexity vs ChatGPT Go", url: "https://www.croma.com/unboxed/jio-vs-airtel-vs-chatgpt-go" },
    ],
    methodology:
      "Compiled from the providers' official help pages and news coverage on 25 November 2026. Offer terms change; confirm in your own account.",
  },

  // ─────────────────────────────────────────────────────────── MONEY
  {
    id: "a-upi-circle-explained",
    slug: "upi-circle-explained",
    title: "UPI Circle explained: let family pay from your account, with limits you control",
    seoTitle: "UPI Circle Explained: Delegation, Limits and Setup",
    subtitle: "UPI Circle lets someone without their own bank-linked UPI pay from your account. Here's how full and partial delegation work, and the limits.",
    excerpt:
      "UPI Circle lets a primary user add up to five trusted people who can make UPI payments from the primary user's account — either with approval for every payment, or freely within a monthly limit.",
    category: "money",
    tags: ["UPI", "UPI Circle", "NPCI", "BHIM", "Payments"],
    publishedAt: "2026-11-25T07:30:00+05:30",
    heroImage: unsplash("1556742049-0cfed4f6a45d"),
    heroImageAlt: "Customer paying with a smartphone at a shop counter",
    keyTakeaways: [
      "A primary UPI user can add up to five secondary users.",
      "Partial delegation: every payment needs the primary user's approval with their UPI PIN.",
      "Full delegation: the secondary user pays without approval, within a monthly limit of up to ₹15,000.",
      "A secondary user can be linked to only one primary user.",
    ],
    body: [
      { type: "h2", id: "what-is-upi-circle", text: "What UPI Circle is" },
      {
        type: "p",
        text: "UPI Circle is an NPCI feature that lets you (the primary user) authorise trusted people (secondary users) to make UPI payments from your bank account. It is designed for family members who don't have their own bank account linked to UPI — for example, elderly parents or college students.",
      },
      { type: "h2", id: "two-types", text: "Full vs partial delegation" },
      {
        type: "table",
        head: ["", "Partial delegation", "Full delegation"],
        rows: [
          ["Who approves each payment", "Primary user, with UPI PIN", "No approval needed"],
          ["Spending limit", "Each payment approved individually", "Monthly limit set by primary user, up to ₹15,000"],
          ["Best for", "Occasional payments you want to see first", "Regular small spends (groceries, fees, travel)"],
        ],
      },
      {
        type: "p",
        text: "Some apps also apply a per-transaction cap for full delegation (Google Pay's guide cites ₹5,000 per transaction). NPCI's own FAQ is the reference to check for the current limits in your app.",
      },
      { type: "h2", id: "how-to-set-up", text: "How to set it up" },
      {
        type: "ol",
        items: [
          "Open a UPI app that supports UPI Circle (such as BHIM, Google Pay or PhonePe) and find the UPI Circle option.",
          "Add the person by scanning their UPI QR code or entering their UPI ID. You may be asked to confirm you know them personally.",
          "Choose partial or full delegation.",
          "For full delegation, set the monthly limit (up to ₹15,000) and how long the permission lasts, then confirm with your UPI PIN.",
          "The secondary user accepts the invitation in their own app.",
        ],
      },
      { type: "h2", id: "safety", text: "Safety tips" },
      {
        type: "ul",
        items: [
          "Only add people you know well. Payments under full delegation leave your account without asking you.",
          "Start with a low monthly limit and raise it later.",
          "You can remove a secondary user or change the limit at any time from the same UPI Circle screen.",
          "Check your bank statement: every Circle payment is debited from your account.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the UPI Circle limit?",
        answer: "With full delegation, the primary user can set a monthly limit of up to ₹15,000 per secondary user. With partial delegation, each payment is approved individually by the primary user.",
      },
      {
        question: "How many people can I add to UPI Circle?",
        answer: "A primary user can add up to five secondary users. Each secondary user can be linked to only one primary user.",
      },
      {
        question: "Does the secondary user need a bank account?",
        answer: "No. UPI Circle is designed for people who don't have their own bank account linked to UPI. They pay from the primary user's account.",
      },
    ],
    sources: [
      { name: "NPCI — UPI Circle FAQs", url: "https://npci.org.in/what-we-do/upi-circle/faqs" },
      { name: "Business Today — BHIM introduces UPI Circle full delegation", url: "https://www.businesstoday.in/personal-finance/news/story/bhim-introduces-upi-circle-delegation-for-seniors-young-users-to-transact-independently-within-preset-limits-503697-2025-11-25" },
      { name: "Business Standard — How to use Google Pay's UPI Circle", url: "https://business-standard.com/finance/personal-finance/how-to-make-payments-with-google-pay-s-upi-circle-a-complete-guide-124090200230_1.html" },
      { name: "Paytm — UPI Circle transaction limits", url: "https://paytm.com/blog/payments/upi/what-is-upi-circle-transaction-limits" },
    ],
    methodology: "Compiled from NPCI's UPI Circle FAQ and payment-app guides. Limits can differ slightly between apps; NPCI is the reference.",
  },
  {
    id: "a-free-credit-report-india",
    slug: "free-credit-report-india-cibil-experian-equifax-crif",
    title: "How to get your credit report free in India — from all four bureaus",
    seoTitle: "Free Credit Report in India: CIBIL, Experian & More",
    subtitle: "RBI rules entitle you to one free full credit report a year from each of India's four credit bureaus. That's four free checks a year if you stagger them.",
    excerpt:
      "Every credit bureau in India must give you one free full credit report, with score, once a year. Here's how to claim it from TransUnion CIBIL, Experian, Equifax and CRIF High Mark — and why checking never hurts your score.",
    category: "money",
    tags: ["CIBIL", "Credit Score", "Credit Report", "RBI", "Personal Finance"],
    publishedAt: "2026-11-24T18:00:00+05:30",
    heroImage: unsplash("1551288049-bebda4e38f71"),
    heroImageAlt: "Laptop screen showing financial charts",
    keyTakeaways: [
      "Since 1 January 2017, RBI requires each credit bureau to provide one free full credit report, with score, once a year on request.",
      "India has four RBI-registered credit bureaus: TransUnion CIBIL, Experian, Equifax and CRIF High Mark.",
      "Get each one directly from the bureau's official website — not a third-party site asking for payment.",
      "Checking your own report is a soft enquiry and does not lower your score.",
    ],
    body: [
      { type: "h2", id: "your-right", text: "Your right to a free report" },
      {
        type: "p",
        text: "The Reserve Bank of India requires every Credit Information Company (CIC) to give each individual one free full credit report, including the credit score, once a year after verifying their identity. The rule has applied since 1 January 2017.",
      },
      { type: "h2", id: "four-bureaus", text: "The four credit bureaus" },
      {
        type: "table",
        head: ["Bureau", "Where to get the free report"],
        rows: [
          ["TransUnion CIBIL", "cibil.com — free score & report link on the homepage"],
          ["Experian", "experian.in — free credit report link lower down the homepage"],
          ["Equifax", "equifax.co.in — free credit report section"],
          ["CRIF High Mark", "crifhighmark.com — free report request"],
        ],
      },
      {
        type: "callout",
        title: "Stagger them",
        text: "Request one bureau every three months — CIBIL in January, Experian in April, Equifax in July, CRIF in October. You get a near-continuous view of your credit for free.",
      },
      { type: "h2", id: "how-to-request", text: "How to request it" },
      {
        type: "ol",
        items: [
          "Go to the bureau's official website directly (type the address; don't click ads).",
          "Choose the free annual report option, not a paid plan.",
          "Enter your name, PAN, date of birth and mobile number, and verify with OTP. You may be asked identity questions about your loans or cards.",
          "Download the report and check every account and enquiry listed.",
        ],
      },
      { type: "h2", id: "what-to-check", text: "What to check in the report" },
      {
        type: "ul",
        items: [
          "Accounts you don't recognise — a possible sign of identity misuse.",
          "Loans you've closed still showing as active.",
          "Late payments you believe are wrong.",
          "Hard enquiries from lenders you never applied to.",
        ],
      },
      {
        type: "p",
        text: "If something is wrong, raise a dispute on the same bureau's website. The bureau checks with the lender and updates the record if it's an error.",
      },
    ],
    faq: [
      {
        question: "How many free credit reports can I get in a year?",
        answer: "One free full report per year from each of the four bureaus — TransUnion CIBIL, Experian, Equifax and CRIF High Mark — so up to four a year.",
      },
      {
        question: "Does checking my CIBIL score reduce it?",
        answer: "No. Checking your own score is a soft enquiry and does not affect it. Only lender enquiries when you apply for credit are hard enquiries.",
      },
      {
        question: "When can I get my next free CIBIL report?",
        answer: "CIBIL says that if you used your free report on or after 1 January 2026, you become eligible again on 1 January 2027.",
      },
    ],
    sources: [
      { name: "RBI — Notification on free full credit report (2016)", url: "https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=10590" },
      { name: "TransUnion CIBIL — Free CIBIL score", url: "https://cibil.com/freecibilscore" },
      { name: "Business Standard — CIBIL to provide one free credit report a year", url: "https://www.business-standard.com/article/economy-policy/cibil-to-provide-one-free-credit-report-a-year-raghuram-rajan-116072200201_1.html" },
    ],
    methodology: "Based on the RBI notification and the bureaus' own websites.",
  },

  // ─────────────────────────────────────────────────────────── LIFESTYLE
  {
    id: "a-sunscreen-label-guide",
    slug: "sunscreen-spf-pa-explained-india",
    title: "SPF, PA++++ and 'broad spectrum': how to read a sunscreen label in India",
    seoTitle: "SPF vs PA++++ Explained — How to Choose Sunscreen for Indian Skin",
    subtitle: "SPF is about burning. PA is about tanning and pigmentation. For most Indian skin, the second matters at least as much as the first.",
    excerpt:
      "SPF measures UVB protection; the PA rating measures UVA, the rays behind tanning and pigmentation. Here's what the numbers mean, what to look for, and how much to apply.",
    category: "lifestyle",
    tags: ["Sunscreen", "Skincare", "SPF", "PA++++"],
    publishedAt: "2026-11-24T12:00:00+05:30",
    heroImage: unsplash("1556228720-195a672e8a03"),
    heroImageAlt: "Skincare tube on a white background",
    keyTakeaways: [
      "SPF rates protection from UVB (sunburn). SPF 30 blocks about 97% of UVB; SPF 50 about 98%.",
      "PA (PA+ to PA++++) rates protection from UVA (tanning, ageing, pigmentation). More plus signs = more UVA protection.",
      "'Broad spectrum' means it covers both UVA and UVB.",
      "For daily use in Indian conditions, look for SPF 30–50 with PA+++ or PA++++, and reapply every two to three hours outdoors.",
    ],
    body: [
      { type: "h2", id: "spf", text: "SPF: protection from burning" },
      {
        type: "p",
        text: "SPF (Sun Protection Factor) measures protection against UVB rays, which cause sunburn. The scale isn't linear: SPF 30 blocks roughly 97% of UVB and SPF 50 roughly 98%. Beyond 50, the extra protection is small.",
      },
      { type: "h2", id: "pa-rating", text: "PA: protection from tanning and pigmentation" },
      {
        type: "p",
        text: "UVA rays penetrate deeper and are linked to tanning, pigmentation and skin ageing. The PA rating (originally a Japanese system, now common on Indian labels) runs from PA+ to PA++++. Because pigmentation is a common concern for Indian skin, dermatologists often say the PA rating matters as much as the SPF number.",
      },
      { type: "h2", id: "broad-spectrum", text: "'Broad spectrum'" },
      {
        type: "p",
        text: "Broad spectrum means the sunscreen protects against both UVA and UVB. A product can be SPF 50 and still have weak UVA protection, so check for a PA rating or a broad-spectrum claim — not SPF alone.",
      },
      { type: "h2", id: "what-to-buy", text: "What to look for" },
      {
        type: "table",
        head: ["Situation", "Look for"],
        rows: [
          ["Mostly indoors, short commute", "SPF 30, PA+++"],
          ["Outdoors daily, two-wheeler commute", "SPF 50, PA++++"],
          ["Pigmentation or melasma concerns", "SPF 50, PA++++, and ask a dermatologist"],
          ["Oily or acne-prone skin", "Gel or fluid textures labelled non-comedogenic"],
        ],
      },
      { type: "h2", id: "how-much", text: "How much, and how often" },
      {
        type: "ul",
        items: [
          "Use enough: a common guide is two finger-lengths for the face and neck.",
          "Apply 15 minutes before going out.",
          "Reapply every two to three hours outdoors, and after sweating or swimming.",
          "Use it on cloudy days too — UVA passes through clouds and windows.",
        ],
      },
    ],
    faq: [
      {
        question: "Is SPF 50 better than SPF 30?",
        answer: "SPF 50 blocks about 98% of UVB versus about 97% for SPF 30 — a small difference. Applying enough and reapplying matters more than the jump from 30 to 50.",
      },
      {
        question: "What does PA++++ mean?",
        answer: "PA++++ is the highest PA rating for UVA protection, the rays linked to tanning and pigmentation.",
      },
    ],
    sources: [
      { name: "Deccan Chronicle — The SPF number game (dermatologist interview)", url: "https://deccanchronicle.com/tabloid/hyderabad-chronicle/the-spf-number-game-1895582" },
      { name: "Elle India — SPF 101: protection and reapplication", url: "https://elle.in/beauty/spf-101-summer-protection-reapplication-why-your-sunscreen-matters-7772102" },
      { name: "The Deconstruct — What is PA in sunscreen", url: "https://thedeconstruct.in/blogs/skin-information/what-is-pa-in-sunscreen" },
    ],
    methodology:
      "General skincare information compiled from published dermatologist guidance. This is not medical advice — see a dermatologist for skin conditions.",
  },

  // ─────────────────────────────────────────────────────────── ENTERTAINMENT
  {
    id: "a-ott-releases-nov-25-2026",
    slug: "ott-releases-this-week-november-25-2026",
    title: "New on OTT this week (25–27 November 2026): Drishyam, Blade Runner 2099 and more",
    seoTitle: "OTT Releases This Week in India (25–27 Nov 2026)",
    subtitle: "What's arriving on Netflix, Prime Video, JioHotstar, SonyLIV and Sun NXT this week.",
    excerpt:
      "Ajay Devgn's Drishyam film lands on Netflix, Prime Video drops Blade Runner 2099, JioHotstar has Dhai Chaal, and SonyLIV brings Hanuman Ansh. Here's the week at a glance.",
    category: "entertainment",
    tags: ["OTT", "Netflix", "Prime Video", "JioHotstar", "SonyLIV"],
    publishedAt: "2026-11-25T13:00:00+05:30",
    heroImage: unsplash("1522869635100-9f4c5e86aa37"),
    heroImageAlt: "Hand holding a TV remote in front of a streaming app",
    trending: true,
    keyTakeaways: [
      "Netflix: Drishyam: The Conclusion (Hindi film, Ajay Devgn) from 27 November, after its 2 October theatrical release.",
      "Prime Video: Blade Runner 2099 (limited series) from 25 November.",
      "JioHotstar: Dhai Chaal (Hindi drama) from 27 November.",
      "SonyLIV: Hanuman Ansh from 27 November.",
    ],
    body: [
      { type: "h2", id: "this-week", text: "This week's releases" },
      {
        type: "table",
        caption: "Dates as announced; platforms sometimes shift release times",
        head: ["Title", "Platform", "Date", "Type"],
        rows: [
          ["Blade Runner 2099", "Prime Video", "25 Nov", "Series (English)"],
          ["Drishyam: The Conclusion", "Netflix", "27 Nov", "Film (Hindi)"],
          ["Dhai Chaal", "JioHotstar", "27 Nov", "Drama (Hindi)"],
          ["Hanuman Ansh", "SonyLIV", "27 Nov", "Film"],
          ["Enemy of the Smuggler", "Sun NXT", "27 Nov", "Film (Tamil, Telugu)"],
        ],
      },
      { type: "h2", id: "pick-of-the-week", text: "If you watch one thing" },
      {
        type: "p",
        text: "Drishyam: The Conclusion is the obvious pick for Hindi viewers who followed the earlier films and missed it in theatres. For English drama, Blade Runner 2099 is a limited series set decades after the films, starring Michelle Yeoh and Hunter Schafer.",
      },
      {
        type: "callout",
        title: "Before you press play",
        text: "Release dates come from platform announcements and entertainment press, and occasionally move. If a title isn't showing, check the platform's 'Coming soon' row.",
      },
    ],
    faq: [
      {
        question: "When is Drishyam: The Conclusion on Netflix?",
        answer: "Reports list 27 November 2026 for its Netflix release, after the film's theatrical release on 2 October 2026.",
      },
      {
        question: "Where can I watch Blade Runner 2099?",
        answer: "Blade Runner 2099 streams on Prime Video, with a release listed for 25 November 2026.",
      },
    ],
    sources: [
      { name: "IWMBuzz — OTT releases this week, 25–28 November 2026", url: "https://www.iwmbuzz.com/digital/editorial-digital/ott-releases-this-week-november-25-28-2026-hindi-south-english-titles-to-watch-across-netflix-jiohotstar-more/2026/11/25" },
      { name: "Pune Pulse — 12 new OTT releases, 25–27 November", url: "https://mypunepulse.com/ott-releases-this-week-from-ajay-devgns-drishyam-3-to-hanuman-ansh-and-spider-man-check-12-new-releases-from-november-25-to-27/" },
      { name: "Vi — OTT releases this week", url: "https://www.myvi.in/blog/ott-releases-this-week" },
    ],
    methodology: "Compiled from platform announcements as reported by entertainment outlets on 25 November 2026.",
  },

  // ─────────────────────────────────────────────────────────── TRAVEL
  {
    id: "a-digiyatra-explained",
    slug: "digiyatra-explained-how-it-works",
    title: "DigiYatra explained: how face-scan airport entry works, and what to check first",
    seoTitle: "DigiYatra App Explained — How It Works, How to Register, Privacy",
    subtitle: "Register once with Aadhaar, link your boarding pass, and walk through entry and security gates with a face scan. Here's the process and the questions to ask.",
    excerpt:
      "DigiYatra lets domestic flyers use face recognition instead of showing ID and boarding passes at airport gates. Here's how to register, how it works at the airport, and what to know about your data.",
    category: "travel",
    tags: ["DigiYatra", "Airports", "Flying", "Aadhaar"],
    publishedAt: "2026-11-24T09:00:00+05:30",
    heroImage: unsplash("1436491865332-7a61a109cc05"),
    heroImageAlt: "Aircraft wing above the clouds",
    keyTakeaways: [
      "DigiYatra is a facial-recognition boarding system run by the DigiYatra Foundation under the Ministry of Civil Aviation.",
      "It's voluntary: you can always use your ID and boarding pass at the regular counters.",
      "You register once in the DigiYatra app using Aadhaar, then add each boarding pass.",
      "Airport coverage keeps expanding — check the app for the current list before relying on it.",
    ],
    body: [
      { type: "h2", id: "what-it-is", text: "What DigiYatra is" },
      {
        type: "p",
        text: "DigiYatra replaces the ID-and-boarding-pass check at airport entry, security and (at some airports) boarding with a face scan. It is run by the DigiYatra Foundation under the Ministry of Civil Aviation's DigiYatra policy and launched in December 2022.",
      },
      { type: "h2", id: "register", text: "How to register" },
      {
        type: "ol",
        items: [
          "Install the official DigiYatra app from the Play Store or App Store (publisher: DigiYatra Foundation).",
          "Verify your mobile number.",
          "Add your identity using Aadhaar (via DigiLocker or Aadhaar OTP) and take a selfie.",
          "Before each trip, add your boarding pass by scanning it or importing it.",
          "Share your credential with the departure airport when the app asks.",
        ],
      },
      { type: "h2", id: "at-the-airport", text: "At the airport" },
      {
        type: "ul",
        items: [
          "Use the DigiYatra lane at the entry gate and look at the camera.",
          "Use the DigiYatra lane at security if available.",
          "Carry your physical ID anyway — staff may still ask, and you'll need it if a gate isn't working.",
        ],
      },
      { type: "h2", id: "privacy", text: "Privacy: what to know" },
      {
        type: "p",
        text: "Under the DigiYatra policy, your credentials are stored in a wallet on your phone and shared with the airport for your journey, rather than held in a central database. Data handling around DigiYatra has been the subject of public debate and litigation, so read the app's privacy policy, and remember the service is optional.",
      },
    ],
    faq: [
      {
        question: "Is DigiYatra mandatory?",
        answer: "For domestic travellers it is voluntary. You can always use your ID and boarding pass at regular counters.",
      },
      {
        question: "Which airports have DigiYatra?",
        answer: "The list keeps growing. Check the DigiYatra app for the current airports before relying on it.",
      },
    ],
    sources: [
      { name: "Ministry of Civil Aviation — DigiYatra policy (PDF)", url: "https://civilaviation.gov.in/sites/default/files/2023-07/Digi Yatra Policy (DIGI YATRA).pdf" },
      { name: "Ministry of Civil Aviation", url: "https://www.civilaviation.gov.in/node/6041" },
      { name: "Business Standard — DigiYatra to expand to more airports", url: "https://www.business-standard.com/industry/aviation/digi-yatra-to-expand-to-15-more-airports-this-fiscal-125060901173_1.html" },
    ],
    methodology: "Based on the Ministry of Civil Aviation's DigiYatra policy and news coverage. Check the app for current airports.",
  },
  {
    id: "in-fastag-annual-pass",
    slug: "fastag-annual-pass-how-it-works",
    title: "FASTag Annual Pass: ₹3,000 for 200 toll trips — who it suits and how to activate it",
    seoTitle: "FASTag Annual Pass: ₹3,000 for 200 Trips, How to Activate",
    subtitle: "A prepaid pass for private cars on national highways. It's great value for frequent highway drivers — and pointless for some others.",
    excerpt:
      "The FASTag Annual Pass costs ₹3,000 and covers 200 toll crossings or one year on NHAI national highways and expressways. How it works, where it doesn't apply, and how to activate it on Rajmargyatra.",
    category: "travel",
    tags: ["FASTag", "NHAI", "Highways", "Toll"],
    publishedAt: "2026-11-27T14:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A driver's hands on the steering wheel at dusk",
    keyTakeaways: [
      "Price at launch (15 August 2025): ₹3,000, for private cars, jeeps and vans.",
      "Valid for 200 toll crossings or one year from activation, whichever comes first.",
      "Works only at NHAI-run national highway and national expressway plazas — not on state-run roads such as Mumbai–Pune or Samruddhi.",
      "Activate only via the Rajmargyatra app or the NHAI website; it usually reflects within 2 hours.",
    ],
    body: [
      { type: "h2", id: "what", text: "What you get" },
      {
        type: "p",
        text: "The Annual Pass is loaded onto your existing FASTag. Each crossing at an eligible plaza counts as one trip. After 200 trips or one year, the tag goes back to normal balance-based payment, and you can buy the pass again.",
      },
      { type: "h2", id: "worth-it", text: "Is it worth it?" },
      {
        type: "ul",
        items: [
          "At ₹3,000 for 200 crossings, each trip costs ₹15 — far less than most car toll rates on national highways.",
          "It suits people who regularly drive on NHAI highways, for commuting or frequent intercity trips.",
          "It doesn't help if most of your tolls are on state highways or state-run expressways, where the pass isn't valid.",
          "Commercial vehicles are not eligible.",
        ],
      },
      { type: "h2", id: "activate", text: "How to activate" },
      {
        type: "ol",
        items: [
          "Open the Rajmargyatra app or the NHAI website and go to the Annual Pass section.",
          "Enter your vehicle number and FASTag details — they must match your RC.",
          "Pay by UPI, card or net banking.",
          "The pass is activated on your FASTag, usually within 2 hours. If not, call the NHAI helpline on 1033.",
        ],
      },
      { type: "callout", title: "Beware of fake pass sellers", text: "Buy only through Rajmargyatra or NHAI. Websites and social media ads offering the pass are a common scam route." },
    ],
    faq: [
      { question: "How much is the FASTag Annual Pass?", answer: "₹3,000 at launch, for 200 toll crossings or one year, whichever comes first." },
      { question: "Is the FASTag Annual Pass valid on all expressways?", answer: "No. It works only at NHAI national highway and expressway plazas, not on state-run expressways." },
    ],
    sources: [
      { name: "NHAI — FASTag Annual Pass FAQs", url: "https://nhai.gov.in/nhai/sites/default/files/mix_file/FAQ_20_jun_25_Hindi.pdf" },
      { name: "Vikaspedia — FASTag Annual Pass user guide and FAQs", url: "https://en.vikaspedia.in/viewcontent/e-governance/digital-payment/fastag-annual-pass-user-guide-and-faqs?lgn=en" },
      { name: "Business Today — FASTag annual pass goes live", url: "https://www.businesstoday.in/personal-finance/news/story/fastag-annual-pass-goes-live-rs3000-gets-you-200-toll-free-nh-trips-heres-how-it-works-489618-2025-08-15" },
    ],
    methodology: "Compiled from NHAI's FAQ, Vikaspedia and Business Today, checked 27 November 2026. Check the Rajmargyatra app for the current price before buying.",
  },
  {
    id: "in-income-tax-act-2025",
    slug: "new-income-tax-act-2025-tax-year-explained",
    title: "The new Income-tax Act, 2025 is in force: what 'Tax Year' means for you",
    seoTitle: "Income-tax Act 2025: What the New 'Tax Year' Means",
    subtitle: "Since 1 April 2026, India's 1961 tax law has been replaced. Here's what actually changes for salaried people and small taxpayers.",
    excerpt:
      "The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026. 'Previous year' and 'assessment year' are now a single 'Tax Year', and section numbers like 80C have changed. What it means when you file.",
    category: "money",
    tags: ["Income Tax", "Income-tax Act 2025", "ITR", "CBDT"],
    publishedAt: "2026-11-27T13:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A calculator and financial documents on a desk",
    keyTakeaways: [
      "The Income-tax Act, 2025 came into force on 1 April 2026, replacing the Income-tax Act, 1961.",
      "'Previous year' and 'assessment year' are replaced by one 'Tax Year' — income from April 2026 to March 2027 is Tax Year 2026-27.",
      "Income earned up to 31 March 2026, and older assessments and appeals, still follow the 1961 Act.",
      "The new Act is about half the length, and familiar section numbers (like 80C) have been renumbered.",
    ],
    body: [
      { type: "h2", id: "tax-year", text: "Tax Year, explained" },
      {
        type: "p",
        text: "Under the old law, income earned in 2025-26 (the 'previous year') was assessed in 2026-27 (the 'assessment year'), which confused many filers. The new Act uses one label: the year you earn the income is the Tax Year. So income from 1 April 2026 to 31 March 2027 belongs to Tax Year 2026-27.",
      },
      { type: "h2", id: "what-stays", text: "What stays the same" },
      {
        type: "ul",
        items: [
          "Your return for income earned up to March 2026 is filed under the 1961 Act's rules.",
          "Tax slabs and rates are set each year by the Finance Act — check the rates for your Tax Year before calculating.",
          "Deductions and exemptions largely carry over, but under new section numbers.",
        ],
      },
      { type: "h2", id: "practical", text: "What to do" },
      {
        type: "ol",
        items: [
          "When your employer or CA refers to deductions, expect new section numbers in forms and Form 16.",
          "Check the Income Tax Department's mapping of old to new sections before claiming a deduction.",
          "Confirm return due dates on the e-filing portal each year — they're notified by the department.",
        ],
      },
      { type: "callout", title: "Not tax advice", text: "For complex situations — capital gains, business income, NRI status — speak to a chartered accountant." },
    ],
    faq: [
      { question: "When did the Income-tax Act, 2025 come into force?", answer: "On 1 April 2026." },
      { question: "What is a Tax Year?", answer: "The financial year in which income is earned. Income from April 2026 to March 2027 is Tax Year 2026-27." },
    ],
    sources: [
      { name: "Income Tax Department — Income-tax Act, 2025 comes into force from 1 April 2026", url: "https://www.incometaxindia.gov.in/w/income-tax-act-2025-comes-into-force-from-1st-april-2026" },
      { name: "Business Today — Income Tax Act 2025 comes into force from April 1", url: "https://www.businesstoday.in/personal-finance/tax/story/income-tax-act-2025-comes-into-force-from-april-1-marks-major-tax-reform-cbdt-523616-2026-04-01" },
    ],
    methodology: "Compiled from the Income Tax Department's announcement and Business Today, checked 27 November 2026. Not tax advice.",
  },
  {
    id: "in-new-aadhaar-app",
    slug: "new-aadhaar-app-features-maadhaar",
    title: "The new Aadhaar app: share your Aadhaar without photocopies, lock biometrics and more",
    seoTitle: "New Aadhaar App: Features, Face Auth and Biometric Lock",
    subtitle: "UIDAI's new app replaces mAadhaar. Here's what it does and how to switch safely.",
    excerpt:
      "UIDAI's new Aadhaar app lets you share verified Aadhaar details by QR code instead of a photocopy, update your mobile number with face authentication, and lock your biometrics. mAadhaar is being retired.",
    category: "technology",
    tags: ["Aadhaar", "UIDAI", "mAadhaar", "Privacy"],
    publishedAt: "2026-11-27T15:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A smartphone home screen with app icons",
    keyTakeaways: [
      "UIDAI rolled out the full new Aadhaar app on 28 January 2026; the older mAadhaar app is being discontinued.",
      "Share Aadhaar details by QR code or with face authentication instead of handing over photocopies.",
      "Lock and unlock your fingerprint, iris and face authentication, and view your authentication history.",
      "Update the mobile number linked to Aadhaar using face authentication.",
    ],
    body: [
      { type: "h2", id: "features", text: "What the app does" },
      {
        type: "ul",
        items: [
          "Stores your Aadhaar as a digital identity and lets you share only the details needed.",
          "QR-code based sharing and verification, so shops and offices don't need a photocopy.",
          "Biometric lock and unlock for fingerprint, iris and face.",
          "Authentication history, so you can spot uses you don't recognise.",
          "Multiple family profiles on one phone.",
        ],
      },
      { type: "h2", id: "switch", text: "How to switch safely" },
      {
        type: "ol",
        items: [
          "Download the app published by UIDAI from the official Play Store or App Store listing — check the developer name.",
          "Verify with the OTP sent to your Aadhaar-linked mobile number, and set up face authentication.",
          "Once it works, uninstall mAadhaar.",
          "Never share OTPs or scan QR codes someone sends you to 'verify' your Aadhaar.",
        ],
      },
      { type: "callout", title: "Lock biometrics when not in use", text: "Locking biometrics blocks fingerprint-based misuse. Unlock briefly when you need biometric authentication, for example at a bank." },
    ],
    faq: [
      { question: "Is mAadhaar being discontinued?", answer: "Yes. UIDAI is replacing it with the new Aadhaar app; switch over and then remove mAadhaar." },
      { question: "Can I update my mobile number in the Aadhaar app?", answer: "Yes, the new app supports mobile number updates using face authentication." },
    ],
    sources: [
      { name: "UIDAI — New Aadhaar App dedicated to the nation", url: "https://www.uidai.gov.in/images/New_Aadhaar_App_Dedicated_to_the_Nation.pdf" },
      { name: "PIB — Ministry of Electronics & IT", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=2219790" },
      { name: "Business Today — mAadhaar discontinued: features of the new Aadhaar app", url: "https://www.businesstoday.in/india/story/maadhaar-app-discontinued-features-of-the-new-aadhaar-app-how-you-can-switch-and-more-539929-2026-06-30" },
    ],
    methodology: "Compiled from UIDAI, PIB and Business Today, checked 27 November 2026.",
  },
  {
    id: "in-ayushman-vay-vandana",
    slug: "ayushman-vay-vandana-card-70-plus",
    title: "Ayushman Vay Vandana card: ₹5 lakh free health cover for everyone aged 70+",
    seoTitle: "Ayushman Vay Vandana Card: ₹5 Lakh Cover for 70+",
    subtitle: "No income limit — every Indian citizen aged 70 or above can get the card. Here's how to apply.",
    excerpt:
      "Under Ayushman Bharat PM-JAY, every citizen aged 70 and above can get ₹5 lakh a year in free hospital cover, regardless of income. Apply on the Ayushman app or portal with Aadhaar e-KYC.",
    category: "money",
    tags: ["Ayushman Bharat", "PM-JAY", "Senior Citizens", "Health"],
    publishedAt: "2026-11-27T16:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A doctor in a white coat holding a stethoscope",
    keyTakeaways: [
      "Eligible: Indian citizens aged 70 or above, with no income criterion.",
      "Cover: ₹5 lakh a year for hospital treatment at empanelled hospitals.",
      "Families already under PM-JAY get this as additional cover for members aged 70+.",
      "Apply via the Ayushman app, the PM-JAY beneficiary portal, empanelled hospitals or Common Service Centres, using Aadhaar e-KYC.",
    ],
    body: [
      { type: "h2", id: "who", text: "Who can get it" },
      { type: "p", text: "Any Indian citizen aged 70 or above, whether rich or poor. Age is verified through Aadhaar. People with private insurance or other government schemes can still enrol, subject to scheme rules on choosing between schemes." },
      { type: "h2", id: "apply", text: "How to apply" },
      {
        type: "ol",
        items: [
          "Download the Ayushman app or visit the PM-JAY beneficiary portal.",
          "Log in with your mobile number and choose the option to enrol a person aged 70+.",
          "Complete Aadhaar OTP and e-KYC, and upload a recent photo if asked.",
          "Once approved, download the Ayushman Vay Vandana card.",
        ],
      },
      { type: "p", text: "Prefer help in person? Visit an empanelled hospital's Ayushman desk or a Common Service Centre with your Aadhaar card." },
      { type: "h2", id: "use", text: "Using the card" },
      {
        type: "ul",
        items: [
          "Show the card at the Ayushman desk of an empanelled hospital before admission.",
          "Treatment covered under the scheme is cashless up to the limit.",
          "Check whether a hospital is empanelled on the PM-JAY website or app.",
        ],
      },
      { type: "callout", title: "It's free", text: "Enrolment costs nothing. Don't pay agents who offer to 'get' the card for you." },
    ],
    faq: [
      { question: "Is there an income limit for the Ayushman Vay Vandana card?", answer: "No. All citizens aged 70 and above are eligible." },
      { question: "How much cover does the card give?", answer: "₹5 lakh a year for hospital treatment at empanelled hospitals." },
    ],
    sources: [
      { name: "Business Today — Ayushman Bharat cards for 70+ seniors: how to apply", url: "https://www.businesstoday.in/personal-finance/insurance/story/govt-rolls-out-ayushman-bharat-cards-for-70-seniors-with-rs-5-lakh-free-treatment-heres-how-to-apply-477945-2025-05-27" },
      { name: "Niva Bupa — Ayushman Vay Vandana card: steps to apply", url: "https://www.nivabupa.com/govt-scheme-articles/ayushman-vay-vandana-card.html" },
      { name: "Angel One — Govt settled over 1 lakh claims under Ayushman Vay Vandana", url: "https://www.angelone.in/news/economy/govt-settled-over-1-lakh-claims-under-ayushman-vay-vandana-scheme-check-how-to-apply" },
    ],
    methodology: "Compiled from Business Today and scheme guides, checked 27 November 2026. Confirm current steps on the PM-JAY portal.",
  },
  {
    id: "in-small-savings-rates-q3-fy27",
    slug: "ppf-scss-sukanya-interest-rates-oct-dec-2026",
    title: "PPF, SCSS, Sukanya rates for October–December 2026: unchanged again",
    seoTitle: "PPF, SCSS & Sukanya Rates Oct–Dec 2026: Unchanged",
    subtitle: "The government held small savings rates for the third quarter of 2026-27. Here's what each scheme pays and who it suits.",
    excerpt:
      "Small savings rates are unchanged for October–December 2026: PPF 7.1%, SCSS and Sukanya Samriddhi 8.2%, NSC 7.7%, post office savings 4%. The next review is due at the end of December.",
    category: "money",
    tags: ["PPF", "SCSS", "Sukanya Samriddhi", "Small Savings"],
    publishedAt: "2026-11-27T18:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A seedling growing from a pile of coins",
    keyTakeaways: [
      "PPF: 7.1%. Senior Citizens Savings Scheme: 8.2%. Sukanya Samriddhi Yojana: 8.2%.",
      "National Savings Certificate: 7.7%. Post office savings account: 4%.",
      "Rates for Q3 FY 2026-27 were kept the same as Q2 by a Finance Ministry order dated 30 September 2026.",
      "Rates are reviewed every quarter; the January–March 2027 rates should be announced around 31 December.",
    ],
    body: [
      { type: "h2", id: "rates", text: "The rates (October–December 2026)" },
      {
        type: "table",
        head: ["Scheme", "Interest rate", "Best for"],
        rows: [
          ["Public Provident Fund (PPF)", "7.1%", "Long-term, tax-free savings"],
          ["Senior Citizens Savings Scheme (SCSS)", "8.2%", "Regular income for those 60+"],
          ["Sukanya Samriddhi Yojana (SSY)", "8.2%", "Savings for a daughter's future"],
          ["National Savings Certificate (NSC)", "7.7%", "Fixed 5-year savings"],
          ["Post office savings account", "4%", "Day-to-day savings"],
        ],
      },
      { type: "h2", id: "how", text: "How rates are set" },
      { type: "p", text: "The Finance Ministry reviews small savings rates every quarter, broadly linked to government bond yields. For PPF and Sukanya, the rate applies to your whole balance and can change each quarter; for fixed schemes like NSC and SCSS, the rate on the day you invest is locked for the term." },
      { type: "callout", title: "Tax treatment differs", text: "PPF and Sukanya interest is tax-free; SCSS and NSC interest is taxable. Compare post-tax returns, especially if you're in a higher tax slab." },
    ],
    faq: [
      { question: "What is the PPF interest rate for October–December 2026?", answer: "7.1%." },
      { question: "What is the SCSS interest rate now?", answer: "8.2% for October–December 2026." },
    ],
    sources: [
      { name: "Business Today — Small savings rates unchanged for Q3 FY27", url: "https://www.businesstoday.in/personal-finance/story/small-savings-scheme-interest-rates-unchanged-for-q3-fy27-check-ppf-scss-ssy-rates-558892-2026-09-30" },
      { name: "Indian Bank — Interest rates for small savings schemes", url: "https://indianbank.bank.in/departments/interest-rates-for-small-savings-schemes/" },
      { name: "Angel One — Small savings rates for October–December 2026", url: "https://www.angelone.in/news/personal-finance/finance-minister-announces-small-savings-interest-rates-for-october-december-2026-quarter" },
    ],
    methodology: "Compiled from the Finance Ministry order as reported by Business Today, Indian Bank and Angel One, checked 27 November 2026. Not investment advice.",
  },
  {
    id: "in-tatkal-aadhaar-otp",
    slug: "tatkal-ticket-aadhaar-otp-rules",
    title: "Booking Tatkal tickets now needs Aadhaar: the rules and how to prepare",
    seoTitle: "Tatkal Booking Rules: Aadhaar Login and OTP Explained",
    subtitle: "Only Aadhaar-authenticated IRCTC users can book Tatkal online, and an OTP is needed at counters and agents too.",
    excerpt:
      "Since July 2025, Tatkal tickets can be booked online only by Aadhaar-authenticated IRCTC users, with an Aadhaar OTP. Agents can't book in the first 30 minutes. How to set up your account before you travel.",
    category: "travel",
    tags: ["Tatkal", "IRCTC", "Indian Railways", "Aadhaar"],
    publishedAt: "2026-11-27T18:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "Historic Victorian Gothic building on a rain-washed Mumbai street",
    keyTakeaways: [
      "Online Tatkal booking on the IRCTC website and app is limited to Aadhaar-authenticated users (from 1 July 2025).",
      "An Aadhaar-based OTP is needed to complete Tatkal bookings, including at PRS counters and through agents (from 15 July 2025).",
      "Authorised agents can't book Tatkal in the first 30 minutes of the window (10:00–10:30 for AC, 11:00–11:30 for non-AC).",
      "Link and verify Aadhaar on your IRCTC profile well before you need a ticket.",
    ],
    body: [
      { type: "h2", id: "setup", text: "Set up your IRCTC account" },
      {
        type: "ol",
        items: [
          "Log in to the IRCTC website or app and open 'My Profile'.",
          "Choose 'Aadhaar KYC' / 'Authenticate User' and enter your Aadhaar number.",
          "Verify with the OTP sent to your Aadhaar-linked mobile.",
          "Make sure the name and details match your Aadhaar exactly.",
        ],
      },
      { type: "h2", id: "booking-day", text: "On booking day" },
      {
        type: "ul",
        items: [
          "Tatkal opens one day before the journey: 10:00 for AC classes, 11:00 for non-AC.",
          "Keep your Aadhaar-linked phone with you to receive the OTP.",
          "Save passenger details in your master list in advance to save time.",
        ],
      },
      { type: "callout", title: "Check current rules", text: "Railways update Tatkal rules from time to time. Confirm the latest on IRCTC before your trip." },
    ],
    faq: [
      { question: "Is Aadhaar mandatory for Tatkal booking?", answer: "Yes, for online Tatkal booking the IRCTC user must be Aadhaar-authenticated, and an Aadhaar OTP is required." },
      { question: "Can agents book Tatkal tickets in the first 30 minutes?", answer: "No. Authorised agents are blocked for the first 30 minutes of each Tatkal window." },
    ],
    sources: [
      { name: "News on AIR — Aadhaar authentication mandatory for online Tatkal booking", url: "https://www.newsonair.gov.in/aadhaar-authentication-made-mandatory-for-online-tatkal-ticket-booking-from-july-15" },
      { name: "Business Standard — Aadhaar verification mandatory for IRCTC Tatkal bookings", url: "https://www.business-standard.com/india-news/aadhaar-verification-mandatory-irctc-tatkal-bookings-july-2025-125061101001_1.html" },
      { name: "Deccan Herald — All you need to know about the new Tatkal rules", url: "https://www.deccanherald.com/india/explained-all-you-need-to-know-about-the-new-rules-for-tatkal-ticket-booking-3582881" },
    ],
    methodology: "Compiled from All India Radio and news reports on the Railway Board circular, checked 27 November 2026.",
  },
  {
    id: "in-ai-content-labelling-rules",
    slug: "ai-generated-content-labelling-rules-india",
    title: "AI-generated content must now be labelled in India: what the new IT Rules mean for you",
    seoTitle: "India's AI Content Labelling Rules (IT Rules 2026) Explained",
    subtitle: "Since 20 February 2026, platforms must label deepfakes and other synthetic content — and remove harmful ones within hours.",
    excerpt:
      "MeitY's IT Rules amendment, in force since 20 February 2026, defines 'synthetically generated information', requires visible labels on AI-made images, video and audio, and cuts takedown times for deepfakes.",
    category: "ai-tools",
    tags: ["Deepfakes", "IT Rules", "MeitY", "AI Labelling"],
    publishedAt: "2026-11-27T11:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A circuit pattern on a glowing screen",
    keyTakeaways: [
      "The IT (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026 were notified on 10 February and took effect on 20 February 2026.",
      "They define 'synthetically generated information' — AI-made or altered content that looks real.",
      "Platforms must ask users to declare synthetic uploads and show clear labels: visible on images and video, spoken on audio.",
      "Takedown windows are much shorter, especially for non-consensual intimate deepfakes.",
    ],
    body: [
      { type: "h2", id: "what", text: "What changed" },
      {
        type: "p",
        text: "The amendments bring deepfakes and other synthetic media under India's intermediary rules. Routine edits and educational content are carved out; the focus is content that realistically depicts a real person or event and could mislead viewers.",
      },
      { type: "h2", id: "you", text: "What it means for you" },
      {
        type: "ul",
        items: [
          "If you post AI-generated images, video or voice that look real, expect platforms to ask you to declare it.",
          "Look for labels on AI content — and treat unlabelled 'shocking' videos of public figures with caution.",
          "Platforms must act faster on complaints about deepfakes, especially morphed intimate images.",
        ],
      },
      { type: "h2", id: "report", text: "How to report a deepfake" },
      {
        type: "ol",
        items: [
          "Use the platform's report option and choose impersonation, nudity or misinformation as relevant.",
          "Escalate to the platform's grievance officer if it isn't removed.",
          "For crimes such as extortion or intimate deepfakes, report at cybercrime.gov.in or call 1930.",
        ],
      },
    ],
    faq: [
      { question: "When did India's AI labelling rules start?", answer: "On 20 February 2026, after notification on 10 February." },
      { question: "Where can I report a deepfake in India?", answer: "On the platform first, then at cybercrime.gov.in or helpline 1930 for crimes." },
      { question: "What is 'synthetically generated information'?", answer: "Content that is artificially or algorithmically created or modified and looks real, such as a deepfake video of a real person. Routine edits are excluded." },
      { question: "Do I have to label AI images I post?", answer: "Platforms must ask users to declare synthetic content and label it, so expect a declaration step when uploading realistic AI images, video or audio." },
    ],
    sources: [
      { name: "Business Today — Govt tightens rules on AI-generated content", url: "https://www.businesstoday.in/technology/story/govt-tightens-rules-on-ai-generated-content-mandates-labels-and-faster-takedowns-515505-2026-02-10" },
      { name: "Bar & Bench — Centre amends IT Rules to regulate AI-generated content", url: "https://www.barandbench.com/news/law-policy/centre-amends-it-rules-to-regulate-ai-generated-content-takedown-timelines-reduced" },
      { name: "Nishith Desai Associates — Unpacking India's SGI amendments", url: "https://www.nishithdesai.com/research-and-articles/hotline/technology-law-analysis/deepfakes-disclosure-and-due-diligence-unpacking-indias-sgi-amendments-15532" },
    ],
    methodology: "Compiled from Business Today, Bar & Bench and legal analysis of the notified rules, checked 27 November 2026. Not legal advice.",
  },
  {
    id: "in-bhashini-app",
    slug: "bhashini-app-indian-language-translation",
    title: "Bhashini: the government's free AI app for translating Indian languages",
    seoTitle: "Bhashini App: Free AI Translation for Indian Languages",
    subtitle: "Translate text, speech and photos of text between Indian languages — including live conversations.",
    excerpt:
      "Bhashini is the Government of India's AI language platform. Its app translates text and speech between Indian languages, reads text from photos, and offers a live conversation mode.",
    category: "ai-tools",
    tags: ["Bhashini", "Translation", "Indian Languages", "Digital India"],
    publishedAt: "2026-11-27T10:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A person using a laptop and a phone",
    keyTakeaways: [
      "Bhashini is a free Government of India app for translating between Indian languages.",
      "It supports text translation, speech-to-text, text-to-speech and a live 'Converse' mode.",
      "It can read text from photos (OCR) and lets you choose between models from different institutions.",
      "Users report text translation works well; speech recognition can struggle.",
    ],
    body: [
      { type: "h2", id: "features", text: "What it can do" },
      {
        type: "ul",
        items: [
          "Translate typed text from one Indian language to another.",
          "Speak and get text, or type and hear it spoken.",
          "Converse: translate a two-way conversation in real time.",
          "Photo translation: point at a sign, form or menu to read and translate it.",
        ],
      },
      { type: "h2", id: "use", text: "Good uses" },
      {
        type: "ol",
        items: [
          "Understanding a notice or form in another state's language.",
          "Talking with someone who speaks a different Indian language.",
          "Checking the gist of a message from a relative or customer.",
        ],
      },
      { type: "callout", title: "Check important translations", text: "For legal, medical or financial documents, don't rely on machine translation alone — ask a fluent speaker or a professional." },
    ],
    faq: [
      { question: "Is the Bhashini app free?", answer: "Yes, it's a free Government of India app." },
      { question: "Can Bhashini translate speech?", answer: "Yes — it has speech-to-text and a live conversation mode, though accuracy varies." },
      { question: "Who makes Bhashini?", answer: "It's part of the Government of India's Bhashini language mission under the Digital India programme." },
      { question: "Can Bhashini translate text in photos?", answer: "Yes, it can read text from images and translate it; cropping the photo improves accuracy." },
    ],
    sources: [
      { name: "Bhashini — App Store listing", url: "https://apps.apple.com/in/app/id6446089978" },
      { name: "Bhashini — official website", url: "https://bhashini.gov.in/" },
    ],
    methodology: "Compiled from the official app listing and Bhashini website, checked 27 November 2026.",
  },
  {
    id: "in-google-ai-mode-indian-languages",
    slug: "google-ai-mode-hindi-indian-languages-how-to-use",
    title: "Google AI Mode in Hindi and 7 more Indian languages: how to use it",
    seoTitle: "Google AI Mode in Hindi & Indian Languages: How to Use",
    subtitle: "Ask long questions in Hindi, Bengali, Tamil or Telugu and get an AI answer with links — or simply keep using normal Search.",
    excerpt:
      "Google's AI Mode now answers in Hindi, Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu. How to open it, Search Live, and its limits.",
    category: "ai-tools",
    tags: ["Google", "AI Search", "Indian Languages", "Gemini"],
    publishedAt: "2026-11-27T18:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "The letters AI in a digital illustration",
    keyTakeaways: [
      "AI Mode is a separate tab in Google Search that answers long, complex questions with an AI-written reply and links to sources.",
      "Hindi arrived on 8 September 2025; Google later added Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu.",
      "Search Live, launched in India in October 2025, lets you talk to Search and point your phone camera at something.",
      "It's optional: normal Google results still sit in the 'All' tab, and AI answers can be wrong — check the linked sources.",
    ],
    body: [
      { type: "p", text: "Short answer: open Google Search, tap the 'AI Mode' tab and type or speak your question in your language. Google writes an answer using its Gemini model and shows the web pages it drew from. If you don't want it, ignore the tab — regular results haven't gone away." },
      { type: "h2", id: "languages", text: "Which Indian languages work" },
      {
        type: "table",
        head: ["Language", "When it arrived"],
        rows: [
          ["English", "Available earlier in 2025"],
          ["Hindi", "8 September 2025"],
          ["Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu, Urdu", "October 2025"],
        ],
      },
      { type: "h2", id: "how", text: "How to use AI Mode" },
      {
        type: "ol",
        items: [
          "Open google.com or the Google app on Android or iPhone.",
          "Tap 'AI Mode' next to the search box or in the tab row.",
          "Ask a full question, for example 'Delhi se Manali jane ke liye December mein kya pack karein?'",
          "Ask follow-up questions in the same thread instead of starting a new search.",
          "Tap the source links to check facts before acting on them.",
        ],
      },
      { type: "h2", id: "search-live", text: "Search Live: talk and show" },
      { type: "p", text: "In the Google app, Search Live lets you have a spoken back-and-forth with Search and share your camera, for example to ask what a plant is or how to fix a part. Google launched it in India in October 2025 alongside the extra languages." },
      { type: "h2", id: "limits", text: "Limits to keep in mind" },
      {
        type: "ul",
        items: [
          "AI answers can mix up facts or miss recent changes — always open the sources for money, health or legal questions.",
          "Rollout was gradual, so the tab may appear on one phone before another.",
          "For government services, rely on the official .gov.in site the answer links to, not the summary alone.",
        ],
      },
    ],
    faq: [
      { question: "Is Google AI Mode free in India?", answer: "Yes. It's part of Google Search and doesn't need a paid plan." },
      { question: "Which Indian languages does AI Mode support?", answer: "English, Hindi, Bengali, Kannada, Malayalam, Marathi, Tamil, Telugu and Urdu." },
      { question: "Can I turn AI Mode off?", answer: "It's a separate tab you choose to open. If you don't tap it, you get normal Google results." },
      { question: "What is Search Live?", answer: "A feature in the Google app that lets you talk to Search and share your phone camera to ask about what you're looking at." },
      { question: "Are AI Mode answers always correct?", answer: "No. Google says AI responses can contain mistakes, so check the linked sources before relying on them." },
    ],
    sources: [
      { name: "Google India Blog — AI Mode now available in Hindi", url: "https://blog.google/intl/en-in/products/google-search-ai-mode-now-available-in-hindi/" },
      { name: "Google India Blog — New languages in AI Mode & Search Live debuts", url: "https://blog.google/intl/en-in/products/supercharging-search-for-india-new-languages-in-ai-mode-search-live-debuts/" },
      { name: "TechCrunch — Google's Search Live comes to India, AI Mode gets more languages", url: "https://techcrunch.com/2025/10/08/googles-search-live-comes-to-india-ai-mode-gets-more-languages" },
    ],
    methodology: "Compiled from Google's India blog posts and TechCrunch, checked 27 November 2026. Menu labels may vary by app version.",
  },
  {
    id: "in-soar-free-ai-courses",
    slug: "soar-free-ai-courses-skill-india-students-teachers",
    title: "SOAR: the free government AI courses for school students and teachers",
    seoTitle: "SOAR Free AI Course for Students & Teachers: How to Join",
    subtitle: "Skill India's 'Skilling for AI Readiness' offers 15-hour modules for Classes 6–12 and a 45-hour course for educators.",
    excerpt:
      "SOAR is the Skill India programme teaching AI basics free to students in Classes 6–12 and teachers. Modules, certificates and where to sign up.",
    category: "ai-tools",
    tags: ["AI Courses", "Skill India", "Students", "Education"],
    publishedAt: "2026-11-27T17:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A humanoid robot sitting on a bench",
    keyTakeaways: [
      "SOAR (Skilling for AI Readiness) is run by the Ministry of Skill Development and Entrepreneurship and launched in July 2025.",
      "Students in Classes 6–12 get three 15-hour modules: AI to be Aware, AI to Acquire and AI to Aspire.",
      "Teachers get a 45-hour 'AI for Educators' course.",
      "Courses are free on the Skill India Digital Hub (SIDH) and give a certificate on completion.",
    ],
    body: [
      { type: "p", text: "Short answer: if you're a school student or teacher, sign in to the Skill India Digital Hub, search for SOAR and enrol in the module for your level. It costs nothing, and you get a certificate when you finish." },
      { type: "h2", id: "modules", text: "What the modules cover" },
      {
        type: "table",
        head: ["Module", "For", "Length"],
        rows: [
          ["AI to be Aware", "Students, Classes 6–12", "15 hours"],
          ["AI to Acquire", "Students, Classes 6–12", "15 hours"],
          ["AI to Aspire", "Students, Classes 6–12", "15 hours"],
          ["AI for Educators", "Teachers", "45 hours"],
        ],
      },
      { type: "p", text: "The modules start with what AI is and how it shows up in daily life, then move to hands-on use and to careers. Skill India and NSDC Academy also list other free AI courses with industry partners such as NASSCOM, HCL and Microsoft." },
      { type: "h2", id: "enrol", text: "How to enrol" },
      {
        type: "ol",
        items: [
          "Go to the Skill India Digital Hub (skillindiadigital.gov.in) and register with your mobile number.",
          "Search for 'SOAR' or the module name.",
          "Choose the module that matches you and click enrol.",
          "Finish the lessons and assessments to download your certificate.",
        ],
      },
      { type: "callout", title: "For parents", text: "Younger students may need a parent's phone number to register. Sit with them for the first session to check the account settings." },
      { type: "h2", id: "reach", text: "How many people have joined" },
      { type: "p", text: "Government updates in late 2025 put enrolment at a little over 2 lakh learners. Check the portal for the current course list, as Skill India adds and updates modules." },
    ],
    faq: [
      { question: "Is the SOAR AI course free?", answer: "Yes. All SOAR modules are free on the Skill India Digital Hub." },
      { question: "Who can join SOAR?", answer: "School students in Classes 6–12 and their teachers. Other free AI courses on the portal are open to adults." },
      { question: "Do I get a certificate?", answer: "Yes, learners receive a certificate of completion after finishing the module." },
      { question: "How long does a SOAR module take?", answer: "Each student module is about 15 hours; the teacher course is about 45 hours." },
      { question: "Do I need coding knowledge?", answer: "No. The first module is an introduction to AI and assumes no programming background." },
    ],
    sources: [
      { name: "PIB — Skilling for AI Readiness (SOAR) factsheet", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/oct/doc20251022671301.pdf" },
      { name: "Vikaspedia — Skilling for AI Readiness", url: "https://en.vikaspedia.in/viewcontent/education/artificial-intelligence/skilling-for-ai-readiness?lgn=en" },
      { name: "Shiksha — Govt launches SOAR AI learning programme", url: "https://www.shiksha.com/news/boards-govt-launches-soar-ai-learning-programme-for-school-students-and-teachers-under-nep-2020-blogId-207408" },
    ],
    methodology: "Compiled from PIB, Vikaspedia and education news coverage, checked 27 November 2026. Course names and enrolment figures are from official updates and may change.",
  },
  {
    id: "in-air-pollution-aqi-masks",
    slug: "aqi-air-pollution-n95-mask-purifier-guide",
    title: "Bad AQI days: what the levels mean, which mask works, and when a purifier helps",
    seoTitle: "AQI Guide: N95 Masks, Air Purifiers and Health Advice",
    subtitle: "Delhi and much of north India slip into 'very poor' air every winter. A practical guide based on CPCB bands and Health Ministry advice.",
    excerpt:
      "What CPCB's AQI bands mean for your health, why only N95/N99 masks help, how to choose an air purifier, and who needs to be most careful.",
    category: "lifestyle",
    tags: ["Air Pollution", "Health", "Delhi", "Winter"],
    publishedAt: "2026-11-27T19:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "Smoke from industrial chimneys darkening the sky",
    keyTakeaways: [
      "CPCB's AQI runs from 0 to 500: good, satisfactory, moderate, poor (201–300), very poor (301–400) and severe (401–500).",
      "Only a well-fitted N95 or N99 mask filters fine particles; cloth, paper masks and handkerchiefs don't.",
      "Doctors advise moving exercise indoors and skipping early-morning and late-evening walks on bad days.",
      "A HEPA purifier sized for the room helps indoors; avoid ozone-generating purifiers.",
    ],
    body: [
      { type: "p", text: "Short answer: check the AQI before you step out. Above 200, limit time outdoors and wear a snug N95 if you must go out; above 300, move exercise indoors and keep windows shut during peak hours. Children, older people, pregnant women and anyone with asthma or heart disease should be most careful." },
      { type: "h2", id: "bands", text: "What the AQI bands mean" },
      {
        type: "table",
        head: ["AQI", "Category", "What to do"],
        rows: [
          ["0–50", "Good", "Normal activity"],
          ["51–100", "Satisfactory", "Sensitive people watch for symptoms"],
          ["101–200", "Moderate", "People with lung or heart disease cut long outdoor exertion"],
          ["201–300", "Poor", "Everyone limits outdoor exercise"],
          ["301–400", "Very poor", "Exercise indoors; N95 outdoors; GRAP Stage 2 in Delhi"],
          ["401–500", "Severe", "Stay indoors as much as possible"],
        ],
      },
      { type: "h2", id: "masks", text: "Which mask actually works" },
      {
        type: "ul",
        items: [
          "Use a disposable N95 or N99 that seals around the nose and chin.",
          "Pinch the metal strip over your nose; if your glasses fog, air is leaking.",
          "Replace it when it's dirty, damp or hard to breathe through.",
          "Cloth, surgical and paper masks don't stop PM2.5.",
        ],
      },
      { type: "h2", id: "purifier", text: "Choosing an air purifier" },
      {
        type: "ol",
        items: [
          "Pick a true HEPA filter, not 'HEPA-type'.",
          "Match the CADR (clean air delivery rate) to your room size.",
          "Avoid ionisers or models that produce ozone.",
          "Keep doors and windows closed while it runs and change filters on schedule.",
        ],
      },
      { type: "callout", title: "When to see a doctor", text: "Seek medical help for breathlessness, chest pain, a persistent cough or wheezing — especially in children and older adults." },
    ],
    faq: [
      { question: "What AQI is unsafe?", answer: "Above 200 ('poor') everyone should cut outdoor exertion; above 300 ('very poor') move exercise indoors." },
      { question: "Do cloth masks protect against pollution?", answer: "No. Only a well-fitted N95 or N99 filters fine particles such as PM2.5." },
      { question: "Is it safe to go for a morning walk in winter smog?", answer: "Doctors advise skipping early-morning and late-evening walks on bad-AQI days, when pollution is often trapped near the ground." },
      { question: "Do air purifiers really work?", answer: "A HEPA purifier sized for the room can cut indoor particles, as long as windows and doors stay closed." },
      { question: "Where can I check the AQI?", answer: "On CPCB's national AQI dashboard or the SAMEER app." },
    ],
    sources: [
      { name: "NCDC, Ministry of Health — Air pollution and health advisory", url: "https://ncdc.mohfw.gov.in/uploads/pdf/air2.pdf" },
      { name: "Business Standard — AIIMS issues health advisory on Delhi air pollution", url: "https://www.business-standard.com/health/delhi-s-annual-battle-with-air-pollution-aiims-issues-health-advisory-125110600823_1.html" },
      { name: "National Herald — Doctors advise N95 masks, indoor exercise", url: "https://www.nationalheraldindia.com/environment/doctors-advise-n95-masks-indoor-exercise-as-delhi-battles-high-pollution" },
    ],
    methodology: "Compiled from Health Ministry (NCDC) advisories and medical advice reported in national media, checked 27 November 2026. Not a substitute for medical advice.",
  },
  {
    id: "in-pm-surya-ghar-rooftop-solar",
    slug: "pm-surya-ghar-rooftop-solar-subsidy-how-to-apply",
    title: "PM Surya Ghar: how much rooftop solar subsidy you get and how to apply",
    seoTitle: "PM Surya Ghar Solar Subsidy: Amounts and How to Apply",
    subtitle: "Up to ₹78,000 from the Centre for a 3 kW home system — plus state top-ups in some places.",
    excerpt:
      "PM Surya Ghar pays ₹30,000/kW up to 2 kW and ₹18,000 for the third kW, capped at ₹78,000. Steps on pmsuryaghar.gov.in, net metering and what to check.",
    category: "lifestyle",
    tags: ["Solar", "Electricity", "Home", "Government Schemes"],
    publishedAt: "2026-11-28T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "Rows of solar panels under a cloudy sky",
    keyTakeaways: [
      "Central subsidy: ₹30,000 per kW for the first 2 kW and ₹18,000 for the next 1 kW.",
      "That's about ₹30,000 for 1 kW, ₹60,000 for 2 kW and ₹78,000 for 3 kW or more (the cap).",
      "Apply on pmsuryaghar.gov.in through your electricity distribution company (DISCOM).",
      "The subsidy is paid after installation, net metering and inspection; some states add their own subsidy.",
    ],
    body: [
      { type: "p", text: "Short answer: register on pmsuryaghar.gov.in with your electricity consumer number, get DISCOM approval, have a registered vendor install the panels, complete net metering and inspection, then submit your bank details. The central subsidy lands in your account after commissioning." },
      { type: "h2", id: "amounts", text: "How much subsidy" },
      {
        type: "table",
        head: ["System size", "Central subsidy"],
        rows: [
          ["1 kW", "₹30,000"],
          ["2 kW", "₹60,000"],
          ["3 kW or more", "₹78,000 (maximum)"],
        ],
      },
      { type: "p", text: "As a rough guide from the scheme, homes using up to 150 units a month suit 1–2 kW, 150–300 units suit 2–3 kW, and above 300 units suit 3 kW or more. Your state may add a subsidy on top — check your DISCOM or state renewable energy agency." },
      { type: "h2", id: "apply", text: "How to apply" },
      {
        type: "ol",
        items: [
          "Go to pmsuryaghar.gov.in and choose 'Apply for Rooftop Solar'.",
          "Select your state and DISCOM, and enter your electricity consumer number and mobile number.",
          "Submit the application and wait for DISCOM feasibility approval.",
          "Pick a registered vendor and install the system.",
          "Apply for net metering; the DISCOM installs the net meter and inspects.",
          "Once commissioned, submit your bank details and a cancelled cheque for the subsidy.",
        ],
      },
      { type: "h2", id: "check", text: "Before you sign with a vendor" },
      {
        type: "ul",
        items: [
          "Use a vendor registered on the national portal.",
          "Ask for the panel and inverter make, warranty and the total price before subsidy.",
          "Confirm who handles net-metering paperwork.",
          "You need your own roof (or permission) with shade-free space.",
        ],
      },
    ],
    faq: [
      { question: "How much subsidy do I get for a 3 kW rooftop solar system?", answer: "₹78,000 from the Centre, which is also the maximum for larger systems." },
      { question: "Where do I apply for PM Surya Ghar?", answer: "On the official portal pmsuryaghar.gov.in." },
      { question: "When is the subsidy paid?", answer: "After installation, net metering and DISCOM inspection, directly to your bank account." },
      { question: "Can I get a state subsidy too?", answer: "Some states add their own subsidy on top of the central amount. Check with your DISCOM." },
    ],
    sources: [
      { name: "india.gov.in — PM Surya Ghar Muft Bijli Yojana", url: "https://www.india.gov.in/spotlight/pm-surya-ghar-muft-bijli-yojana" },
      { name: "myScheme — PM Surya Ghar eligibility", url: "https://myscheme.gov.in/schemes/pmsgmb" },
      { name: "Delhi Solar Portal — Central subsidy", url: "https://solar.delhi.gov.in/page/central-subsidy" },
    ],
    methodology: "Compiled from government scheme pages, checked 28 November 2026. Check pmsuryaghar.gov.in for current amounts.",
  },
  {
    id: "in-abha-health-account",
    slug: "abha-health-account-how-to-create-benefits",
    title: "ABHA health account: what it is, how to create one, and is it worth it?",
    seoTitle: "ABHA Health ID: How to Create It and What It's For",
    subtitle: "A free 14-digit health ID that lets you keep lab reports and prescriptions in one place — with your consent.",
    excerpt:
      "ABHA is India's free digital health ID. How to create it with Aadhaar or a driving licence, link reports, share them with doctors, and control consent.",
    category: "lifestyle",
    tags: ["ABHA", "Health", "Digital India", "Privacy"],
    publishedAt: "2026-11-28T09:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A stethoscope on a white surface",
    keyTakeaways: [
      "ABHA (Ayushman Bharat Health Account) is a free 14-digit health ID under the Ayushman Bharat Digital Mission.",
      "Create it in the ABHA app or at abha.abdm.gov.in using Aadhaar or a driving licence.",
      "You can link lab reports, prescriptions and vaccination certificates, and share them with consent.",
      "It's voluntary — you don't need ABHA to get treatment.",
    ],
    body: [
      { type: "p", text: "Short answer: download the ABHA app, sign up with Aadhaar OTP (or a driving licence), choose an easy ABHA address like name@abdm, and you're done. Hospitals and labs connected to ABDM can then push records to you, and you decide who sees them." },
      { type: "h2", id: "what", text: "What you can do with ABHA" },
      {
        type: "ul",
        items: [
          "Store lab reports, prescriptions and discharge summaries in one place.",
          "Share records with a doctor by scanning a QR code, only with your consent.",
          "Skip paperwork with 'scan and share' registration at many hospitals.",
          "Link government health schemes and some insurance policies.",
        ],
      },
      { type: "h2", id: "create", text: "How to create an ABHA" },
      {
        type: "ol",
        items: [
          "Install the ABHA app or go to abha.abdm.gov.in.",
          "Choose Aadhaar (OTP) or driving licence to verify.",
          "Confirm your details and create an ABHA address.",
          "Download your ABHA card.",
        ],
      },
      { type: "h2", id: "privacy", text: "Privacy controls" },
      {
        type: "table",
        head: ["Control", "What it does"],
        rows: [
          ["Consent requests", "Approve or deny each request to view your records"],
          ["Time limits", "Give access for a set period only"],
          ["Revoke", "Withdraw consent at any time"],
          ["Delete or deactivate", "Close your ABHA if you no longer want it"],
        ],
      },
    ],
    faq: [
      { question: "Is ABHA mandatory?", answer: "No. It's voluntary, and you can get treatment without it." },
      { question: "Is creating an ABHA free?", answer: "Yes, creating and using ABHA is free." },
      { question: "Can doctors see my records without permission?", answer: "No. Records are shared only after you approve a consent request." },
      { question: "Can I create ABHA without Aadhaar?", answer: "Yes, a driving licence can be used for verification." },
    ],
    sources: [
      { name: "ABDM — ABHA app user guide", url: "https://abdm.gov.in:8081/uploads/ABHA_App_8413f7c295.pdf" },
      { name: "App Store — ABHA ABDM", url: "https://apps.apple.com/in/app/abha-abdm/id1630917266" },
      { name: "News On AIR — ABHA digital health account", url: "https://www.newsonair.gov.in/abha-digital-health-account-a-digital-health-revolution-to-empower-citizens" },
    ],
    methodology: "Compiled from ABDM material and the official app listing, checked 28 November 2026.",
  },
  {
    id: "in-cricket-world-cup-2027",
    slug: "cricket-world-cup-2027-dates-venues-format",
    title: "Cricket World Cup 2027: dates, venues, format and India's path",
    seoTitle: "Cricket World Cup 2027: Dates, Venues and Format",
    subtitle: "Fourteen teams, 57 matches and 12 venues across South Africa, Zimbabwe and Namibia, from 2 October to 21 November 2027.",
    excerpt:
      "The ICC Men's Cricket World Cup 2027 runs 2 October–21 November in South Africa, Zimbabwe and Namibia. Venues, the new format, qualification and tickets.",
    category: "entertainment",
    tags: ["Cricket", "ICC", "World Cup", "Team India"],
    publishedAt: "2026-11-28T11:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A batsman playing a shot in front of the stumps",
    keyTakeaways: [
      "The ICC set the tournament for 2 October to 21 November 2027.",
      "14 teams will play 57 matches at 12 venues: eight in South Africa, three in Zimbabwe and one in Namibia.",
      "The format has three rounds before the semi-finals and final, including a 'Super' stage.",
      "Ten teams had qualified directly by 30 September 2026; the rest come through a qualifier from 26 February to 21 March 2027.",
    ],
    body: [
      { type: "p", text: "Short answer: the 50-over World Cup returns to Africa for the first time since 2003, running for seven weeks from 2 October 2027. India are among the teams that qualified directly, and the ICC opened a ticket ballot alongside the fixture release." },
      { type: "h2", id: "venues", text: "The 12 venues" },
      {
        type: "table",
        head: ["Country", "Cities"],
        rows: [
          ["South Africa (8)", "Including Johannesburg, Tshwane (Pretoria), Cape Town, Durban, Gqeberha, Bloemfontein and Paarl"],
          ["Zimbabwe (3)", "Including Harare and Bulawayo"],
          ["Namibia (1)", "Windhoek"],
        ],
      },
      { type: "h2", id: "format", text: "How the format works" },
      {
        type: "ul",
        items: [
          "14 teams, split into groups for the first stage.",
          "Top teams move into a 'Super' stage before the knockouts.",
          "Semi-finals and final in November.",
          "57 matches in total, up from 48 at the 2023 edition in India.",
        ],
      },
      { type: "h2", id: "india", text: "What it means for Indian fans" },
      {
        type: "ul",
        items: [
          "South Africa is 3.5 hours behind IST, so afternoon starts there are evening matches in India.",
          "Watch the ICC's official site for India's fixtures and the ticket ballot.",
          "Check visa rules for South Africa, Zimbabwe or Namibia early if you plan to travel.",
        ],
      },
    ],
    faq: [
      { question: "When is the 2027 Cricket World Cup?", answer: "From 2 October to 21 November 2027." },
      { question: "Where is the 2027 Cricket World Cup?", answer: "In South Africa, Zimbabwe and Namibia, across 12 venues." },
      { question: "How many teams are in the 2027 World Cup?", answer: "14 teams playing 57 matches." },
      { question: "How do I get tickets?", answer: "Through the ICC's official ticket ballot, which opened with the fixture release." },
    ],
    sources: [
      { name: "ICC — Fixture schedule announced for Men's Cricket World Cup 2027", url: "https://www.icc-cricket.com/news/fixture-schedule-announced-for-icc-men-s-cricket-world-cup-2027" },
      { name: "ICC — Men's Cricket World Cup 2027 venues and brand revealed", url: "https://www.icc-cricket.com/news/men-s-cricket-world-cup-2027-venues-and-brand-revealed" },
      { name: "EWN — ICC announces schedule for 2027 Men's Cricket World Cup", url: "https://www.ewn.co.za/2026/10/02/icc-announces-schedule-for-2027-men-s-cricket-world-cup" },
    ],
    methodology: "Compiled from ICC announcements and EWN, checked 28 November 2026.",
  },
  {
    id: "in-ipl-2027-auction",
    slug: "ipl-2027-auction-date-goa-purse-slots",
    title: "IPL 2027 auction: date, venue, purses and how many slots each team has",
    seoTitle: "IPL 2027 Auction: Date, Venue, Purses and Slots",
    subtitle: "The mini-auction is set for 16 December in Goa. Lucknow have the biggest purse; Gujarat the smallest.",
    excerpt:
      "IPL 2027 mini-auction on 16 December in Goa: 10 teams, ₹297.95 crore and 66 slots between them. Purses, retentions and how to watch.",
    category: "entertainment",
    tags: ["IPL", "Cricket", "IPL Auction", "Sports"],
    publishedAt: "2026-11-28T10:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A red cricket ball resting on grass",
    keyTakeaways: [
      "The IPL 2027 mini-auction is reported for 16 December 2026 at ITC Grand Goa.",
      "Together the 10 teams have ₹297.95 crore and 66 slots, including 25 for overseas players.",
      "Lucknow Super Giants have the largest remaining purse (₹47.45 crore); Gujarat Titans the smallest (₹8.75 crore).",
      "Retentions closed in mid-November; Gujarat kept the biggest squad, with 22 players.",
    ],
    body: [
      { type: "p", text: "Short answer: the auction is on Wednesday 16 December in Goa. It's a mini-auction, so teams are filling gaps rather than rebuilding — watch Lucknow, who have the most money to spend." },
      { type: "h2", id: "purses", text: "Who has the most to spend" },
      {
        type: "table",
        head: ["Team", "Remaining purse", "Note"],
        rows: [
          ["Lucknow Super Giants", "₹47.45 crore", "Largest purse"],
          ["Gujarat Titans", "₹8.75 crore", "Smallest purse, 3 slots"],
          ["All 10 teams", "₹297.95 crore", "66 slots, 25 overseas"],
        ],
      },
      { type: "h2", id: "retentions", text: "Retention highlights" },
      {
        type: "ul",
        items: [
          "Gujarat Titans retained 22 players, the most of any team.",
          "Royal Challengers Bengaluru kept seven overseas players, also the most.",
          "Released players re-enter the auction pool if they register.",
        ],
      },
      { type: "h2", id: "watch", text: "How to follow it" },
      { type: "p", text: "The auction is usually broadcast live by the IPL's TV and streaming partners, with live updates on iplt20.com. The BCCI confirms timings closer to the date." },
      { type: "callout", title: "Date clash", text: "The auction date overlaps with an India ODI against Sri Lanka in Bengaluru, so expect split coverage." },
    ],
    faq: [
      { question: "When is the IPL 2027 auction?", answer: "It's reported for 16 December 2026 in Goa." },
      { question: "Which team has the biggest purse?", answer: "Lucknow Super Giants, with ₹47.45 crore." },
      { question: "How many players can be bought?", answer: "66 slots in total, including 25 for overseas players." },
      { question: "Is it a mega or mini auction?", answer: "A mini-auction." },
    ],
    sources: [
      { name: "Business Today — IPL 2027 mini-auction set for December 16 in Goa", url: "https://www.businesstoday.in/sports/ipl/story/ipl-2027-auction-mini-auction-set-for-december-16-in-goa-all-you-need-to-know-563837-2026-10-27" },
      { name: "Outlook — IPL 2027 mini-auction, retention deadline", url: "https://www.outlookindia.com/sports/cricket/ipl-2027-mini-auction-date-venue-announced-goa-retention-deadline-report" },
      { name: "CricTracker — IPL 2027 auction to be held on December 16 in Goa", url: "https://www.crictracker.com/cricket-news/ipl-2027-auction-to-be-held-on-december-16-in-goa-7060/" },
    ],
    methodology: "Compiled from sports media reports, checked 28 November 2026. Confirm timings with the BCCI/IPL.",
  },
  {
    id: "in-border-gavaskar-trophy-2027",
    slug: "border-gavaskar-trophy-2027-india-vs-australia-schedule",
    title: "Border-Gavaskar Trophy 2027: India vs Australia five-Test schedule and venues",
    seoTitle: "Border-Gavaskar Trophy 2027: Schedule and Venues in India",
    subtitle: "Five Tests from 21 January to 3 March 2027 in Nagpur, Chennai, Guwahati, Ranchi and Ahmedabad.",
    excerpt:
      "Australia tour India for a five-Test Border-Gavaskar Trophy from January 2027: Nagpur, Chennai, Guwahati, Ranchi and Ahmedabad. Dates and venues.",
    category: "entertainment",
    tags: ["Border-Gavaskar Trophy", "Cricket", "Team India", "Test Cricket"],
    publishedAt: "2026-11-29T11:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A floodlit cricket ground at dusk",
    keyTakeaways: [
      "The BCCI's 2026-27 home schedule includes a five-Test Border-Gavaskar Trophy against Australia.",
      "The series runs from about 21 January to 3 March 2027.",
      "Venues: Nagpur, Chennai, Guwahati, Ranchi and Ahmedabad; Guwahati hosts its first Border-Gavaskar Test.",
      "India are looking to win back the trophy after losing it in Australia in 2024-25.",
    ],
    body: [
      { type: "p", text: "Short answer: the series opens in Nagpur in late January and ends in Ahmedabad in early March 2027. It's a full five-Test series — a big one for both teams." },
      { type: "h2", id: "schedule", text: "Schedule as reported" },
      {
        type: "table",
        head: ["Test", "Venue", "Dates"],
        rows: [
          ["1st", "Nagpur (VCA Stadium)", "From 21 January 2027"],
          ["2nd", "Chennai (MA Chidambaram)", "Early February (to be confirmed)"],
          ["3rd", "Guwahati (Barsapara)", "11–15 February 2027"],
          ["4th", "Ranchi", "To be confirmed"],
          ["5th", "Ahmedabad (Narendra Modi Stadium)", "27 February – 3 March 2027"],
        ],
      },
      { type: "p", text: "Some dates come from single reports; check the BCCI's official fixture page before booking travel." },
      { type: "h2", id: "tickets", text: "Tickets and viewing" },
      {
        type: "ul",
        items: [
          "Tickets are sold through the BCCI's official ticketing partner, usually a few weeks before each Test.",
          "Home internationals in India stream and air on the BCCI's broadcast partners.",
          "Test play typically starts at 9:30am IST.",
        ],
      },
    ],
    faq: [
      { question: "When is the Border-Gavaskar Trophy 2027?", answer: "From about 21 January to 3 March 2027, in India." },
      { question: "How many Tests are in the 2027 series?", answer: "Five Tests." },
      { question: "Which cities host the Tests?", answer: "Nagpur, Chennai, Guwahati, Ranchi and Ahmedabad." },
      { question: "Is this Guwahati's first Border-Gavaskar Test?", answer: "Yes, Barsapara Stadium hosts its first Border-Gavaskar Test." },
    ],
    sources: [
      { name: "cricket.com.au — Border-Gavaskar Trophy 2027 schedule and venues revealed", url: "https://www.cricket.com.au/news/4476875/australia-v-india-test-series-border-gavaskar-trophy-2027-schedule-venues-revealed" },
      { name: "ICC — India announce schedule for blockbuster home season", url: "https://www.icc-cricket.com/news/india-announce-schedule-for-blockbuster-home-season" },
      { name: "The Statesman — Guwahati set for Border-Gavaskar Trophy clash", url: "https://www.thestatesman.com/sports/guwahati-set-for-border-gavaskar-trophy-clash-next-year-1503574456.html" },
    ],
    methodology: "Compiled from Cricket Australia, the ICC and Indian media, checked 29 November 2026. Some Test dates are from single reports.",
  },
  {
    id: "in-wpl-2027",
    slug: "wpl-2027-dates-auction-venues",
    title: "WPL 2027: Women's Premier League dates, auction and what's new",
    seoTitle: "WPL 2027: Dates, Auction Results and Venues",
    subtitle: "The fifth season runs 14 January to 7 February 2027. RCB are defending champions.",
    excerpt:
      "WPL 2027 runs 14 January–7 February. The auction was held in Kochi on 28 October; Mumbai and Vadodara are the likely venues. Squad rules and how to watch.",
    category: "entertainment",
    tags: ["WPL", "Women's Cricket", "Cricket", "Sports"],
    publishedAt: "2026-11-29T10:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A packed stadium under floodlights",
    keyTakeaways: [
      "The fifth WPL season runs from 14 January to 7 February 2027.",
      "The player auction was held in Kochi on 28 October 2026, after a 28 September retention deadline.",
      "Squads have up to 18 players with no more than six overseas, under a ₹15 crore salary cap.",
      "Royal Challengers Bengaluru are the defending champions.",
    ],
    body: [
      { type: "p", text: "Short answer: the WPL starts on 14 January 2027 and wraps up with the final on 7 February — just before the Border-Gavaskar Test series gets going." },
      { type: "h2", id: "facts", text: "Key facts" },
      {
        type: "table",
        head: ["Detail", "WPL 2027"],
        rows: [
          ["Season", "14 January – 7 February 2027"],
          ["Auction", "28 October 2026, Kochi"],
          ["Squad size", "Up to 18, max 6 overseas"],
          ["Salary cap", "₹15 crore"],
          ["Defending champions", "Royal Challengers Bengaluru"],
          ["Likely venues", "Brabourne Stadium (Mumbai), Kotambi Stadium (Vadodara)"],
        ],
      },
      { type: "h2", id: "watch", text: "How to follow" },
      {
        type: "ul",
        items: [
          "Matches air on the WPL's official broadcast and streaming partners in India.",
          "Fixtures and venues will be confirmed by the BCCI closer to the season.",
          "Tickets usually go on sale through the official WPL ticketing partner.",
        ],
      },
    ],
    faq: [
      { question: "When does WPL 2027 start?", answer: "On 14 January 2027; the final is on 7 February." },
      { question: "Where was the WPL 2027 auction?", answer: "In Kochi, on 28 October 2026." },
      { question: "Who won WPL 2026?", answer: "Royal Challengers Bengaluru." },
      { question: "How many overseas players can a WPL team have?", answer: "Up to six in a squad of 18." },
    ],
    sources: [
      { name: "Gulf News — Women's Premier League to be held from January 14 to February 7", url: "https://gulfnews.com/sport/cricket/ipl/womens-premier-league-to-be-held-from-january-14-to-february-7-1.500676848" },
      { name: "Khel Now — WPL 2027 schedule, dates, venues", url: "https://khelnow.com/cricket/wpl-2027-schedule-dates-venues-more-202609" },
      { name: "The Print — WPL 2027 to be staged from January 14 to February 7", url: "https://theprint.in/sport/wpl-2027-to-be-staged-from-january-14-to-february-7/3044557/" },
    ],
    methodology: "Compiled from BCCI announcements reported by PTI and sports media, checked 29 November 2026.",
  },
  {
    id: "in-gold-huid-bis-care",
    slug: "gold-hallmark-huid-check-bis-care-app",
    title: "How to check your gold jewellery's HUID hallmark on the BIS Care app",
    seoTitle: "Check Gold HUID Hallmark on BIS Care App: Step by Step",
    subtitle: "Every hallmarked piece carries a 6-character HUID. Two minutes in the official app tells you its purity and who tested it.",
    excerpt:
      "Bought gold for the wedding season? Verify its 6-character HUID in the official BIS Care app to see purity, jeweller and hallmarking centre — and complain if it doesn't match.",
    category: "lifestyle",
    tags: ["Gold", "Hallmarking", "BIS", "Consumer Rights"],
    publishedAt: "2026-11-27T18:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A customer paying with a phone at a shop counter",
    keyTakeaways: [
      "The HUID (Hallmark Unique ID) is a 6-character alphanumeric code unique to each hallmarked item.",
      "Enter it under 'Verify HUID' in the official BIS Care app (free on Android and iOS).",
      "The app shows purity, the jeweller's registration, the hallmarking centre, the hallmarking date and article type.",
      "If details don't match, raise it with the jeweller and file a complaint in the BIS Care app.",
    ],
    body: [
      { type: "p", text: "Short answer: find the HUID engraved on the piece (and ideally on your bill), open the BIS Care app, tap 'Verify HUID' and type it in. If the purity or item type doesn't match what you paid for, go back to the jeweller with the bill and file a complaint in the app." },
      { type: "h2", id: "steps", text: "Step by step" },
      {
        type: "ol",
        items: [
          "Install 'BIS Care' from Google Play or the App Store — only the app published by the Bureau of Indian Standards.",
          "Register with your mobile number.",
          "Choose 'Verify HUID'.",
          "Enter the 6-character code from the jewellery.",
          "Compare the purity, article type and jeweller shown with your bill.",
        ],
      },
      { type: "h2", id: "what", text: "What the hallmark should show" },
      {
        type: "table",
        head: ["Mark", "Meaning"],
        rows: [
          ["BIS standard mark", "The triangle logo of the Bureau of Indian Standards"],
          ["Purity grade", "For example 22K916, 18K750 or 14K585"],
          ["HUID", "6-character unique code"],
        ],
      },
      { type: "h2", id: "limits", text: "Things to know" },
      {
        type: "ul",
        items: [
          "Older jewellery hallmarked before the HUID system can't be checked in the app.",
          "Ask for the HUID and purity to be printed on your bill.",
          "You can get jewellery tested at a BIS-recognised assaying and hallmarking centre for a fee.",
        ],
      },
    ],
    faq: [
      { question: "What is HUID on gold jewellery?", answer: "A 6-character alphanumeric Hallmark Unique ID that identifies each hallmarked item." },
      { question: "How do I check HUID online?", answer: "Use 'Verify HUID' in the official BIS Care app." },
      { question: "Is the BIS Care app free?", answer: "Yes, it's free on Android and iOS." },
      { question: "What if the HUID details don't match?", answer: "Raise it with the jeweller and file a complaint through the BIS Care app." },
    ],
    sources: [
      { name: "BIS — Hallmarking: consumer protection", url: "https://www.bis.gov.in/hallmarking-overview/consumer-protection/" },
      { name: "BIS — Hallmarking FAQs", url: "https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq" },
      { name: "Business Today — How to check if your HUID number is genuine", url: "https://www.businesstoday.in/personal-finance/story/dhanteras-2026-bought-gold-jewellery-heres-how-to-check-if-your-huid-number-is-genuine-in-2-minutes-566193-2026-11-06" },
    ],
    methodology: "Compiled from the Bureau of Indian Standards and Business Today, checked 29 November 2026.",
  },
  {
    id: "in-dark-patterns-online-shopping",
    slug: "dark-patterns-online-shopping-india-ccpa",
    title: "Dark patterns in online shopping: the tricks CCPA has banned and how to complain",
    seoTitle: "Dark Patterns in Online Shopping: CCPA Rules and Complaints",
    subtitle: "Fake 'only 1 left' alerts, hidden charges at checkout and pre-ticked add-ons are banned under India's 2023 guidelines.",
    excerpt:
      "India's CCPA banned 13 dark patterns in online shopping, from false urgency to drip pricing. How to spot them during year-end sales and where to complain.",
    category: "shopping",
    tags: ["Online Shopping", "Consumer Rights", "CCPA", "Sales"],
    publishedAt: "2026-12-02T12:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A person browsing an online store on a laptop",
    keyTakeaways: [
      "The Central Consumer Protection Authority (CCPA) notified guidelines on 30 November 2023 banning 13 dark patterns.",
      "They apply to sellers, advertisers and all platforms offering goods and services in India.",
      "Banned tricks include false urgency, drip pricing, basket sneaking, confirm-shaming and forced action.",
      "Complain on the National Consumer Helpline: call 1915 or use the NCH app or website.",
    ],
    body: [
      { type: "p", text: "Short answer: if a site pressures you with a fake countdown, adds items to your cart you didn't pick, or reveals extra charges only at checkout, take screenshots and file a complaint with the National Consumer Helpline. These are banned dark patterns." },
      { type: "h2", id: "patterns", text: "Common dark patterns to watch for" },
      {
        type: "table",
        head: ["Dark pattern", "What it looks like"],
        rows: [
          ["False urgency", "'Only 1 left!' or fake countdown timers"],
          ["Basket sneaking", "Insurance, donations or add-ons added to your cart automatically"],
          ["Drip pricing", "Low price shown first, extra charges appear at checkout"],
          ["Confirm-shaming", "'No thanks, I don't want to save money' buttons"],
          ["Forced action", "Making you download an app or share data to buy"],
          ["Subscription trap", "Easy to sign up, hard to cancel"],
        ],
      },
      { type: "h2", id: "protect", text: "How to protect yourself" },
      {
        type: "ul",
        items: [
          "Compare the final checkout price, not the headline price.",
          "Untick add-ons before paying.",
          "Ignore pressure timers — check if the 'deal' is still there tomorrow.",
          "Take screenshots before and after checkout.",
        ],
      },
      { type: "h2", id: "complain", text: "How to complain" },
      {
        type: "ol",
        items: [
          "Raise it with the platform's grievance officer first.",
          "File on the National Consumer Helpline (1915, the NCH app, or consumerhelpline.gov.in).",
          "If unresolved, approach the consumer commission via e-Daakhil.",
        ],
      },
    ],
    faq: [
      { question: "What are dark patterns?", answer: "Design tricks that mislead or pressure you into buying, paying more or sharing data." },
      { question: "Are dark patterns illegal in India?", answer: "The CCPA's 2023 guidelines ban 13 specified dark patterns on platforms offering goods and services in India." },
      { question: "What is drip pricing?", answer: "Showing a low price first and revealing extra charges later, typically at checkout." },
      { question: "Where can I complain about a dark pattern?", answer: "On the National Consumer Helpline: 1915, the NCH app or consumerhelpline.gov.in." },
    ],
    sources: [
      { name: "Vikaspedia — Guidelines for Prevention and Regulation of Dark Patterns, 2023", url: "https://en.vikaspedia.in/viewcontent/social-welfare/social-awareness/consumer-education/the-guidelines-for-prevention-and-regulation-of-dark-patterns-2023?lgn=en" },
      { name: "Bar & Bench — CCPA steps in to curb dark patterns", url: "https://www.barandbench.com/law-firms/view-point/ccpa-steps-in-to-curb-dark-patterns" },
      { name: "IAPP — India's CCPA guidelines on dark patterns", url: "https://iapp.org/news/a/india-s-ccpa-guidelines-on-dark-patterns-welcome-signal-but-law-is-still-soft" },
    ],
    methodology: "Compiled from the CCPA guidelines as summarised by Vikaspedia, Bar & Bench and IAPP, checked 2 December 2026.",
  },
  {
    id: "in-thailand-digital-arrival-card",
    slug: "thailand-digital-arrival-card-tdac-indians",
    title: "Thailand Digital Arrival Card (TDAC): what Indian travellers must file before flying",
    seoTitle: "Thailand TDAC for Indians: How to Fill the Arrival Card",
    subtitle: "Even with visa-free entry, you need to submit the free online arrival card within 72 hours of landing.",
    excerpt:
      "Indians visiting Thailand must file the free Thailand Digital Arrival Card (TDAC) online within 72 hours before arrival. Where to file and mistakes to avoid.",
    category: "travel",
    tags: ["Thailand", "International Travel", "Arrival Card", "Visa-free"],
    publishedAt: "2026-12-02T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A sunny beach with waves at sunrise",
    keyTakeaways: [
      "Since 1 May 2025, all foreign visitors to Thailand must submit the Thailand Digital Arrival Card (TDAC).",
      "It's required even if you're visa-exempt or already hold a visa.",
      "File it online within 72 hours before arrival on the official site, tdac.immigration.go.th.",
      "It's free — any site charging you is not official.",
    ],
    body: [
      { type: "p", text: "Short answer: one to three days before your flight to Bangkok or Phuket, fill in the TDAC on the official immigration website, save the confirmation on your phone, and show it at immigration if asked." },
      { type: "h2", id: "how", text: "How to file the TDAC" },
      {
        type: "ol",
        items: [
          "Go to the official portal, tdac.immigration.go.th, and choose 'Arrival Card'.",
          "Enter your passport details, flight number and where you'll stay in Thailand.",
          "Complete the short health declaration.",
          "Submit within 72 hours before arrival and save the confirmation.",
        ],
      },
      { type: "h2", id: "facts", text: "Key facts" },
      {
        type: "table",
        head: ["", "TDAC"],
        rows: [
          ["Who needs it", "All foreign visitors, including visa-exempt Indians"],
          ["When", "Within 72 hours before arrival"],
          ["Cost", "Free"],
          ["Mistakes", "You can't edit a submitted form — submit a new one"],
        ],
      },
      { type: "h2", id: "tips", text: "Tips" },
      {
        type: "ul",
        items: [
          "Each traveller, including children, needs their own card (you can add family members in one submission).",
          "Use the same passport you'll travel on.",
          "Beware of agents charging fees for the TDAC — it's free on the official site.",
        ],
      },
    ],
    faq: [
      { question: "Do Indians need the TDAC if Thailand is visa-free?", answer: "Yes. The TDAC is required even for visa-exempt travellers." },
      { question: "When should I fill in the TDAC?", answer: "Within 72 hours before you arrive in Thailand." },
      { question: "Is the Thailand Digital Arrival Card free?", answer: "Yes, it's free on the official immigration portal." },
      { question: "Can I edit my TDAC after submitting?", answer: "No. If you made a mistake, submit a new form." },
    ],
    sources: [
      { name: "Business Today — Thailand visa-free for Indians, but you still need this document", url: "https://www.businesstoday.in/nri/visa/story/thailand-back-to-being-visa-free-for-indians-but-you-will-still-need-this-document-543268-2026-07-16" },
      { name: "Outlook Traveller — Thailand Digital Arrival Card mandatory from May 1", url: "https://www.outlooktraveller.com/News/thailand-introduces-digital-arrival-card-for-tourists" },
      { name: "Zurich Kotak — Thailand Digital Arrival Card for Indian travellers", url: "https://www.zurichkotak.com/knowledge-center/travel-insurance/thailand-digital-arrival-card" },
    ],
    methodology: "Compiled from Business Today, Outlook Traveller and Zurich Kotak, checked 2 December 2026. Always use the official Thai immigration portal.",
  },
  {
    id: "in-e-passport-india",
    slug: "e-passport-india-chip-how-to-get",
    title: "India's e-passport: what the chip does and how to get one",
    seoTitle: "India e-Passport: What the Chip Does and How to Get One",
    subtitle: "Chip-enabled passports are now issued across India's passport network. Your old passport stays valid until it expires.",
    excerpt:
      "India's chip-enabled e-passport is issued across Passport Seva Kendras since 2025. What the chip stores, whether you need to swap, and how to apply.",
    category: "travel",
    tags: ["Passport", "e-Passport", "Passport Seva", "International Travel"],
    publishedAt: "2026-12-02T09:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "The view from a plane window at sunset",
    keyTakeaways: [
      "The MEA says e-passports have been issued since 26 May 2025 across all passport offices, Passport Seva Kendras and Post Office PSKs.",
      "An embedded chip holds your details and biometric data in encrypted form.",
      "Existing non-chip passports remain valid until they expire — you don't need to replace yours early.",
      "Apply as usual through Passport Seva; new and renewed passports are issued as e-passports.",
    ],
    body: [
      { type: "p", text: "Short answer: you don't need to do anything special. When you apply for a new passport or renew an old one through Passport Seva, you'll receive a chip-enabled e-passport. Your current passport works until its expiry date." },
      { type: "h2", id: "what", text: "What's different about an e-passport" },
      {
        type: "table",
        head: ["Feature", "What it means"],
        rows: [
          ["Embedded chip", "Stores your personal and biometric data, encrypted"],
          ["Symbol on cover", "Marks it as an e-passport"],
          ["Faster checks", "Supports automated border gates where available"],
          ["Harder to forge", "The chip data can be checked against the printed page"],
        ],
      },
      { type: "h2", id: "apply", text: "How to apply" },
      {
        type: "ol",
        items: [
          "Register on the Passport Seva portal or mPassport Seva app.",
          "Fill in the form and pay the fee online.",
          "Book an appointment at a Passport Seva Kendra or Post Office PSK.",
          "Attend with original documents for biometrics and verification.",
        ],
      },
      { type: "h2", id: "tips", text: "Tips" },
      {
        type: "ul",
        items: [
          "Keep the passport away from strong magnets and don't bend the cover where the chip sits.",
          "Use only passportindia.gov.in or the official app — avoid agents charging extra.",
          "Check the official fee on the portal before you pay.",
        ],
      },
    ],
    faq: [
      { question: "Do I need to replace my old passport with an e-passport?", answer: "No. Your current passport remains valid until it expires." },
      { question: "How do I get an e-passport in India?", answer: "Apply or renew through Passport Seva; new passports are issued with a chip." },
      { question: "What does the e-passport chip store?", answer: "Your personal details and biometric data, in encrypted form." },
      { question: "Where are e-passports issued?", answer: "Across passport offices, Passport Seva Kendras and Post Office Passport Seva Kendras, according to the MEA." },
    ],
    sources: [
      { name: "News On AIR — Passport Seva Programme 2.0", url: "https://newsonair.gov.in/eam-dr-s-jaishankar-says-passport-seva-programme-2-0-enhancing-ease-of-travel-and-citizen-services/" },
      { name: "Business Standard — e-Passports in India: benefits and rollout", url: "https://www.business-standard.com/immigration/e-passports-in-india-check-benefits-rollout-and-who-can-get-them-125110501362_1.html" },
      { name: "The Print — 80 lakh e-passports issued; all passports chipped by 2035", url: "https://theprint.in/diplomacy/80-lakh-e-passports-issued-since-may-all-passports-by-may-2035-to-be-chipped-mea-official/2786961" },
    ],
    methodology: "Compiled from MEA statements reported by News On AIR, Business Standard and The Print, checked 2 December 2026.",
  },
  {
    id: "in-report-cyber-fraud-1930",
    slug: "report-cyber-fraud-1930-cybercrime-portal",
    title: "Lost money to an online scam? Call 1930 in the golden hour — here's exactly what to do",
    seoTitle: "Cyber Fraud: How to Report on 1930 and cybercrime.gov.in",
    subtitle: "Reporting fast gives police and banks the best chance to freeze the money before it's moved.",
    excerpt:
      "Victim of UPI or online fraud? Call the 1930 helpline or file on cybercrime.gov.in at once. What the golden hour means, what to keep ready and next steps.",
    category: "technology",
    tags: ["Cyber Fraud", "1930 Helpline", "UPI Scam", "Cybercrime"],
    publishedAt: "2026-12-02T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "Streams of green code on a dark screen",
    keyTakeaways: [
      "Call the national cybercrime helpline 1930 or file a complaint on cybercrime.gov.in as soon as you notice the fraud.",
      "The 'golden hour' — the first few hours — gives the best chance of the money being frozen before it moves on.",
      "Tell your bank at the same time and ask them to block your card or account and hold the transaction.",
      "Report even if hours or days have passed — it's still worth it.",
    ],
    body: [
      { type: "p", text: "Short answer: the moment you realise you've been cheated, call 1930, then call your bank's fraud line. Keep the transaction ID, the scammer's UPI ID or account number, and screenshots ready. Afterwards, complete the complaint on cybercrime.gov.in and note the acknowledgement number." },
      { type: "h2", id: "steps", text: "Step by step" },
      {
        type: "ol",
        items: [
          "Call 1930 and give the transaction details.",
          "Call your bank to block your card, UPI or net banking and flag the transaction.",
          "File on cybercrime.gov.in under 'Report Financial Fraud' (or 'Report Other Cybercrime').",
          "Save the acknowledgement number and follow up with your local cyber police station.",
        ],
      },
      { type: "h2", id: "keep", text: "Keep this ready" },
      {
        type: "table",
        head: ["Detail", "Where to find it"],
        rows: [
          ["Transaction ID / UTR", "Your UPI app or bank SMS"],
          ["Scammer's UPI ID, phone or account", "Chat, payment screen or call log"],
          ["Screenshots", "Chats, websites, payment confirmations"],
          ["Date and time", "Bank SMS or app history"],
        ],
      },
      { type: "h2", id: "avoid", text: "Avoid a second scam" },
      { type: "p", text: "Fake 'recovery agents' target victims after a fraud. Police and banks never ask you to pay a fee to get your money back. Use only 1930, cybercrime.gov.in and your bank's official channels." },
    ],
    faq: [
      { question: "What is the cyber fraud helpline number in India?", answer: "1930, the national cybercrime helpline." },
      { question: "What is the golden hour in cyber fraud?", answer: "The first few hours after the fraud, when reporting gives the best chance of freezing the money." },
      { question: "Can I report cyber fraud online?", answer: "Yes, on the National Cybercrime Reporting Portal, cybercrime.gov.in." },
      { question: "Is it too late to report after a day?", answer: "No. Report it anyway — it still helps investigations and possible recovery." },
    ],
    sources: [
      { name: "Moneylife — Use the 'golden hour' to report a scam", url: "https://moneylife.in/article/fraud-alert-use-golden-hour-to-report-scam-and-increase-your-chances-to-get-money-back/74091.html" },
      { name: "Telangana Today — Golden hour reporting key to preventing cybercrime losses", url: "https://telanganatoday.com/golden-hour-reporting-key-to-preventing-cybercrime-losses-cyberabad-police" },
      { name: "Kerala Police — National Cyber Crime Reporting Helpline 1930", url: "https://ps.keralapolice.gov.in/ernakulamruralcyber-ps/notifications/National-Cyber-Crime-Reporting-Helpline-No-1930-3338" },
    ],
    methodology: "Compiled from Moneylife, Telangana Today and Kerala Police, checked 2 December 2026.",
  },
  {
    id: "in-consumer-complaint-nch-1915",
    slug: "consumer-complaint-online-shopping-1915-e-jagriti",
    title: "Problem with an online order? How to complain on 1915 and file a consumer case",
    seoTitle: "Consumer Complaint India: 1915 Helpline and e-Jagriti",
    subtitle: "Start with the National Consumer Helpline. If that doesn't work, file a case with the Consumer Commission online.",
    excerpt:
      "Refund refused or wrong product delivered? Complain on the National Consumer Helpline (1915), then file online with the Consumer Commission if needed.",
    category: "shopping",
    tags: ["Consumer Rights", "1915 Helpline", "E-commerce", "Refunds"],
    publishedAt: "2026-12-02T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A shopper talking to a staff member at a store counter",
    keyTakeaways: [
      "The National Consumer Helpline (NCH) takes complaints on 1915 or 1800-11-4000, and online at consumerhelpline.gov.in.",
      "NCH is free pre-litigation help: it takes your grievance to the company to try to resolve it.",
      "If that fails, you can file a case with the Consumer Commission online through e-Jagriti (which replaced e-Daakhil).",
      "E-commerce platforms and sellers are covered by the Consumer Protection Act 2019 and the E-Commerce Rules 2020.",
    ],
    body: [
      { type: "p", text: "Short answer: first complain to the seller or app and keep the ticket number. If there's no fix, register a grievance with the National Consumer Helpline on 1915 or online. If you still don't get a refund or replacement, file a consumer complaint online — generally within two years." },
      { type: "h2", id: "steps", text: "Step by step" },
      {
        type: "ol",
        items: [
          "Complain to the platform or seller and save the complaint number and screenshots.",
          "Call 1915 / 1800-11-4000 or register on consumerhelpline.gov.in (also on the NCH app).",
          "If unresolved, file online with the District Consumer Commission through e-Jagriti.",
          "Attach invoices, order details, chats and the NCH docket number.",
        ],
      },
      { type: "h2", id: "keep", text: "Keep this evidence" },
      {
        type: "table",
        head: ["Evidence", "Why it matters"],
        rows: [
          ["Invoice and order ID", "Proves the purchase"],
          ["Photos or unboxing video", "Shows damage or wrong item"],
          ["Chats and emails", "Shows you tried to resolve it"],
          ["NCH docket number", "Shows you used the helpline first"],
        ],
      },
    ],
    faq: [
      { question: "What is the consumer helpline number in India?", answer: "1915, or the toll-free 1800-11-4000." },
      { question: "Is the National Consumer Helpline free?", answer: "Yes. It's a free pre-litigation service." },
      { question: "Can I file a consumer case online?", answer: "Yes, with the Consumer Commission through the e-Jagriti portal." },
      { question: "Is there a time limit?", answer: "Generally two years from when the problem arose." },
    ],
    sources: [
      { name: "National Consumer Helpline — About this portal", url: "https://consumerhelpline.gov.in/public/about" },
      { name: "PIB — Consumer grievance redressal and e-Daakhil (Government of India)", url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/mar/doc2025314520301.pdf" },
      { name: "Vikaspedia — National Consumer Helpline", url: "https://en.vikaspedia.in/viewcontent/social-welfare/social-awareness/consumer-education/national-consumer-helpline?lgn=en" },
    ],
    methodology: "Compiled from the National Consumer Helpline, PIB and Vikaspedia, checked 2 December 2026.",
  },
  {
    id: "in-digilocker-guide",
    slug: "digilocker-documents-valid-how-to-use",
    title: "DigiLocker: which documents are legally valid and how to use them",
    seoTitle: "DigiLocker Guide: Valid Documents and How to Use Them",
    subtitle: "'Issued documents' fetched from government sources count like originals. Scans you upload yourself don't.",
    excerpt:
      "DigiLocker issued documents — driving licence, RC, PAN, marksheets — are treated like originals. How to fetch them, what's not valid, and safety tips.",
    category: "technology",
    tags: ["DigiLocker", "Digital Documents", "Driving Licence", "Aadhaar"],
    publishedAt: "2026-12-02T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A smartphone and earbuds on a wooden table",
    keyTakeaways: [
      "Documents fetched directly from issuers into DigiLocker ('issued documents') are legally recognised like the originals under the Digital Locker rules.",
      "Scans you upload yourself are just copies and don't carry the same weight.",
      "A digital driving licence shown in DigiLocker or mParivahan is accepted; a photo in your gallery isn't.",
      "Acceptance still depends on the authority — some procedures need the physical document.",
    ],
    body: [
      { type: "p", text: "Short answer: sign in to DigiLocker with your Aadhaar-linked mobile number, go to 'Issued Documents' or search for your document (driving licence, vehicle RC, PAN, CBSE marksheet and more) and fetch it. Show that issued copy when asked — not a screenshot." },
      { type: "h2", id: "types", text: "Issued vs uploaded" },
      {
        type: "table",
        head: ["", "Issued documents", "Uploaded documents"],
        rows: [
          ["Source", "Pulled from the issuing department", "Scanned by you"],
          ["Legal status", "Treated like originals", "Just a copy"],
          ["Examples", "DL, RC, PAN, marksheets", "Any scan or photo"],
        ],
      },
      { type: "h2", id: "tips", text: "Tips" },
      {
        type: "ul",
        items: [
          "Use only the official DigiLocker app — fake look-alike apps exist.",
          "If a document won't fetch, check that your mobile number matches the issuer's records.",
          "Older certificates may not be digitised; you may need the paper original.",
          "Set an app PIN and don't share OTPs.",
        ],
      },
    ],
    faq: [
      { question: "Are DigiLocker documents valid?", answer: "Issued documents fetched from the issuer are legally recognised like originals; uploaded scans aren't." },
      { question: "Can I show my driving licence on DigiLocker to traffic police?", answer: "Yes, the issued digital licence in DigiLocker or mParivahan is accepted; a photo isn't." },
      { question: "Why can't I fetch my document?", answer: "Often because your details or mobile number don't match the issuer's records." },
      { question: "Is DigiLocker free?", answer: "Yes." },
    ],
    sources: [
      { name: "NeGD — DigiLocker, the digital vault of India", url: "https://negd.gov.in/wp-content/uploads/2025/10/Charru-Malhotra-DIgilocker-the-digital-Vault-of-India.pdf" },
      { name: "Kotak — DigiLocker 2026: meaning, benefits and how to create your account", url: "https://www.kotak.bank.in/en/stories-in-focus/accounts-deposits/savings-account/what-is-digilocker.html" },
      { name: "PhonePe — What is DigiLocker: a complete guide", url: "https://business.phonepe.com/articles/what-is-digi-locker-a-complete-guide-to-secure-digital-document-storage" },
    ],
    methodology: "Compiled from NeGD, Kotak and PhonePe, checked 2 December 2026.",
  },
  {
    id: "in-bis-crs-isi-check-electronics",
    slug: "check-bis-crs-r-number-isi-mark-electronics",
    title: "Buying a charger or power bank? How to check its BIS registration in seconds",
    seoTitle: "Check BIS R-Number and ISI Mark on Electronics",
    subtitle: "Electronics like chargers, power banks and adapters must carry a BIS registration number. Here's how to verify it.",
    excerpt:
      "Many electronics sold in India need BIS registration. Check the R-number or ISI licence on the BIS Care app or website before you buy chargers and power banks.",
    category: "shopping",
    tags: ["BIS", "ISI Mark", "Electronics", "Product Safety"],
    publishedAt: "2026-12-02T10:00:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "A cardboard parcel being handed over",
    keyTakeaways: [
      "Many electronics, such as mobile chargers and adapters, must be registered under BIS's Compulsory Registration Scheme (CRS) and show an R-number.",
      "Other products carry the ISI mark with a licence (CM/L) number.",
      "You can verify both free in the official BIS Care app or on the BIS website.",
      "Use the R-number for CRS electronics and the CM/L number for ISI goods — they're searched separately.",
    ],
    body: [
      { type: "p", text: "Short answer: before buying a charger, power bank or adapter — especially from an unknown online seller — find the 'R-' number on the product or listing and check it in the BIS Care app. If it doesn't match the brand and product, don't buy." },
      { type: "h2", id: "how", text: "How to check" },
      {
        type: "ol",
        items: [
          "Install the official BIS Care app (or use the BIS website).",
          "For electronics, choose the CRS option and enter the R-number (e.g. R-12345678).",
          "For ISI-marked goods, verify the licence (CM/L) number.",
          "Check that the brand, product and manufacturer match.",
        ],
      },
      { type: "h2", id: "marks", text: "Which mark to look for" },
      {
        type: "table",
        head: ["Mark", "Typical products", "Number to check"],
        rows: [
          ["CRS (Standard Mark with R-number)", "Chargers, adapters, power banks, many electronics", "R-number"],
          ["ISI mark", "Appliances, cables, helmets and more", "CM/L licence number"],
          ["Hallmark (HUID)", "Gold jewellery", "6-digit HUID"],
        ],
      },
      { type: "h2", id: "tips", text: "Tips" },
      {
        type: "ul",
        items: [
          "Fake chargers can overheat — don't risk an unverified one.",
          "If the number is invalid, report it through the BIS Care app.",
          "Keep the invoice in case you need to complain.",
        ],
      },
    ],
    faq: [
      { question: "How do I check if a charger is BIS certified?", answer: "Enter its R-number in the BIS Care app's CRS verification option." },
      { question: "Where is the R-number?", answer: "Printed on the product or its packaging, often on the charger body." },
      { question: "Is the BIS Care app free?", answer: "Yes, it's the official free app from the Bureau of Indian Standards." },
      { question: "What if the number doesn't match?", answer: "Don't buy, and report it through the BIS Care app." },
    ],
    sources: [
      { name: "BIS — BIS Care app", url: "https://www.services.bis.gov.in/php/BIS_2.0/BISBlog/bis-care-app/" },
      { name: "BIS — BIS apps", url: "https://www.bis.gov.in/bis-apps/" },
      { name: "App Store — BIS Care app", url: "https://apps.apple.com/in/app/bis-care-app/id6443724891" },
    ],
    methodology: "Compiled from the Bureau of Indian Standards and the BIS Care app listing, checked 2 December 2026.",
  },
  {
    id: "in-charged-above-mrp-complaint",
    slug: "charged-above-mrp-how-to-complain-legal-metrology",
    title: "Charged more than MRP? Here's how to complain",
    seoTitle: "Charged Above MRP? How to Complain in India",
    subtitle: "Selling a packaged product above its printed MRP is illegal — even by a rupee. MRP already includes all taxes.",
    excerpt:
      "Shops, restaurants and airports can't charge more than MRP on packaged goods, and GST can't be added on top. How to complain to Legal Metrology.",
    category: "shopping",
    tags: ["MRP", "Legal Metrology", "Consumer Rights", "Overcharging"],
    publishedAt: "2026-12-02T09:30:00+05:30",
    heroImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&h=1000&q=80",
    heroImageAlt: "Rows of boxes in a large warehouse",
    keyTakeaways: [
      "Under the Legal Metrology (Packaged Commodities) Rules, 2011, packaged goods can't be sold above their printed retail price (MRP).",
      "MRP includes all taxes, so adding GST on top is also overcharging.",
      "Complain to your state's Legal Metrology department; you can separately seek compensation at a consumer commission.",
      "Consumer commissions have penalised sellers even for small overcharges, such as on bottled water.",
    ],
    body: [
      { type: "p", text: "Short answer: ask for a bill, photograph the MRP on the pack, and complain to your state's Legal Metrology (Weights and Measures) department. You can also register a grievance with the National Consumer Helpline on 1915." },
      { type: "h2", id: "steps", text: "How to complain" },
      {
        type: "ol",
        items: [
          "Get a bill showing the price charged.",
          "Photograph the printed MRP on the product.",
          "Complain to the Legal Metrology department in your state (online or in writing).",
          "Register with the National Consumer Helpline (1915) for help.",
          "For compensation, file at the District Consumer Commission.",
        ],
      },
      { type: "h2", id: "include", text: "What to include" },
      {
        type: "table",
        head: ["Detail", "Example"],
        rows: [
          ["Shop name and address", "As on the bill"],
          ["Date and time", "When you were charged"],
          ["Product and MRP", "Water bottle, MRP ₹20"],
          ["Price charged", "₹30"],
          ["Evidence", "Bill and photos"],
        ],
      },
    ],
    faq: [
      { question: "Can a shop charge more than MRP?", answer: "No. Selling packaged goods above the printed MRP is prohibited." },
      { question: "Can GST be added on top of MRP?", answer: "No. MRP is inclusive of all taxes." },
      { question: "Where do I complain about overcharging?", answer: "To your state's Legal Metrology department, and the National Consumer Helpline on 1915." },
      { question: "Is a small overcharge worth reporting?", answer: "Yes. Even a rupee above MRP breaks the rules." },
    ],
    sources: [
      { name: "DNA India — How to report a shopkeeper charging more than MRP", url: "https://www.dnaindia.com/personal-finance/report-shopkeeper-charging-more-than-mrp-step-by-step-guide-to-register-complaint-via-sms-umang-app-other-portals-3032606" },
      { name: "Consumer Association Guide (CAG) — MRP and overcharging", url: "https://www.cag.org.in/blogs/maximum-retail-price-mrp-and-over-charging" },
      { name: "Bar & Bench — Consumer Commission fines restaurant for selling above MRP", url: "https://www.barandbench.com/news/consumer-commission-slaps-7000-fine-restaurant-selling-water-beverages-above-mrp" },
    ],
    methodology: "Compiled from DNA India, CAG and Bar & Bench, checked 2 December 2026.",
  },
];

export const articles = buildArticles("in", drafts);
