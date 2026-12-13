"use client";

// Selected work. Rebuilt from the hydrated page. Filter tabs + project entries.

import { useState, type CSSProperties } from "react";

interface Project {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  category: "Agent development" | "Product UI";
}

const projects: Project[] = [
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

type Filter = "All work" | "Product UI" | "Agent development";
const filters: Filter[] = ["All work", "Product UI", "Agent development"];

const badgeStyle = {
  "--badge-color": "var(--color-primary)",
  "--me-wi-color": "var(--color-primary)",
  "--badge-fg": "var(--color-primary-content)",
} as CSSProperties;

function TechBadge({ label }: { label: string }) {
  return (
    <span className="badge badge-md badge-primary badge-soft" data-theme="portfolio" style={badgeStyle}>
      {label}
    </span>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All work");
  const featured = projects.find((p) => p.category === "Agent development");
  const products = projects.filter((p) => p.category === "Product UI");
  const showFeatured = filter !== "Product UI" && featured !== undefined;
  const showProducts = filter !== "Agent development";

  return (
    <div className="U7NDMG_sectionBand U7NDMG_greenBand">
      <section className="site-container site-section" id="projects">
        <header className="section-heading">
          <p className="section-eyebrow">Selected work</p>
          <h2 className="section-title">Interfaces shipped. Agents explored.</h2>
          <p className="section-intro">
            Client work stays at the product level; the independent build shows how I connect models, tools, and software.
          </p>
        </header>

        <div
          className="me-wi-tabs KywTbq_filters me-wi-tabs-mobile-tabs me-wi-tabs-desktop-tabs"
          data-theme="portfolio"
          style={{ "--me-wi-color": "primary" } as CSSProperties}
        >
          <div className="tabs tabs-md tabs-border me-wi-tabs-bar" role="tablist">
            {filters.map((name) => (
              <button
                aria-selected={filter === name}
                className={filter === name ? "tab tab-active" : "tab"}
                key={name}
                onClick={() => setFilter(name)}
                role="tab"
                type="button"
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="KywTbq_results">
          {showFeatured && featured && (
            <div
              className="card bg-base-100 card-md KywTbq_featured card-border"
              data-theme="portfolio"
              style={
                {
                  "--me-wi-foreground": "var(--ink)",
                  "--me-wi-background": "var(--surface)",
                  "--me-wi-border-color": "var(--line)",
                } as CSSProperties
              }
            >
              <div className="card-body">
                <h2 className="card-title">{featured.title}</h2>
                <p className="KywTbq_period">{featured.period}</p>
                <p className="KywTbq_summary">{featured.summary}</p>
                <ul className="KywTbq_highlights">
                  {featured.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="KywTbq_technologies">
                  {featured.technologies.map((tech) => (
                    <TechBadge key={tech} label={tech} />
                  ))}
                </div>
                <div className="card-actions">
                  <TechBadge label={featured.category} />
                </div>
              </div>
            </div>
          )}

          {showProducts &&
            products.map((project) => (
              <article className="KywTbq_productRow" key={project.title}>
                <div className="KywTbq_productHeading">
                  <h3>{project.title}</h3>
                  <span>{project.period}</span>
                </div>
                <p>{project.summary}</p>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="KywTbq_stack">{project.technologies.join(" / ")}</p>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
}
