import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import IndustryCard from "@/components/industries/industry-card";
import CTASection from "@/components/sections/cta-section";
import { industries } from "@/data/industries";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "Power press machinery supporting automotive components, electrical equipment, sheet metal fabrication, appliances and general manufacturing.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Industries", href: "/industries" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Industries We Serve
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Supporting Production Across Manufacturing Sectors
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            From automotive components to general engineering workshops, our
            machines are configured to the tonnage and tooling each sector
            requires.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <IndustryCard key={industry.slug} industry={industry} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
