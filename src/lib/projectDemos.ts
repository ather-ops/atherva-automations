export const PROJECT_DEMOS = [
  {
    id: "cafe-sales",
    title: "Cafe Sales Analysis",
    category: "CAFE / DATA ANALYSIS",
    description: "A project presentation showing our cafe sales analysis work.",
    filename: "Cafe_Sales_Analysis.pptx",
    size: "612.25 KB",
    url: "https://www.mediafire.com/file/k14dwf8x4hzbypf/Cafe_Sales_Analysis.pptx/file",
    icon: "chart" as const,
  },
  {
    id: "hospital-sql",
    title: "Hospital SQL Analysis",
    category: "HOSPITAL / SQL ANALYTICS",
    description: "A project presentation of hospital management analysis using SQL.",
    filename: "Hospital_Management_SQL_Analysis (1).pptx",
    size: "793.41 KB",
    url: "https://www.mediafire.com/file/c5wk85o12jei07j/Hospital_Management_SQL_Analysis+(1).pptx/file",
    icon: "database" as const,
  },
] as const;

export type ProjectDemo = (typeof PROJECT_DEMOS)[number];