import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { TechTicker } from "@/components/TechTicker";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Toolkit } from "@/components/Toolkit";
import { Education } from "@/components/Education";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <ScrollProgress />
      <main id="main-content">
        <Hero />
        <TechTicker />
        <About />
        <Experience />
        <Projects />
        <Toolkit />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
