export type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  read: string;
  excerpt: string;
  body: { heading?: string; text: string }[];
  takeaways: string[];
};

export const INSIGHTS: Insight[] = [
  {
    slug: "five-numbers",
    title: "The five numbers worth reviewing every week",
    category: "Fundamentals",
    date: "12 January 2026",
    read: "5 min",
    excerpt: "Most dashboards fail because they show everything. A weekly review needs a short list you will actually look at.",
    body: [
      { text: "A weekly review is a habit, and habits fail when they are expensive. If your review takes forty minutes and produces no decision, it will quietly stop happening by March." },
      { heading: "Start with five", text: "Revenue, gross margin, average order value, repeat-purchase rate and active customers cover most owner-managed businesses. They answer how much came in, how much you kept, how much each transaction was worth, whether people came back, and how many people you are actually serving." },
      { heading: "Compare like with like", text: "A holiday week is not a normal week. Compare against the same period last year, or against a rolling four-week average, and note the comparison you used. A number without a baseline is decoration." },
      { heading: "End with one decision", text: "Close every review by writing down one decision and one question to investigate. If a measure has never once changed a decision, take it off the list. That is not failure — that is the list working." },
    ],
    takeaways: [
      "Five measures beat fifty if you read them every week",
      "Always state the comparison period alongside the number",
      "Retire any measure that has never changed a decision",
    ],
  },
  {
    slug: "clean-data",
    title: "Clean data is a commercial advantage, not an IT chore",
    category: "Data foundations",
    date: "3 February 2026",
    read: "6 min",
    excerpt: "The most expensive analysis problems start upstream, in how records are entered and exported.",
    body: [
      { text: "Nearly every disappointing analysis traces back to the same handful of issues: the same product recorded under three names, dates stored as text, refunds counted as sales, and duplicate rows from an export that was run twice." },
      { heading: "Agree names once", text: "A short naming convention for products, services and channels is the cheapest analytics investment available. It costs an afternoon and saves the same afternoon every single month afterwards." },
      { heading: "Keep the original", text: "Never clean in place. Keep an untouched copy of every export, do the cleaning in a separate step, and log what you changed. When a number is challenged — and it will be — you can retrace it." },
      { heading: "Reconcile before you conclude", text: "Check your cleaned totals against the source system before you draw a single chart. If revenue in your analysis does not match the till, nothing downstream is trustworthy." },
      { heading: "Good enough is a real standard", text: "You do not need a perfect warehouse to start. You need to know where the gaps are and to say so plainly when you present the findings." },
    ],
    takeaways: [
      "Naming conventions pay for themselves in one month",
      "Clean in a separate step and keep the raw file",
      "Reconcile to source before drawing conclusions",
    ],
  },
  {
    slug: "retention-first",
    title: "Your next growth opportunity may already be a customer",
    category: "Customers",
    date: "24 February 2026",
    read: "5 min",
    excerpt: "Acquisition gets the attention. Retention often has the shorter path to revenue.",
    body: [
      { text: "New and returning customers behave differently enough that averaging them together hides the story. Split them in every analysis and the picture usually changes." },
      { heading: "Measure the gap", text: "Look at the time between purchases for your repeat customers. When that gap starts stretching, it is an early signal — usually earlier than a revenue dip shows up in the monthly total." },
      { heading: "Segment by behaviour, not intuition", text: "Group customers by what they bought and how often, not by the categories you assume exist. Behavioural segments are testable; intuitive ones tend to confirm what you already believed." },
      { heading: "Treat patterns as questions", text: "A cluster of lapsed customers is a prompt to investigate, not proof of why they left. The data shows what happened; a phone call often explains it." },
    ],
    takeaways: [
      "Always split new from returning customers",
      "Widening purchase gaps are an early warning",
      "Behavioural segments beat assumed ones",
    ],
  },
  {
    slug: "before-ai",
    title: "Before adding AI, find the problem worth solving",
    category: "Applied AI",
    date: "10 March 2026",
    read: "7 min",
    excerpt: "The failure mode is not bad technology. It is applying capable technology to a vague problem.",
    body: [
      { text: "A convincing demonstration and a dependable workflow are different things. Demonstrations run on clean inputs and a friendly audience. Workflows run on Tuesday afternoons with incomplete data and someone waiting." },
      { heading: "Pick a narrow task", text: "The best first candidate is repeated often, has a clear input and output, already follows a written procedure, and can be checked quickly by someone who knows the business." },
      { heading: "Set a baseline first", text: "Measure how long the task takes and how often it goes wrong today. Without that, you cannot tell whether the new system is an improvement or just newer." },
      { heading: "Keep a person accountable", text: "Automation should shorten the work, not remove the person who answers for the outcome. Name that person before you start." },
      { heading: "Sequence matters", text: "Analysis first, because it tells you which problems are actually costing you. Automation second, aimed at the ones that are." },
    ],
    takeaways: [
      "Narrow, repeated, checkable tasks make the best first candidates",
      "Measure the current process before replacing it",
      "Keep a named person accountable for the output",
    ],
  },
  {
    slug: "dashboard-that-gets-used",
    title: "How to build a dashboard people actually open",
    category: "Practice",
    date: "28 March 2026",
    read: "4 min",
    excerpt: "Adoption is a design problem. Most unused dashboards were built to impress rather than to be read.",
    body: [
      { text: "An unopened dashboard is not a data problem. It is usually a design decision: too many charts, no clear order, and no obvious answer to the question the reader arrived with." },
      { heading: "One screen, one question", text: "Lead with the measure that matters most, at the top, in the largest type. Everything else supports it or moves to a second page." },
      { heading: "Write the sentence", text: "If you cannot summarise the dashboard in one sentence, it is not finished. That sentence usually belongs on the dashboard itself." },
      { heading: "Design for the tired reader", text: "Assume it is being read at the end of a long day on a phone. Short labels, obvious units, no jargon and no chart that needs a legend to decode." },
    ],
    takeaways: [
      "Lead with the single most important measure",
      "If you cannot summarise it in one sentence, it is unfinished",
      "Design for a phone at the end of a long day",
    ],
  },
  {
    slug: "questions-not-tools",
    title: "Buy the question, not the tool",
    category: "Fundamentals",
    date: "14 April 2026",
    read: "5 min",
    excerpt: "Tool selection is the easiest part of an analytics project and the least likely to determine whether it works.",
    body: [
      { text: "Businesses often start by choosing a platform, then look for questions to justify it. The order is backwards, and it is why so many licences go unused after the first quarter." },
      { heading: "Write the question down", text: "'Which products drive repeat purchases?' is a question. 'Better visibility' is a wish. Only the first can be answered, tested and closed." },
      { heading: "Check it is answerable", text: "Before any build, confirm that the data needed to answer the question exists, covers a useful period and is reliable enough to trust." },
      { heading: "Then pick the smallest tool", text: "A spreadsheet that answers the question this month beats a platform that might answer it next year. Scale up only when the ceiling is real." },
    ],
    takeaways: [
      "Write the question before choosing anything",
      "Confirm the data can answer it before building",
      "Use the smallest tool that closes the question",
    ],
  },
];

