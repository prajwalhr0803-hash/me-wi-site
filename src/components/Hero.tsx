// Rebuilt from the live me-wi portfolio.
import type { CSSProperties } from "react";

export function Hero() {
  return (
    <div className="U7NDMG_sectionBand U7NDMG_greenBand">
      <section id="home" className="site-container fYnnSG_hero">
        <div className="fYnnSG_copy">
          <span data-theme="portfolio" className="badge badge-md badge-primary badge-outline fYnnSG_location" style={{ "--badge-color": "var(--color-primary)", "--me-wi-color": "var(--color-primary)", "--badge-fg": "var(--color-primary-content)" } as CSSProperties}>
            Bengaluru, India
          </span>
          <h1 className="fYnnSG_title">
            I build software from interface to infrastructure.
          </h1>
          <p className="fYnnSG_summary">
            Software engineer in Bengaluru working across React and TypeScript interfaces, backend APIs, cloud tooling, agent development, and AI integration.
          </p>
          <p className="fYnnSG_availability">
            Open to new opportunities
          </p>
          <div className="fYnnSG_actions">
            <a className="fYnnSG_primaryAction" href="#projects">
              View selected work
            </a>
            <a className="fYnnSG_secondaryAction" href="#contact">
              Contact me
            </a>
          </div>
        </div>
        <div className="fYnnSG_visual">
          <figure className="fYnnSG_portraitStage">
            <div className="fYnnSG_portraitArch" aria-hidden="true"></div>
            <img alt="Portrait of Prajwal H Rao" loading="eager" width="960" height="1280" decoding="async" className="fYnnSG_portrait" style={{ color: "transparent" }} sizes="(max-width: 760px) 72vw, 36vw" src="/logo.png" />
          </figure>
          <aside className="fYnnSG_buildMap" aria-label="Areas of software development">
            <p className="fYnnSG_mapHeading">
              How I work across a product
            </p>
            <ol className="fYnnSG_layers">
              <li className="fYnnSG_layer">
                <span>
                  Interface
                </span>
                <span>
                  React · TypeScript · Flutter · Redux · Material UI
                </span>
              </li>
              <li className="fYnnSG_layer">
                <span>
                  Backend
                </span>
                <span>
                  Node.js · Express · Flask · Python · REST APIs
                </span>
              </li>
              <li className="fYnnSG_layer">
                <span>
                  Agents
                </span>
                <span>
                  Agent development · Context engineering · Ollama
                </span>
              </li>
              <li className="fYnnSG_layer">
                <span>
                  Delivery
                </span>
                <span>
                  AWS · Docker · Kubernetes · Terraform · Linux
                </span>
              </li>
            </ol>
          </aside>
        </div>
      </section>
    </div>
  );
}
