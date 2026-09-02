import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/seo/json-ld";
import { breadcrumbJsonLd } from "@/lib/structuredData";

export default function Breadcrumbs({ items }) {
  const allItems = [{ name: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-surface">
      <JsonLd data={breadcrumbJsonLd(allItems)} />
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5 px-5 py-3 text-xs sm:px-6 lg:px-8">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return (
            <span key={item.href} className="flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight className="size-3 text-muted" aria-hidden="true" />
              ) : null}
              {isLast ? (
                <span className="font-medium text-primary" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
