import type { Job } from "@/types/experience/types";

export const JOBS: Job[] = [
  {
    period: "Nov 2025 – Present",
    location: "Bengaluru, India",
    title: "Associate Software Engineer",
    company: "Maplelabs Solutions Pvt. Ltd.",
    summary:
      "Frontend engineer on a production mortgage platform, covering application intake, document workflows, and approval tracking.",
    highlights: [
      "Delivered 10+ production features across application intake, processing, documents, and approvals.",
      "Built 20+ reusable React and Material UI components and integrated 15+ REST APIs.",
      "Created config-driven React and TypeScript pages with Redux and automated repetitive design-to-code tasks.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
  },
  {
    period: "Jun 2025 – Oct 2025",
    location: "Bengaluru, India",
    title: "Software Engineering Intern",
    company: "Maplelabs Solutions Pvt. Ltd.",
    summary:
      "Contributed to a production analytics dashboard and a geospatial SaaS platform.",
    highlights: [
      "Built reporting and visualization interfaces backed by REST APIs.",
      "Turned 15+ design wireframes into responsive React features.",
      "Created modular UI components and debugged third-party integrations.",
    ],
    technologies: ["React", "Material UI", "REST APIs", "Postman"],
  },
];
