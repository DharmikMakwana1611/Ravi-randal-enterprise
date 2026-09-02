import Hero from "@/components/hero/hero";
import TrustMetrics from "@/components/sections/trust-metrics";
import AboutSection from "@/components/sections/about-section";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Button from "@/components/ui/button";
import ProductGrid from "@/components/products/product-grid";
import ApplicationCard from "@/components/applications/application-card";
import IndustryCard from "@/components/industries/industry-card";
import WhyChooseUs from "@/components/sections/why-choose-us";
import ProcessSection from "@/components/sections/process-section";
import QualitySection from "@/components/sections/quality-section";
import InfrastructureSection from "@/components/sections/infrastructure-section";
import Testimonials from "@/components/sections/testimonials";
import FAQ from "@/components/sections/faq";
import CTASection from "@/components/sections/cta-section";
import { products } from "@/data/products";
import { applications } from "@/data/applications";
import { industries } from "@/data/industries";
import { faqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pneumatic Power Press Machine Manufacturer",
  description:
    "Manufacturer of pneumatic power press machines and industrial press machinery for precision sheet metal punching, blanking and forming.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustMetrics />
      <AboutSection />

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Our Machines"
              title="Pneumatic Power Press Machines Engineered for Consistent Production"
            />
            <Button href="/products" variant="secondary" className="shrink-0">
              View All Machines
            </Button>
          </div>
          <div className="mt-12">
            <ProductGrid products={products.slice(0, 6)} />
          </div>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Applications"
            title="Built for Core Sheet Metal Operations"
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {applications.slice(0, 4).map((application, index) => (
              <ApplicationCard key={application.slug} application={application} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Supporting Production Across Manufacturing Sectors"
            align="center"
          />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {industries.slice(0, 8).map((industry, index) => (
              <IndustryCard key={industry.slug} industry={industry} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <ProcessSection />
      <QualitySection />
      <InfrastructureSection />
      <Testimonials />
      <FAQ items={faqs} />
      <CTASection />
    </>
  );
}
