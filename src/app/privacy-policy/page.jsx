import Container from "@/components/ui/container";
import Breadcrumbs from "@/components/ui/breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for our website and enquiry forms.",
  path: "/privacy-policy",
  noIndex: true,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />
      <Container className="max-w-3xl py-16 sm:py-20">
        <h1 className="text-3xl font-semibold text-primary">Privacy Policy</h1>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          This is placeholder content. Replace this page with your company's
          actual privacy policy, covering what information is collected
          through the enquiry form, how it is used, and how it is stored,
          before publishing the site.
        </p>
      </Container>
    </>
  );
}
