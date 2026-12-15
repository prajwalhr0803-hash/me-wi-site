import { Navbar } from "@/components/Navbar/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress/ScrollProgress";
import { Hero } from "@/components/Hero/Hero";
import { TechTicker } from "@/components/TechTicker/TechTicker";
import { About } from "@/components/About/About";
import { Experience } from "@/components/Experience/Experience";
import { Projects } from "@/components/Projects/Projects";
import { Toolkit } from "@/components/Toolkit/Toolkit";
import { Education } from "@/components/Education/Education";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";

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
