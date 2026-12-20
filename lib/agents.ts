export interface AgentDef {
  name: string;
  color: string;
}

/** Saturated colours so each bot reads clearly on the cream background. */
export const AGENTS: AgentDef[] = [
  { name: "Scout", color: "#2563eb" },
  { name: "Layout", color: "#ca8a04" },
  { name: "Typeset", color: "#059669" },
  { name: "Motion", color: "#db2777" },
  { name: "QA", color: "#7c3aed" },
  { name: "Deploy", color: "#ea580c" },
  { name: "Copy", color: "#0891b2" },
  { name: "Lint", color: "#57534e" },
  { name: "Index", color: "#16a34a" },
  { name: "Render", color: "#9333ea" },
  { name: "Palette", color: "#d97706" },
  { name: "Review", color: "#dc2626" },
];
