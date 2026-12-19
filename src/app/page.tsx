import { Hero } from "@/components/Hero/Hero";
import { Stack } from "@/components/Stack/Stack";
import { Work } from "@/components/Work/Work";
import { Path } from "@/components/Path/Path";
import { Record } from "@/components/Record/Record";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main id="main-content">
        <Hero />
        <Stack />
        <Work />
        <Path />
        <Record />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
