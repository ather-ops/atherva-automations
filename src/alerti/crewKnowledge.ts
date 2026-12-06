import { ALERTI_TOPICS } from "./topics";

export type CrewLink = { label: string; href: string };

export type CrewEntry = {
  id: string;
  scope: string;
  keywords: string[];
  answer: string;
  links?: CrewLink[];
  chips?: string[];
};

/**
 * crew answers only from what Alerti actually is and plans to be.
 * Every entry is traceable to the product copy on /alerti and its seven
 * feature pages — no invented capabilities, no launch dates, no pricing.
 */
const entries: CrewEntry[] = [
  {
    id: "intro",
    scope: "Crew · your Alerti guide",
    keywords: [
      "what is alerti", "what's alerti", "alerti", "about alerti", "explain alerti",
      "tell me about alerti", "introduce", "introduction", "what does alerti do",
      "who are you", "what are you", "what is crew", "about crew", "help me understand",
    ],
    answer:
      "Alerti is Atherva's in-development competitive intelligence product. It is being designed to watch publicly accessible Shopify product catalogs and tell you what changed — new listings, price moves and stock availability — with AI summaries and email alerts planned.\n\nImportant: this is a frontend preview. No store is connected, nothing is being monitored, and no alerts are sent. Everything I describe here is planned, not live.",
    links: [{ label: "See the vision", href: "/alerti#alerti-features" }],
    chips: ["Is it live yet?", "What will it monitor?", "How does pricing work?"],
  },
  {
    id: "status",
    scope: "Status",
    keywords: [
      "live", "available", "launch", "released", "release", "coming", "ready", "production",
      "does it work", "is it working", "beta", "early access", "waitlist", "sign up", "signup",
      "when", "timeline", "roadmap", "eta", "date",
    ],
    answer:
      "Not live — Alerti is in development. There is no launch date, private beta or waitlist, and availability, timelines and pricing have not been announced.\n\nThe site you are on is a concept preview: it shows the intended interface and planned capabilities, but monitoring, AI insights and email alerts are not connected to any backend.",
    links: [{ label: "Where things stand", href: "/alerti/features/products" }],
    chips: ["What is planned?", "Can I add a store?", "Who is Atherva?"],
  },
  {
    id: "monitoring",
    scope: "Store monitoring",
    keywords: [
      "store monitoring", "monitor a store", "add a store", "connect store", "shopify", "shopify store",
      "store", "stores", "catalog", "catalogs", "storefront", "storefronts", "my shop", "myshopify",
      "which stores", "public catalog",
    ],
    answer:
      "Store monitoring is the planned starting point: you would add a publicly accessible Shopify catalog and Alerti would keep an eye on it.\n\nScope is deliberately narrow — public information on Shopify storefronts only. What Alerti can observe depends on what each store makes publicly available, and it is not a login-based integration, so private or password-protected stores are out of scope.",
    links: [
      { label: "Store monitoring", href: "/alerti/features/stores" },
      { label: "The workspace", href: "/alerti/app" },
    ],
    chips: ["What about products?", "Will it watch prices?", "Any live data?"],
  },
  {
    id: "products",
    scope: "Product monitoring",
    keywords: [
      "product monitoring", "products", "product", "listing", "listings", "catalog change",
      "catalog changes", "new product", "new products", "new listing", "new listings",
      "items", "sku", "skus", "collection", "inventory", "variants",
    ],
    answer:
      "Product monitoring is the planned view of what is in a monitored catalog — including newly discovered items as a store adds them.\n\nIt is meant to give you the item list in perspective: what a product is, when it appeared, and the context around a change. There is no live product list in this preview because no catalog is connected.",
    links: [{ label: "Product monitoring", href: "/alerti/features/products" }],
    chips: ["And price changes?", "And stock?", "How do alerts work?"],
  },
  {
    id: "prices",
    scope: "Price changes",
    keywords: [
      "price", "prices", "pricing", "price change", "price changes", "price drop", "price increase",
      "cost", "cheaper", "expensive", "discount", "sale", "how much does it cost", "how much is alerti",
      "subscription", "plan", "plans", "tiers", "free",
    ],
    answer:
      "Two different questions live in this one — so, both answers.\n\nPrice changes (the feature): Alerti is designed to compare observed product prices between scheduled checks and surface meaningful increases and decreases over time. It is a change log, not a live ticker, so it only knows what a check saw.\n\nPricing (the product): how much Alerti will cost has not been announced. There is no pricing page, trial or billing in this preview.",
    links: [{ label: "Price changes", href: "/alerti/features/prices" }],
    chips: ["And stock availability?", "What is planned?", "Is it live yet?"],
  },
  {
    id: "stock",
    scope: "Stock availability",
    keywords: [
      "stock", "availability", "in stock", "out of stock", "back in stock", "restock", "restocked",
      "sold out", "soldout", "inventory level", "supply", "available again",
    ],
    answer:
      "Stock availability is a planned check on whether a product moves out of stock or comes back in stock between observations.\n\nIt follows the same rule as everything else here: Alerti can only report what a public listing shows. If a store hides quantity or sells through a third-party checkout, the signal will be limited or absent.",
    links: [{ label: "Stock availability", href: "/alerti/features/stock" }],
    chips: ["How often would it check?", "What about AI insights?", "Is it live yet?"],
  },
  {
    id: "insights",
    scope: "AI insights",
    keywords: [
      "ai", "insight", "insights", "ai insight", "ai insights", "summary", "summaries", "summarise",
      "summarize", "llm", "model", "intelligence", "analysis", "explain changes", "report", "reports",
      "digest", "what changed",
    ],
    answer:
      "AI insights are planned to turn raw change rows into a readable summary — what moved, on which products, and why it might matter.\n\nThe AI backend is not connected in this preview, and no insight is generated from live data. When it ships, the intent is for insights to explain observed changes rather than make decisions for you, so the underlying observation stays visible.",
    links: [{ label: "AI insights", href: "/alerti/features/insights" }],
    chips: ["Will it email me?", "Can I choose a schedule?", "Is it live yet?"],
  },
  {
    id: "alerts",
    scope: "Email alerts",
    keywords: [
      "alert", "alerts", "email", "emails", "notification", "notifications", "notify", "notified",
      "inbox", "subscribe", "recipient", "recipients", "email alert", "email alerts", "digest email",
      "slack", "webhook", "sms", "push",
    ],
    answer:
      "Email alerts are planned: you would choose the kinds of changes worth hearing about and who receives them, then get a notification when it matters.\n\nIn this preview no messages are sent, no recipients are stored and no preferences are saved. Slack, SMS, push and webhooks are not part of the announced plan — email is.",
    links: [{ label: "Email alerts", href: "/alerti/features/alerts" }],
    chips: ["Can I set a schedule?", "What is planned?", "Is it live yet?"],
  },
  {
    id: "schedules",
    scope: "Monitoring schedule",
    keywords: [
      "schedule", "schedules", "scheduling", "frequency", "interval", "how often", "daily", "weekly",
      "hourly", "cron", "check time", "check times", "when does it check", "monitoring schedule",
      "run time", "timezone", "time zone",
    ],
    answer:
      "Scheduling is planned to let you decide when checks run — a cadence that fits your rhythm rather than a constant crawl.\n\nAvailable intervals, per-plan limits and delivery times have not been announced, and no check runs in this preview. In a connected workspace you would review the scope and cadence before a check is saved.",
    links: [{ label: "Monitoring schedule", href: "/alerti/features/schedules" }],
    chips: ["What about alerts?", "How does monitoring work?", "Any live data?"],
  },
  {
    id: "workspace",
    scope: "The workspace",
    keywords: [
      "workspace", "app", "dashboard", "preview", "demo", "interface", "ui", "explore",
      "the workspace", "command center", "crew page", "ask crew", "try it", "test it",
    ],
    answer:
      "The workspace at /alerti/app is a frontend preview of the intended product — the command center where stores, monitoring scope, schedules and alerts would live.\n\nEverything in it is illustrative. You can open it, look around and ask me questions, but you cannot connect a store, run a check or save a preference.",
    links: [
      { label: "Open the workspace", href: "/alerti/app" },
      { label: "Ask crew", href: "/alerti/app/crew" },
    ],
    chips: ["Can I add a store?", "What is planned?", "Who is Atherva?"],
  },
  {
    id: "crew",
    scope: "About crew",
    keywords: [
      "crew", "you", "yourself", "what can you do", "what do you do", "can you", "are you ai",
      "are you real", "how do you work", "do you have access", "your backend",
    ],
    answer:
      "I'm crew, the Alerti guide. I run entirely in your browser with no AI backend and no network calls, and I answer only from what is published about Alerti on this site.\n\nSo I can explain features, plans and limitations — but I cannot add a store, send an alert, change a schedule or read live data. If you ask for an action, I'll tell you plainly that it isn't connected and point you to the right page.",
    links: [{ label: "The seven features", href: "/alerti#alerti-features" }],
    chips: ["What is Alerti?", "Is it live yet?", "How do I contact the team?"],
  },
  {
    id: "data",
    scope: "Data & privacy",
    keywords: [
      "data", "privacy", "gdpr", "security", "secure", "store my data", "personal data", "password",
      "api key", "credentials", "login", "log in", "account", "scraping", "legal", "terms",
      "compliance", "sensitive",
    ],
    answer:
      "Two things worth saying clearly.\n\nScope: the plan is public Shopify product information only — no logins, no private stores, no personal customer data. What is observable depends on what each storefront publishes.\n\nAnd in this preview: please don't type passwords, API keys or anything sensitive into me. Nothing you write is sent to a server, but there is no account or secure vault here either.",
    links: [{ label: "Privacy policy", href: "/policy/privacy" }],
    chips: ["What will it monitor?", "Is it live yet?", "Who is Atherva?"],
  },
  {
    id: "company",
    scope: "Atherva",
    keywords: [
      "atherva", "company", "who made", "who built", "who is behind", "team", "founder",
      "contact", "email", "support", "get in touch", "talk to someone", "hire", "services",
      "automation", "agency", "studio",
    ],
    answer:
      "Alerti is built by Atherva Automations — an AI automation studio that designs and ships agents, RAG systems and internal tools.\n\nFor anything this preview cannot answer — availability, a specific implementation question, or working together — the team is the right place to ask.",
    links: [
      { label: "Contact the team", href: "/contact" },
      { label: "Atherva home", href: "/" },
    ],
    chips: ["What is Alerti?", "Is it live yet?", "What is planned?"],
  },
  {
    id: "planned",
    scope: "The full plan",
    keywords: [
      "all features", "features", "the vision", "planned", "what is planned", "capabilities",
      "roadmap", "what will it do", "everything", "list", "overview", "seven",
    ],
    answer:
      "Seven capabilities are planned, each with its own page:\n\n• Store monitoring — track public Shopify catalogs\n• Product monitoring — see listings and catalog changes\n• Price changes — meaningful increases and decreases\n• Stock availability — out-of-stock and back-in-stock\n• AI insights — summaries that explain what changed\n• Email alerts — notifications when it matters\n• Monitoring schedule — checks on your cadence\n\nAll seven are in development. None are connected in this preview.",
    links: [
      { label: "The seven features", href: "/alerti#alerti-features" },
      { label: "Product monitoring", href: "/alerti/features/products" },
    ],
    chips: ["Is it live yet?", "How does pricing work?", "Who is Atherva?"],
  },
];

const STOPWORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "do", "does", "did", "of", "to", "in", "on", "for",
  "and", "or", "it", "its", "that", "this", "with", "about", "tell", "give", "show", "please", "can",
  "could", "would", "will", "what", "which", "who", "how", "why", "when", "where", "any", "some",
  "have", "has", "had", "i", "we", "us", "they", "them", "at", "by", "from", "as", "be", "been",
  "being", "there", "here", "also", "just", "so", "if", "then", "than", "get", "got", "much", "many",
  "more", "most", "me", "my", "you", "your", "he", "she", "him", "her", "his",
]);

const SYNONYMS: Record<string, string[]> = {
  shop: ["store"], shopping: ["store"], merchant: ["store"], merchants: ["store"],
  catalogue: ["catalog"], monitoring: ["monitor"], monitored: ["monitor"], track: ["monitor"],
  tracking: ["monitor"], watch: ["monitor"], watching: ["monitor"],
  cost: ["pricing", "price"], costs: ["pricing", "price"], pricing: ["price"], fee: ["pricing"],
  fees: ["pricing"], plan: ["pricing"], plans: ["pricing"], subscription: ["pricing"],
  availability: ["stock"], available: ["stock"], inventory: ["stock"], restock: ["stock"],
  notify: ["alerts"], notification: ["alerts"], notifications: ["alerts"], email: ["alerts"],
  summary: ["insights"], summaries: ["insights"], analysis: ["insights"], reports: ["insights"],
  frequency: ["schedules"], interval: ["schedules"], cadence: ["schedules"], daily: ["schedules"],
  app: ["workspace"], dashboard: ["workspace"], demo: ["workspace"], preview: ["workspace"],
  privacy: ["data"], security: ["data"], gdpr: ["data"], contact: ["company"], support: ["company"],
  launch: ["status", "live"], released: ["status", "live"], release: ["status", "live"],
  ready: ["status", "live"], waitlist: ["status"], beta: ["status"],
};