export type Blueprint = {
  slug: string;
  sector: string;
  title: string;
  situation: string;
  questions: string[];
  approach: { title: string; detail: string }[];
  delivered: string[];
  signals: { value: string; label: string }[];
};

export const BLUEPRINTS: Blueprint[] = [
  {
    slug: "independent-retail",
    sector: "Independent retail",
    title: "Untangling three years of till exports",
    situation:
      "A single-site retailer with three years of till history in monthly spreadsheets, product names entered inconsistently, and no reliable view of which lines actually made money after discounts.",
    questions: [
      "Which product lines contribute most gross margin, not just revenue?",
      "How much are discounts costing across a full year?",
      "Which weekdays justify additional staffing?",
    ],
    approach: [
      { title: "Consolidate", detail: "Merge thirty-six monthly exports into one dataset with a single product taxonomy agreed with the owner." },
      { title: "Reconcile", detail: "Match annual totals against filed accounts before any analysis begins, and document the variance." },
      { title: "Separate margin from volume", detail: "Analyse contribution after discount, so high-turnover, low-margin lines stop masking the profitable ones." },
      { title: "Test the staffing question", detail: "Compare basket value and transaction count by weekday against the rota to see where cover is mismatched." },
    ],
    delivered: ["Unified three-year dataset", "Margin-by-line dashboard", "Discount impact summary", "Weekday staffing review"],
    signals: [
      { value: "36", label: "Monthly exports consolidated" },
      { value: "1", label: "Agreed product taxonomy" },
      { value: "3", label: "Questions answered and closed" },
    ],
  },
  {
    slug: "professional-services",
    sector: "Professional services",
    title: "Finding the profitable client mix",
    situation:
      "A small practice billing by project, unsure which client types were genuinely profitable once delivery hours were counted properly against fees.",
    questions: [
      "What is realised margin per project type after delivery hours?",
      "Which client segments generate repeat work?",
      "Where does scope routinely exceed the quote?",
    ],
    approach: [
      { title: "Join the sources", detail: "Combine invoicing records with timesheet exports on a common project identifier." },
      { title: "Define realised rate", detail: "Agree one definition of effective hourly rate with the partners and apply it consistently." },
      { title: "Look at the tail", detail: "Examine the projects that overran, rather than only the averages that hide them." },
    ],
    delivered: ["Realised-rate model", "Client segment view", "Scope overrun register", "Quoting checklist"],
    signals: [
      { value: "2", label: "Systems reconciled" },
      { value: "1", label: "Shared definition of margin" },
      { value: "12", label: "Months of history reviewed" },
    ],
  },
  {
    slug: "hospitality-group",
    sector: "Hospitality",
    title: "One number both sites could agree on",
    situation:
      "A two-site hospitality group where each location reported performance differently, making any comparison between them an argument rather than an analysis.",
    questions: [
      "Can both sites be measured on a single, agreed basis?",
      "How does covers-per-hour vary between them?",
      "What does the difference cost across a quarter?",
    ],
    approach: [
      { title: "Agree definitions first", detail: "Run a short workshop to settle what counts as a cover, a shift and a comparable week before touching data." },
      { title: "Normalise the exports", detail: "Rebuild both sites' data to the agreed definitions and note where history cannot be restated." },
      { title: "Report side by side", detail: "One dashboard, identical measures, with the limitations printed on the page." },
    ],
    delivered: ["Shared measure definitions", "Two-site comparison dashboard", "Restatement notes", "Quarterly review format"],
    signals: [
      { value: "2", label: "Sites on one basis" },
      { value: "1", label: "Definitions document" },
      { value: "4", label: "Quarterly reviews scoped" },
    ],
  },
];
