import type { Group } from "@/types/toolkit/types";

export const TOOLKIT_GROUPS: Group[] = [
  {
    title: "UI and mobile",
    description: "Accessible interfaces, reusable components, and cross-platform UI.",
    items: ["React", "Next.js", "TypeScript", "Flutter", "Redux", "Material UI"],
  },
  {
    title: "Backend and data",
    description: "Services, integrations, and data workflows across the stack.",
    items: ["Node.js", "Express", "Flask", "Python", "C++", "REST APIs", "SQL", "MongoDB"],
  },
  {
    title: "Cloud and operations",
    description: "The tools used to build, run, and ship software.",
    items: ["AWS", "Docker", "Kubernetes", "Linux", "Terraform", "GitHub Actions"],
  },
  {
    title: "Agent development",
    description: "Practical model integration, local inference, and tool-connected agents.",
    items: ["Ollama", "Local LLMs", "Hugging Face", "Tool calling", "Structured outputs"],
  },
];
