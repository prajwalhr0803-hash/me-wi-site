export type StackLayer = {
  index: string;
  name: string;
  tools: string[];
  line: string;
  proof: string;
};

/**
 * The four layers of the work, from the surface down. Order is the scroll
 * order: each panel is one viewport of the pinned stack scene.
 */
export const STACK_LAYERS: StackLayer[] = [
  {
    index: "01",
    name: "Interface",
    tools: ["React", "Next.js", "TypeScript", "Flutter", "Redux", "Material UI"],
    line: "Interfaces that stay legible under real data: intake forms, document flows, dashboards, approval screens.",
    proof: "10+ production features on a mortgage platform. 20+ reusable components. 15+ REST APIs wired into them.",
  },
  {
    index: "02",
    name: "Backend",
    tools: ["Node.js", "Express", "Flask", "Python", "REST APIs", "SQL", "MongoDB"],
    line: "The services behind the screen: API integration, data workflows, and the parts you only notice when they fail.",
    proof: "Reporting and visualisation backed by REST APIs, geospatial data on a SaaS portal, and config-driven React pages fed by Redux.",
  },
  {
    index: "03",
    name: "Agents",
    tools: ["Ollama", "Local LLMs", "Hugging Face", "Tool calling", "Structured outputs", "RL"],
    line: "Models wired to tools, given a job, and held to it: context engineering, structured output, and a loop that learns.",
    proof: "GEM Network Gym: an LLM + RL framework that troubleshoots network configs in ContainerLab and exports SFT/RLHF data.",
  },
  {
    index: "04",
    name: "Delivery",
    tools: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Linux"],
    line: "Getting it to people and keeping it there: containers, pipelines, cloud resources, and one more deploy.",
    proof: "AWS Certified Developer Associate. Terraform and Kubernetes on the toolkit, Linux on the machine.",
  },
];
