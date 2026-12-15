import { Download } from "lucide-react";
import { Button } from "@prajwalraopersonal/my-ui/button";
import { PixelCat } from "@/components/PixelCat";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <div className="section-band">
      <section
        id="about"
        className="site-container grid items-start gap-10 py-[clamp(4.5rem,9vw,7.5rem)] lg:grid-cols-[minmax(15rem,0.8fr)_minmax(0,1.2fr)] lg:gap-20"
      >
        <SectionHeading
          title="Product thinking, from the first screen to the service behind it."
          intro="I care about useful interfaces, readable code, and systems that make the next change easier."
        />
        <div className="flex max-w-[46rem] flex-col gap-5 text-[1.05rem] leading-[1.8] text-pretty text-muted-foreground">
          <p>
            I build useful software across the stack: clear interfaces, dependable API integrations, and backend workflows that are straightforward to maintain.
          </p>
          <p>
            At Maplelabs Solutions, I have shipped features for mortgage and geospatial products, built reusable React components, and reduced repeated UI work by about 30%. I also automate parts of the design-to-code workflow.
          </p>
          <p>
            Outside client work, I am developing a Python agent framework that connects local language models to tools, runs them in a simulated environment, and records the results. My focus is practical model integration and reliable agent behavior.
          </p>
          <div className="flex flex-col items-start">
            <PixelCat
              src="/cats/licking.png"
              frames={5}
              frameWidth={48}
              aspectRatio="15/18"
              className="pixel-cat-licking -mb-2 ml-14 w-12"
            />
            <Button
              size="lg"
              nativeButton={false}
              render={<a href="/Prajwal_H_Rao_Resume.pdf" download />}
            >
              <Download data-icon="inline-start" />
              Download my resume
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
