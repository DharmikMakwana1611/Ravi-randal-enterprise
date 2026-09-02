import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import ContactForm from "@/components/forms/contact-form";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us / Get a Quote",
  description:
    "Get in touch with our team for power press machine enquiries, technical details or a production requirement quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />

      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <Container>
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Get a Quote
          </p>
          <h1 className="max-w-2xl text-balance text-3xl font-semibold leading-tight text-primary sm:text-4xl">
            Looking for the Right Power Press Machine?
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
            Tell us about your production requirement and our team will help
            you identify the right machine configuration.
          </p>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="border border-border bg-surface p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-6 border border-border bg-surface p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Phone</p>
                  <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="text-sm font-medium text-primary hover:text-accent">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">WhatsApp</p>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:text-accent"
                  >
                    Message us on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Email</p>
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-sm font-medium text-primary hover:text-accent">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Factory Address</p>
                  <p className="text-sm font-medium text-primary">
                    {siteConfig.address.line1}, {siteConfig.address.locality},{" "}
                    {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">Business Hours</p>
                  {siteConfig.businessHours.map((entry) => (
                    <p key={entry.days} className="text-sm text-primary">
                      {entry.days}: {entry.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 aspect-[4/3] w-full overflow-hidden border border-border">
              <iframe
                title="Factory location map"
                src={siteConfig.address.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
