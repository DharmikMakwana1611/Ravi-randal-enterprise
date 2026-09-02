import { ArrowRight, MessageCircle } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Reveal from "@/components/ui/reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Talk to Our Engineering Team
          </p>
          <h2 className="text-balance font-heading text-3xl font-semibold text-white sm:text-4xl">
            Looking for the Right Power Press Machine?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Tell us about your production requirement and our team will help
            you identify the right machine configuration.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="primary" icon={ArrowRight}>
              Request a Quote
            </Button>
            <Button href="/contact" variant="inverse" icon={MessageCircle}>
              Talk to an Engineer
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
