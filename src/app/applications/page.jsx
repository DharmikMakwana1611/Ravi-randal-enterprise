import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import ApplicationCard from "@/components/applications/application-card";
import CTASection from "@/components/sections/cta-section";
import { applications } from "@/data/applications";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Applications",
  description:
    "Explore power press machine applications including punching, blanking, bending, forming and stamping for sheet metal production.",
  path: "/applications",
});

export default function ApplicationsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Applications", href: "/applications" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Applications
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Built for Core Sheet Metal Operations
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Our power press machines are configured for the specific
            operation your production line runs — from punching and blanking
            to bending, forming and stamping.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map((application, index) => (
              <ApplicationCard key={application.slug} application={application} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
