import type { CSSProperties } from "react";

const PATHS = {
  arrow: "M4 12h16m-6-6 6 6-6 6",
  arrowUp: "M6 18 18 6M6 6h12v12",
  chevron: "m9 5 7 7-7 7",
  left: "M20 12H4m6-6-6 6 6 6",
  close: "m6 6 12 12M18 6 6 18",
  menu: "M4 6h16M4 12h16M4 18h16",
  home: "m3 10 9-7 9 7v10H3Zm6 10v-7h6v7",
  chart: "M4 20h17M7 16V9m5 7V4m5 12v-5",
  users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M15 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  database: "M20 6c0 2-3.6 3-8 3S4 8 4 6s3.6-3 8-3 8 1 8 3Zm0 0v12c0 2-3.6 3-8 3s-8-1-8-3V6m0 6c0 2 3.6 3 8 3s8-1 8-3",
  dashboard: "M3 3h7v8H3Zm11 0h7v5h-7ZM3 15h7v6H3Zm11-3h7v9h-7Z",
  target: "M21 12a9 9 0 1 1-9-9m5 0v4h4m-9 5 8-8m-3 8a5 5 0 1 1-5-5",
  search: "m16.5 16.5 4 4M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z",
  network: "M9 4h6v5H9ZM2 16h6v5H2Zm14 0h6v5h-6ZM12 9v4M5 16v-3h14v3",
  bot: "M12 3v3M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Zm-2 1v4m20-4v4M8 11v2m8-2v2m-7 4h6",
  box: "m12 3 9 5-9 5-9-5 9-5Zm9 5v9l-9 5-9-5V8m9 5v9M7.5 5.5l9 5",
  mail: "M3 5h18v14H3Zm0 1 9 7 9-7",
  send: "m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6",
  document: "M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8M8 16h8",
  shield: "m12 3 9 4v6c0 5-9 9-9 9s-9-4-9-9V7l9-4Zm-4 9 3 3 5-6",
  check: "m5 12 4 4L19 6",
  plus: "M12 5v14M5 12h14",
  clock: "M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  info: "M12 11v6m0-10v.01m9 5a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  settings: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Zm0-6v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2",
  spark: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z",
  sheet: "M5 3h14v18H5ZM5 8h14M5 12h14M5 16h14M10 8v13",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, className, style }: { name: IconName; size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}