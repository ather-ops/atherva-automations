export const PREVIEW_ACTION_RESPONSE = "I'm currently running in preview mode. My AI backend isn't connected yet, so I can't execute this action.";

/** Local educational replies only: never performs or implies a workspace mutation. */
export function getDemoResponse(input: string): string {
  const q = input.toLowerCase().trim();
  const action = /\b(add|connect|set up|setup|configure|create|change|update|delete|remove|start|stop|enable|disable|schedule|send|monitor|track|save|check|show|list|fetch|run|manage)\b/.test(q);
  const explanatory = /^(how|what|why|when|where|can you explain|explain|tell me|help me understand|describe)\b/.test(q) || /\b(how|what|explain)\b/.test(q);
  if (action && !explanatory) return PREVIEW_ACTION_RESPONSE;
  if (/privacy|password|credentials|api key|sensitive/.test(q)) return "Please do not share passwords, API keys or sensitive information in this preview. crew has no account access or connected backend. For questions about data handling, see Atherva’s published privacy policy.";
  if (/price|cost|launch|pricing|available|release/.test(q) && /alerti|launch|pricing|cost|release/.test(q)) return "Alerti is in development. Pricing, a launch date and feature availability have not been announced.";
  if (/schedule|frequency|interval/.test(q)) return "Monitoring schedules are planned to let you choose how often checks run. In a future connected workspace, you would review and select an available frequency. Scheduling is not available in this preview.";
  if (/price|stock|availability/.test(q)) return "Alerti is intended to compare product information over time and identify price or stock changes. Insights and email alerts are planned; no live checks or alerts are running here.";
  if (/new product|new listing|catalog change/.test(q)) return "Alerti is intended to identify newly discovered products and changes in publicly accessible Shopify catalogs. No catalogs are monitored in this preview.";
  if (/shopify|store|connect/.test(q)) return "Alerti is being designed to monitor publicly accessible Shopify product catalogs. In a future workspace you would add a store and review its monitoring settings. Store setup and integrations are not connected in this preview.";
  if (/\b(recipients?|emails?|notifications?|alerts?)\b/.test(q)) return "Email recipients and alert preferences are planned for a future release. This preview cannot add recipients or send notifications.";
  if (/automate|crew|assistant|you do/.test(q)) return "crew is planned to help configure stores, schedules, recipients and alert preferences, and explain monitoring activity through authorized backend tools. Today I can only provide predefined guidance; I cannot make changes or access live data.";
  if (/alerti|understand|product|help/.test(q)) return "Alerti is an in-development competitive intelligence product intended to monitor public Shopify catalogs for product, price and stock changes. AI-generated insights, scheduled checks and email alerts are planned—not available in this preview.";
  if (/status|activity|report|summary|summarize|summarise/.test(q)) return PREVIEW_ACTION_RESPONSE;
  return "I can share preview guidance about Alerti, Shopify monitoring, planned alerts and schedules. I don't have access to live data or an AI backend yet.";
}
