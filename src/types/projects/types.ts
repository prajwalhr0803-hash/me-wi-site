export interface Project {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  category: "Agent development" | "Product UI";
  /** Small diagram drawn beside the card's tech line. */
  mark: "graph" | "form" | "map";
}
