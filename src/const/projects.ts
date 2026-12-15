import type { Project, ProjectFilter } from "@/types/projects/types";

export const PROJECTS: Project[] = [
  {
    title: "GEM Network Gym for LLM Fine-Tuning",
    period: "Jul 2026 – Present",
    summary:
      "Building an agentic LLM + RL framework for autonomous network configuration troubleshooting, using ContainerLab execution and iterative feedback to generate SFT/RLHF training data for BGP, OSPF, and interface/link issues.",
    highlights: [
      "Designed an Input → Parse → Generate → Deploy → Learn → Export pipeline with a GEM-compatible NetworkEnv, pluggable Tinker RL and local SFT backends, schema-constrained LLM outputs, reward-based evaluation, and structured logging.",
    ],
    technologies: ["Python", "LLMs", "RL", "ContainerLab", "Docker"],
    category: "Agent development",
  },
  {
    title: "POS Mortgage Application",
    period: "Nov 2025 – Jun 2026",
    summary:
      "Developed production frontend modules for application intake, document upload, processing, and approval workflows using reusable, config-driven React components.",
    highlights: [
      "Automated Figma-to-config-based React code generation with Copilot and Codex to reduce repetitive implementation effort.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
    category: "Product UI",
  },
  {
    title: "GDS Portal",
    period: "Jul 2025 – Sep 2025",
    summary: "Responsive frontend features for a SaaS platform delivering geospatial and digital solutions.",
    highlights: [
      "Developed responsive React and Material UI frontend features for a SaaS platform delivering geospatial and digital solutions, translating Figma designs into working interfaces.",
    ],
    technologies: ["React", "Material UI", "HTML", "CSS", "Git", "JIRA", "Postman"],
    category: "Product UI",
  },
];

export const PROJECT_FILTERS: ProjectFilter[] = [
  { value: "all", label: "All work" },
  { value: "product", label: "Product UI" },
  { value: "agent", label: "Agent development" },
];
