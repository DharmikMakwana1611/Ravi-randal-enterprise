import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for using our website.",
  path: "/terms-and-conditions",
  noIndex: true,
});

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Terms & Conditions", href: "/terms-and-conditions" }]} />
      <Container className="max-w-3xl py-16 sm:py-20">
        <h1 className="text-3xl font-semibold text-primary">Terms &amp; Conditions</h1>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          This is placeholder content. Replace this page with your company's
          actual terms and conditions before publishing the site.
        </p>
      </Container>
    </>
  );
}
