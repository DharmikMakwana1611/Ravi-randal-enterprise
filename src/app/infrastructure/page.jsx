import Image from "next/image";
import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import Reveal from "@/components/ui/reveal";
import CTASection from "@/components/sections/cta-section";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Infrastructure",
  description:
    "A look inside our manufacturing facility — machine shop, assembly area, testing area, quality inspection and engineering team.",
  path: "/infrastructure",
});

const facilities = [
  { title: "Factory", image: "/images/infrastructure/factory.png", description: "The manufacturing base where machines are engineered and built." },
  { title: "Machine Shop", image: "/images/infrastructure/machine-shop.png", description: "Component manufacturing to specified tolerances." },
  { title: "Assembly Area", image: "/images/infrastructure/assembly-area.png", description: "Sub-systems assembled and checked before integration." },
  { title: "Testing Area", image: "/images/infrastructure/testing-area.png", description: "Machines tested for stroke, alignment and performance under load." },
  { title: "Quality Inspection", image: "/images/infrastructure/quality-inspection.png", description: "Final inspection before a machine is cleared for dispatch." },
  { title: "Engineering Team", image: "/images/infrastructure/engineering-team.png", description: "Engineers reviewing specification and application requirements." },
];

export default function InfrastructurePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Infrastructure", href: "/infrastructure" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Infrastructure
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Where Engineering Becomes Machinery
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Every machine is engineered, built and tested inside a single
            facility — from raw component to finished, tested machine.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map((facility, index) => (
              <Reveal key={facility.title} delay={index * 0.06} className="border border-border bg-surface">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
                  <Image
                    src={facility.image}
                    alt={facility.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-base font-semibold text-primary">{facility.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{facility.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