function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/,/g, "")
    .replace(/[^a-z0-9+#./\s'-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stem(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

type Tokenized = { direct: Set<string>; expanded: Set<string> };

function tokenize(input: string): Tokenized {
  const base = normalize(input)
    .split(" ")
    .map((t) => t.replace(/^['-]+|['-]+$/g, ""))
    .filter((t) => t.length > 1 && !STOPWORDS.has(t));

  const direct = new Set<string>();
  const expanded = new Set<string>();
  for (const token of base) {
    direct.add(token);
    direct.add(stem(token));
    for (const syn of SYNONYMS[token] ?? []) {
      expanded.add(syn);
      expanded.add(stem(syn));
    }
  }
  return { direct, expanded };
}

const KEYWORD_FREQ = (() => {
  const freq = new Map<string, number>();
  for (const entry of entries) {
    const seen = new Set<string>();
    for (const keyword of entry.keywords) {
      const normalized = normalize(keyword);
      if (!normalized || normalized.includes(" ") || seen.has(normalized)) continue;
      seen.add(normalized);
      freq.set(normalized, (freq.get(normalized) ?? 0) + 1);
    }
  }
  return freq;
})();

function specificity(keyword: string): number {
  const count = KEYWORD_FREQ.get(keyword) ?? 1;
  if (count === 1) return 0.18;
  if (count === 2) return 0.06;
  return 0;
}

function scoreEntry(entry: CrewEntry, query: string, tokens: Tokenized): number {
  let score = 0;
  for (const rawKeyword of entry.keywords) {
    const keyword = normalize(rawKeyword);
    if (!keyword) continue;

    if (keyword.includes(" ")) {
      if (query.includes(keyword)) score += 8 + Math.min(keyword.length / 10, 2.5);
      continue;
    }
    if (tokens.direct.has(keyword)) { score += 2.6 + specificity(keyword); continue; }
    if (tokens.expanded.has(keyword)) { score += 0.9; continue; }

    const stemAlreadyMatched = tokens.direct.has(stem(keyword));
    const close = !stemAlreadyMatched && [...tokens.direct].some(
      (token) =>
        token.length >= 4 &&
        keyword.length >= 4 &&
        (token.startsWith(keyword) || keyword.startsWith(token)) &&
        Math.abs(token.length - keyword.length) <= 3
    );
    if (close) score += 1;
    else if (keyword.length >= 5 && query.includes(keyword)) score += 1.1;
  }
  return score;
}

export type CrewReply = { scope: string; text: string; links?: CrewLink[]; chips?: string[] };

export const crewWelcome =
  "Hey — I'm crew, the Alerti guide.\n\nI can explain what Alerti is being built to do, how monitoring is meant to work, and — just as importantly — what is not connected yet. Ask me anything, or start with a suggestion.";

export const crewChips = [
  "What is Alerti?",
  "What is planned?",
  "How will price changes work?",
  "Is it live yet?",
];

/** Plain refusals: crew never pretends to mutate a workspace it cannot reach. */
const ACTION_REFUSAL =
  "I can't do that — this is a preview with no backend, so nothing is connected and no action is possible.\n\nI can explain how it is meant to work, or point you to the page that describes it.";

export function askCrew(rawQuery: string): CrewReply {
  const query = normalize(rawQuery);
  if (!query) return { scope: "Crew", text: "Ask me anything about Alerti.", chips: crewChips };

  if (/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/.test(query)) {
    return {
      scope: "Crew",
      text: "Hey. Ask me about the planned monitoring, the seven features, pricing, or whether any of it is live.",
      chips: crewChips,
    };
  }

  if (/^(thanks|thank you|cheers|nice|great|cool)\b/.test(query)) {
    return { scope: "Crew", text: "Anytime. If you want to keep reading, the seven feature pages cover each capability in more detail.", chips: crewChips };
  }

  /*
   * Actions vs questions is the whole honesty test. A bare imperative ("add a
   * store") or a request ("can you add a store") must be refused; an enquiry
   * ("can I set a schedule?", "how do I add a store?") must be answered.
   */
  const MUTATION = "add|connect|set up|setup|configure|create|change|update|delete|remove|start|stop|enable|disable|send|save|run|manage|monitor|track";
  const OBJECT = "store|shopify|catalog|product|price|stock|alert|email|recipient|schedule|workspace|account";
  const enquiry = /^(can|could|would|should|do|does|did|is|are|was|were|will|how|what|why|when|where|which|who|whose|if|explain|tell|help|describe)\b/.test(query) &&
    !/^(can|could|would) (you|u) /.test(query);
  const imperative = new RegExp(`^(${MUTATION})\\b`).test(query) || /^(please|pls)\\b/.test(query);
  const request = new RegExp(`^(can|could|would) (you|u) (${MUTATION})\\b`).test(query);
  const wantsAction = !enquiry && (imperative || request) && new RegExp(`\\b(${OBJECT})\\b`).test(query);

  const tokens = tokenize(rawQuery);
  let best: CrewEntry | null = null;
  let bestScore = 0;
  for (const entry of entries) {
    const score = scoreEntry(entry, query, tokens);
    if (score > bestScore) { bestScore = score; best = entry; }
  }

  if (wantsAction) {
    const lead = ACTION_REFUSAL;
    if (best && bestScore >= 2.4) {
      return {
        scope: "Preview only",
        text: `${lead}\n\nWhat is planned: ${best.answer.split("\n\n")[0]}`,
        links: best.links,
        chips: best.chips ?? crewChips,
      };
    }
    return {
      scope: "Preview only",
      text: lead,
      links: [{ label: "How it's planned to work", href: "/alerti#alerti-how" }],
      chips: ["What is planned?", "Is it live yet?"],
    };
  }

  if (best && bestScore >= 2.4) {
    return { scope: best.scope, text: best.answer, links: best.links, chips: best.chips ?? crewChips };
  }

  const topicHint = ALERTI_TOPICS.find((topic) => query.includes(normalize(topic.label)));
  if (topicHint) {
    return {
      scope: topicHint.label,
      text: `${topicHint.summary}\n\n${topicHint.detail}`,
      links: [{ label: `Open ${topicHint.label}`, href: `/alerti/features/${topicHint.slug}` }],
      chips: crewChips,
    };
  }

  return {
    scope: "Crew",
    text:
      "I'm not sure I have that one — I only answer from what is published about Alerti on this site.\n\nTry asking about monitoring, product or price changes, stock, AI insights, email alerts, schedules, the workspace, pricing, or whether any of it is live.",
    links: [{ label: "The seven features", href: "/alerti#alerti-features" }],
    chips: crewChips,
  };
}
