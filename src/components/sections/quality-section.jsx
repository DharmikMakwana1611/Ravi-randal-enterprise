import { ClipboardCheck, Cog, Layers, Gauge, BadgeCheck } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";

const checkpoints = [
  { icon: Layers, title: "Material Inspection", description: "Incoming material checked before it enters production." },
  { icon: Cog, title: "Component Inspection", description: "Machined and sourced components verified against specification." },
  { icon: ClipboardCheck, title: "Assembly Inspection", description: "Sub-assemblies checked at each stage of build-up." },
  { icon: Gauge, title: "Machine Testing", description: "Stroke, alignment and drive performance tested under load." },
  { icon: BadgeCheck, title: "Final Quality Check", description: "Complete machine reviewed before it is cleared for dispatch." },
];

export default function QualitySection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Built With Discipline"
              title="A Structured Inspection Process, Not a Shortcut"
              description="Every machine goes through a structured manufacturing and inspection process designed to support reliable industrial performance."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
              {checkpoints.map((point, index) => (
                <Reveal
                  key={point.title}
                  delay={index * 0.05}
                  className="flex items-start gap-4 bg-surface p-6"
                >
                  <point.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-primary">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {point.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
