import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-background">
      <Container className="text-center">
        <p className="font-mono text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Error 404
        </p>
        <h1 className="mt-4 text-balance text-3xl font-semibold text-primary sm:text-4xl">
          This page couldn&apos;t be found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          The page you're looking for may have been moved or no longer
          exists. Head back to explore our machines or get in touch with our
          team.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="primary" icon={ArrowRight}>
            Back to Home
          </Button>
          <Button href="/products" variant="secondary">
            Explore Machines
          </Button>
        </div>
      </Container>
    </section>
  );
}
