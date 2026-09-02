import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import Reveal from "@/components/ui/reveal";
import { resources } from "@/data/resources";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Resources & Machine Guides",
  description:
    "Guides on pneumatic power press machines — how they work, how to choose the right capacity, and how they compare to mechanical presses.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Resources", href: "/resources" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Resources
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Machine Guides &amp; Engineering Notes
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Practical guides on pneumatic power press machines — how they
            work, how to choose the right configuration, and how they compare
            to other press types.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {resources.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.06} className="group flex flex-col border border-border bg-surface">
                <Link href={`/resources/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden border-b border-border">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    {new Date(article.publishedDate).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                  <h2 className="mt-2 text-base font-semibold text-primary">
                    <Link href={`/resources/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {article.excerpt}
                  </p>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary transition-colors group-hover:text-accent"
                  >
                    Read Article
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
