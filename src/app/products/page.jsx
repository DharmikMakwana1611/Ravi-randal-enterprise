import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import ProductGrid from "@/components/products/product-grid";
import CTASection from "@/components/sections/cta-section";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industrial Power Press, Shearing & Hydraulic Press Machines",
  description:
    "Browse our range of power press machines, shearing machines, hydraulic press machines, and H-type press machines engineered for precision manufacturing.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Products", href: "/products" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Our Machinery
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Industrial Power Press, Shearing & Hydraulic Press Machinery
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Each machine is configured around capacity, stroke and table
            requirements for your application. Explore our full range below or
            talk to our team about a customized machinery configuration.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <ProductGrid products={products} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
