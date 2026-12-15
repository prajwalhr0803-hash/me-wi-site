import type { Project, ProjectFilter } from "@/types/projects/types";

export const PROJECTS: Project[] = [
  {
    title: "Tool-using agents with local language models",
    period: "Jul 2026 – Present",
    summary:
      "A Python framework that connects local models to tools and a contained simulator, then checks and records each agent run.",
    highlights: [
      "Built a reusable loop for task parsing, action generation, tool calls, verification, and feedback.",
      "Integrated Ollama and Hugging Face model workflows with simulator tooling.",
      "Added structured outputs and logs so agent behavior is traceable.",
    ],
    technologies: ["Python", "Ollama", "Hugging Face", "GEM", "ContainerLab"],
    category: "Agent development",
  },
  {
    title: "Mortgage application workflows",
    period: "Nov 2025 – Jun 2026",
    summary:
      "Production UI for a mortgage platform, spanning application intake, document upload, processing, and approval.",
    highlights: [
      "Built reusable, config-driven React interfaces for multi-step workflows.",
      "Integrated REST APIs and improved repeated UI delivery by approximately 30%.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
    category: "Product UI",
  },
  {
    title: "Geospatial SaaS portal",
    period: "Jul 2025 – Sep 2025",
    summary: "Responsive frontend features for a SaaS platform delivering geospatial and digital services.",
    highlights: [
      "Converted 15+ design wireframes into responsive React components.",
      "Debugged API and third-party integration issues with Postman.",
    ],
    technologies: ["React", "Material UI", "HTML", "CSS", "REST APIs"],
    category: "Product UI",
  },
  {
    title: "Data analytics dashboard",
    period: "Jun 2025 – Oct 2025",
    summary: "A reporting dashboard that turns API data into readable reports and visualizations.",
    highlights: [
      "Built production dashboard views with React and Material UI.",
      "Connected reporting workflows to REST APIs.",
    ],
    technologies: ["React", "Material UI", "REST APIs"],
    category: "Product UI",
  },
];

export const PROJECT_FILTERS: ProjectFilter[] = [
  { value: "all", label: "All work" },
  { value: "product", label: "Product UI" },
  { value: "agent", label: "Agent development" },
];
