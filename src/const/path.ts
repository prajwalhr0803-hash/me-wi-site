export type PathStop = {
  period: string;
  title: string;
  org: string;
  body: string;
};

/** The chronology, oldest first. One stop per row of the timeline. */
export const PATH_STOPS: PathStop[] = [
  {
    period: "2021 – 2025",
    title: "B.E. Information Science and Engineering",
    org: "Acharya Institute of Technology · Bengaluru",
    body: "Graduated with a GPA of 8.6 / 10, with coursework in data structures, DBMS, operating systems and object-oriented programming.",
  },
  {
    period: "Jun – Oct 2025",
    title: "Software Engineering Intern",
    org: "Maplelabs Solutions · Bengaluru",
    body: "Built a production analytics dashboard and modular UI components for the GDS Portal geospatial SaaS platform, turning 15+ Figma wireframes into responsive React.",
  },
  {
    period: "Nov 2025 – now",
    title: "Associate Software Engineer",
    org: "Maplelabs Solutions · Bengaluru",
    body: "Frontend on a production mortgage platform: 10+ features across intake, documents, processing and approvals, 20+ reusable React and Material UI components, and 15+ REST APIs integrated and debugged.",
  },
  {
    period: "Jul 2026 – now",
    title: "GEM Network Gym for LLM fine-tuning",
    org: "Maplelabs Solutions · Bengaluru",
    body: "An agentic LLM + RL training loop that troubleshoots network configurations in ContainerLab, scores each attempt, and exports the runs as SFT/RLHF data.",
  },
];
