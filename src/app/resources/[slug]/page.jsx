import Image from "next/image";
import { notFound } from "next/navigation";
import { CalendarDays, User } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import ProductCard from "@/components/products/product-card";
import FAQ from "@/components/sections/faq";
import CTASection from "@/components/sections/cta-section";
import JsonLd from "@/components/seo/json-ld";
import { articleJsonLd } from "@/lib/structuredData";
import { resources, getResourceBySlug } from "@/data/resources";
import { products } from "@/data/products";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return resources.map((article) => ({ slug: article.slug }));
}

// Only the slugs above are valid — anything else returns a real 404 status.
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) return {};

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/resources/${article.slug}`,
    image: article.image,
  });
}

export default async function ResourceDetailPage({ params }) {
  const { slug } = await params;
  const article = getResourceBySlug(slug);
  if (!article) notFound();

  const relatedProducts = products.filter((p) =>
    article.relatedProducts?.includes(p.slug)
  );

  return (
    <>
      <JsonLd data={articleJsonLd(article)} />
      <Breadcrumbs
        items={[
          { name: "Resources", href: "/resources" },
          { name: article.title, href: `/resources/${article.slug}` },
        ]}
      />

      <article className="bg-surface py-16 sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-muted">
            <span className="flex items-center gap-1.5">
              <User className="size-3.5" aria-hidden="true" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="size-3.5" aria-hidden="true" />
              Updated{" "}
              {new Date(article.updatedDate).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <div className="spec-frame relative mt-8 aspect-[16/9] w-full overflow-hidden border border-border">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          {article.content.length > 1 ? (
            <nav aria-label="Table of contents" className="mt-10 border border-border bg-background p-6">
              <p className="font-mono text-xs font-medium uppercase tracking-wide text-primary">
                In This Article
              </p>
              <ol className="mt-3 space-y-1.5">
                {article.content.map((section, index) => (
                  <li key={section.heading} className="text-sm text-muted">
                    {index + 1}. {section.heading}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="prose-content mt-10 space-y-8">
            {article.content.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl font-semibold text-primary">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-ink">{section.body}</p>
              </section>
            ))}
          </div>
        </Container>
      </article>

      {relatedProducts.length > 0 ? (
        <section className="bg-background py-16 sm:py-20">
          <Container>
            <h2 className="text-xl font-semibold text-primary">Related Machines</h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.slug} product={product} index={index} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {article.faqs && article.faqs.length > 0 ? (
        <FAQ items={article.faqs} title="Related Questions" />
      ) : null}

      <CTASection />
    </>
  );
}
