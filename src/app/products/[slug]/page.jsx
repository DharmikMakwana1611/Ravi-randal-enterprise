import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, FileText, CheckCircle2 } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";
import SectionHeading from "@/components/ui/section-heading";
import ProductSpecifications from "@/components/products/product-specifications";
import ProductCard from "@/components/products/product-card";
import ApplicationCard from "@/components/applications/application-card";
import FAQ from "@/components/sections/faq";
import CTASection from "@/components/sections/cta-section";
import JsonLd from "@/components/seo/json-ld";
import { productJsonLd } from "@/lib/structuredData";
import { products, getProductBySlug, getRelatedProducts } from "@/data/products";
import { applications } from "@/data/applications";
import { faqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

// Only the slugs above are valid — anything else returns a real 404 status.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

const productFaqs = faqs.slice(0, 4);

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product, 3);
  const relatedApplications = applications.filter((a) =>
    product.applications.includes(a.slug)
  );

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <Breadcrumbs
        items={[
          { name: "Products", href: "/products" },
          { name: product.name, href: `/products/${product.slug}` },
        ]}
      />

      <section className="border-b border-border bg-surface">
        <Container className="grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-6">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
              Industrial Machinery
            </p>
            <h1 className="text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
              {product.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" variant="primary" icon={ArrowRight}>
                Get a Quote
              </Button>
              <Button href="/contact" variant="secondary" icon={FileText}>
                Request Technical Details
              </Button>
            </div>
          </div>

          <div className="spec-frame lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-border">
              <Image
                src={product.image}
                alt={`${product.name} — industrial power press machine`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain"
              />
              <span className="absolute bottom-4 left-4 border border-accent/40 bg-white/95 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-primary">
                Cap. {product.capacity}
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-background py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Key Features" title="Engineered Into Every Machine" />
            <ul className="mt-7 space-y-4">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-ink">{feature}</span>
                </li>
              ))}
            </ul>

            {product.gallery && product.gallery.length > 1 ? (
              <div className="mt-12">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
                  Machine Gallery
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {product.gallery.map((image) => (
                    <div key={image} className="relative aspect-square overflow-hidden border border-border">
                      <Image
                        src={image}
                        alt={`${product.name} gallery image`}
                        fill
                        sizes="(max-width: 768px) 50vw, 200px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-primary">
              Technical Specifications
            </h3>
            <div className="mt-4">
              <ProductSpecifications specifications={product.specifications} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted">
              Specifications shown are the standard configurable range. Final
              specification is confirmed against your component and
              production requirement.
            </p>
          </div>
        </Container>
      </section>

      {relatedApplications.length > 0 ? (
        <section className="border-t border-border bg-surface py-20 sm:py-28">
          <Container>
            <SectionHeading eyebrow="Applications" title="Where This Machine Is Used" />
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedApplications.map((application, index) => (
                <ApplicationCard key={application.slug} application={application} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {relatedProducts.length > 0 ? (
        <section className="bg-background py-20 sm:py-28">
          <Container>
            <div className="flex items-end justify-between">
              <SectionHeading eyebrow="Related Machines" title="You May Also Consider" />
              <Link
                href="/products"
                className="hidden shrink-0 text-sm font-semibold text-accent sm:block"
              >
                View All
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((related, index) => (
                <ProductCard key={related.slug} product={related} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <FAQ items={productFaqs} title="Common Questions About This Machine" />
      <CTASection />
    </>
  );
}
