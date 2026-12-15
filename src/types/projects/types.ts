export interface Project {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  category: "Agent development" | "Product UI";
}

export interface ProjectFilter {
  value: string;
  label: string;
}
