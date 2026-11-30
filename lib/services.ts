// What FusionFad sells. Used by the home page index, the /services page and the footer.
// British English throughout (see AGENTS.md → Voice).

export type Service = {
  slug: string;
  title: string;
  /** One line for the home page index. */
  short: string;
  /** Two or three sentences for the services page. */
  summary: string;
  included: string[];
  /** Platforms and tools: keys from lib/logos show as logos, anything else as plain text. */
  tools: readonly string[];
};

export const services: Service[] = [
  {
    slug: "development",
    title: "Store development",
    short: "New stores on Shopify, Wix, WordPress or fully custom code.",
    summary:
      "A store built to sell from the first day, on the platform that suits how you work. We pick the platform with you, then design and build every template your customers will see.",
    included: [
      "Shopify and Shopify Plus themes and custom apps",
      "Wix Studio sites",
      "WordPress and WooCommerce",
      "Custom headless builds with Next.js",
      "Multi-currency and multi-language set-up",
      "Payments, shipping, tax and app integrations",
    ],
    tools: ["shopify", "wix", "wordpress", "woocommerce", "nextjs", "stripe", "klarna"],
  },
  {
    slug: "redesign",
    title: "Redesign and replatforming",
    short: "A better store without losing your rankings, data or customers.",
    summary:
      "Redesign the store you have, or move it to a new platform. Every URL is redirected and every product, customer and order comes with you.",
    included: [
      "UX and conversion audit",
      "Redesign of key templates",
      "Platform migration with mapped redirects",
      "Product, customer and order data migration",
      "Speed and Core Web Vitals",
      "Accessibility to WCAG 2.2 AA",
    ],
    tools: ["shopify", "wix", "wordpress", "nextjs", "figma", "searchConsole"],
  },
  {
    slug: "search",
    title: "SEO, AEO and GEO",
    short: "Found on Google, and recommended by AI assistants.",
    summary:
      "Search now happens in two places: results pages and AI answers. We make your products easy to find in both, from technical foundations to the content that answers buyers’ questions.",
    included: [
      "Technical SEO and site structure",
      "Collection and product page optimisation",
      "Structured data for products, reviews and FAQs",
      "AEO: content that answers buyers’ questions directly",
      "GEO: visibility in ChatGPT, Perplexity, Gemini and Google AI Overviews",
      "International SEO with hreflang",
    ],
    tools: ["google", "searchConsole", "analytics", "ChatGPT", "perplexity", "gemini", "claude"],
  },
  {
    slug: "performance",
    title: "Performance marketing",
    short: "Paid social and search, measured on profit rather than clicks.",
    summary:
      "Campaigns planned around your margins, not platform metrics. Accurate tracking comes first, so every decision rests on numbers you can trust.",
    included: [
      "Meta and TikTok ads",
      "Google Shopping and Performance Max",
      "Pinterest ads",
      "Creative testing",
      "Tracking with GA4, server-side events and Consent Mode v2",
      "Reporting on ROAS and contribution margin",
    ],
    tools: ["meta", "instagram", "googleAds", "tiktok", "pinterest", "analytics"],
  },
  // {
  //   slug: "brand",
  //   title: "Brand building",
  //   short: "A name, look and voice people remember after they close the tab.",
  //   summary:
  //     "Positioning first, then everything people see and read. The result is a brand that looks the same on a swing tag, a product page and an ad.",
  //   included: [
  //     "Positioning and naming",
  //     "Visual identity and guidelines",
  //     "Art direction for shoots",
  //     "Tone of voice and copywriting",
  //     "Packaging and unboxing",
  //     "Launch planning",
  //   ],
  //   tools: ["figma", "instagram", "pinterest"],
  // },
  // {
  //   slug: "sales",
  //   title: "Sales",
  //   short: "More from every customer, online and wholesale.",
  //   summary:
  //     "Growth from the customers you already have and the channels you are not using yet, from email flows to wholesale ordering.",
  //   included: [
  //     "Email and SMS flows",
  //     "Wholesale and B2B ordering",
  //     "Marketplace listings",
  //     "Pricing and margin review",
  //     "Loyalty and referral programmes",
  //     "Conversion rate optimisation",
  //   ],
  //   tools: ["Klaviyo", "mailchimp", "shopify", "etsy", "zalando"],
  // },
];

/** How a project runs. The doctor metaphor is the brand line, so it stays light. */
export const process = [
  {
    title: "Diagnosis",
    copy: "We review your brand, store and numbers, then tell you plainly what is holding sales back.",
  },
  {
    title: "Treatment plan",
    copy: "A written plan with priorities, timings and costs, agreed before any work starts.",
  },
  {
    title: "Treatment",
    copy: "We design, build and launch, with regular check-ins and a working preview throughout.",
  },
  {
    title: "Check-ups",
    copy: "After launch we track the results and keep improving whatever moves the numbers.",
  },
];

export const markets = [
  {
    title: "United Kingdom",
    points: ["Pricing in GBP with VAT shown", "UK delivery and returns set-up", "UK GDPR and PECR cookie consent"],
  },
  {
    title: "European Union",
    points: [
      "Local languages, including French and Danish",
      "EUR, DKK and SEK pricing, with VAT handled through OSS",
      "GDPR consent and the European Accessibility Act",
    ],
  },
  {
    title: "United States",
    points: ["USD pricing and state sales tax", "US shipping, duties and returns", "ADA-minded accessibility"],
  },
];

export const faqs = [
  {
    q: "Which platform should my brand use?",
    a: "It depends on your range, your team and how you sell. Shopify suits most fashion brands. Wix works well for smaller collections and editorial sites. WordPress and WooCommerce suit content-led brands. Custom code makes sense when you need something none of them can do. We recommend one after the diagnosis.",
  },
  {
    q: "Can you work with our existing store?",
    a: "Yes. Many projects start with a redesign or a set of fixes on the store you already have, rather than a rebuild.",
  },
  {
    q: "What are AEO and GEO?",
    a: "Answer engine optimisation (AEO) shapes your content so search engines and assistants can quote it as a direct answer. Generative engine optimisation (GEO) improves how often AI tools such as ChatGPT, Perplexity and Google AI Overviews mention and recommend your brand.",
  },
  {
    q: "Do you work with brands outside the UK, EU and US?",
    a: "Yes. Those are the markets we set stores up for most often, but we work with clothing brands wherever they are.",
  },
  {
    q: "How does a project start?",
    a: "With a free diagnosis. Email us a link to your store and a line about your goals, and we will reply to arrange a call.",
  },
];
