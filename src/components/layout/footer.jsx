import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import Container from "@/components/ui/container";
import { siteConfig } from "@/lib/site-config";
import { products } from "@/data/products";
import { applications } from "@/data/applications";

const footerColumns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Industries", href: "/industries" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Products",
    links: products.slice(0, 4).map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
  },
  {
    title: "Applications",
    links: applications.slice(0, 4).map((a) => ({ label: a.name, href: "/applications" })),
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources" },
      { label: "FAQs", href: "/#faq" },
      { label: "Machine Guides", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="font-heading text-xl font-bold tracking-tight">
              {siteConfig.shortName}
              <span className="text-accent">.</span>
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2.5 transition-colors hover:text-accent"
              >
                <Phone className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-accent"
              >
                <Mail className="size-4 shrink-0 text-accent" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.city},{" "}
                  {siteConfig.address.state} {siteConfig.address.postalCode}
                </span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/65 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
