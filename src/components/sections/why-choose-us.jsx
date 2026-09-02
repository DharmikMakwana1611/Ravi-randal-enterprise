import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";

const reasons = [
  {
    number: "01",
    title: "Robust Machine Construction",
    description:
      "Frame and structural components built for continuous industrial duty cycles.",
  },
  {
    number: "02",
    title: "Precision Engineering",
    description:
      "Guideways, ram alignment and drive components engineered to hold tolerance.",
  },
  {
    number: "03",
    title: "Consistent Production Performance",
    description:
      "Machines designed to hold accuracy and output across long production runs.",
  },
  {
    number: "04",
    title: "Quality Components",
    description:
      "Sourced and inspected components in the pneumatic drive and control systems.",
  },
  {
    number: "05",
    title: "Application-Focused Solutions",
    description:
      "Configuration reviewed against your component, material and production rate.",
  },
  {
    number: "06",
    title: "Responsive Service Support",
    description:
      "Technical support and service coordination after the machine is installed.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Industries Choose Us"
          title="Built by Engineers Who Understand Production Floors"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal
              key={reason.number}
              delay={index * 0.05}
              className="bg-surface p-8"
            >
              <span className="font-mono text-xs font-medium text-accent">
                {reason.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-primary">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {reason.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
