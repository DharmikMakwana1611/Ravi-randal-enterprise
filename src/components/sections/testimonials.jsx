import { Quote } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";
import Reveal from "@/components/ui/reveal";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="What Clients Say"
          title="Trusted by Manufacturing Teams"
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name + index}
              delay={index * 0.08}
              className="flex flex-col border border-border bg-surface p-7"
            >
              <Quote className="size-5 text-accent" aria-hidden="true" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-primary">
                  {testimonial.name}
                </p>
                <p className="text-xs text-muted">
                  {testimonial.company} &middot; {testimonial.industry}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
