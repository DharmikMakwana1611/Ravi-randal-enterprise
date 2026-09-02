import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site-config";

const points = [
  "Robust machine construction engineered for continuous duty",
  "Precision-machined components and controlled assembly process",
  "Application-focused configuration for your specific production need",
];

export default function AboutSection() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="spec-frame lg:col-span-5">
          <div className="relative aspect-6/9 w-full overflow-hidden border border-border">
            <Image
              src="/images/products/press-4.jpeg"
              alt={`${siteConfig.companyName} manufacturing facility`}
              fill
              sizes="(max-width: 104px) 100vw, 40vw"
              className="object-contain"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="About Our Company"
            title="Engineering Machines That Keep Industry Moving"
            description={siteConfig.description}
          />

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
              Our approach combines robust machine construction, precision
              engineering, quality components and practical manufacturing
              experience — built around what production floors actually need
              from a press machine, day after day.
            </p>

            <ul className="mt-7 space-y-3">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <Button href="/about" variant="secondary">
                Know Our Story
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
