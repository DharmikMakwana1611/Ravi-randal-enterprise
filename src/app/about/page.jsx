import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import CTASection from "@/components/sections/cta-section";
import ProcessSection from "@/components/sections/process-section";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "About Us",
  description:
    "Learn about our approach to engineering pneumatic power press machines — machine construction, quality commitment and customer-focused support.",
  path: "/about",
});

const pillars = [
  {
    title: "Engineering Capability",
    description:
      "Machines are engineered around frame rigidity, drive precision and application-specific tooling interfaces.",
  },
  {
    title: "Quality Commitment",
    description:
      "A structured inspection process runs through material, component, assembly and final machine testing.",
  },
  {
    title: "Customer-Focused Approach",
    description:
      "We review your component and production requirement before recommending a machine configuration.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "About", href: "/about" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            About Our Company
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Engineering Machines That Keep Industry Moving
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            {siteConfig.description} Our approach combines robust machine
            construction, precision engineering, quality components and
            practical manufacturing experience.
          </p>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="spec-frame lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-border">
              <Image
                src="/images/infrastructure/factory.png"
                alt={`${siteConfig.companyName} factory floor`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our Approach"
              title="Built on Practical Manufacturing Experience"
              description="Industrial customers care about specifications, capability, reliability and support — that's what we design around, rather than treating the machine as a commodity product."
            />
            <ul className="mt-7 space-y-4">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-primary">{pillar.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{pillar.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ProcessSection />
      <CTASection />
    </>
  );
}
