import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { processSteps } from "@/data/process";

export default function ProcessSection() {
  return (
    <section className="bg-primary py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How We Build"
          title="From Requirement to Dispatch"
          description="Each machine follows a structured engineering and manufacturing sequence before it reaches your production floor."
          align="center"
          light
        />

        <div className="mt-16 grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-6">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.step}
              delay={index * 0.06}
              className="relative border-t border-white/15 px-5 py-6 lg:border-l lg:border-t-0 lg:first:border-l-0"
            >
              <span className="font-mono text-2xl font-semibold text-accent">
                {step.step}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-white/60">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
