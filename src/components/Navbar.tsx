"use client";

// Rebuilt from the live me-wi portfolio. Menu toggles the mobile drawer.
import { useState } from "react";
import type { CSSProperties } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Toolkit", "#toolkit"],
    ["Contact", "#contact"],
  ];
  return (
    <>
    <nav data-theme="portfolio" className="navbar me-wi-navbar fH7IsW_navbar fH7IsW_warmHeader me-wi-navbar-sticky me-wi-navbar-responsive">
      <div className="navbar-start"></div>
      <div className="navbar-center">
        <nav aria-label="Primary navigation" className="fH7IsW_desktopLinks">
          <a className="fH7IsW_navLink" href="#about">
            About
          </a>
          <a className="fH7IsW_navLink" href="#experience">
            Experience
          </a>
          <a className="fH7IsW_navLink" href="#projects">
            Projects
          </a>
          <a className="fH7IsW_navLink" href="#toolkit">
            Toolkit
          </a>
          <a className="fH7IsW_navLink" href="#contact">
            Contact
          </a>
        </nav>
      </div>
      <div className="navbar-end">
        <div className="fH7IsW_navActions">
          <a className="fH7IsW_contactLink" href="#contact">
            Get in touch
          </a>
          <button type="button" data-theme="portfolio" className="btn btn-md btn-primary btn-outline fH7IsW_menuButton" style={{ "--btn-color": "var(--color-primary)", "--me-wi-color": "var(--color-primary)", "--btn-fg": "var(--color-primary-content)" } as CSSProperties} aria-expanded={open} aria-controls="mobile-navigation">
            Menu
          </button>
        </div>
      </div>
    </nav>
      {open && (
        <div className="rebuilt-mobile-menu" id="mobile-navigation" role="dialog" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
