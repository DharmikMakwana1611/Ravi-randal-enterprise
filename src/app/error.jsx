"use client";

import { useEffect } from "react";
import { RefreshCw } from "lucide-react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[70vh] items-center bg-background">
      <Container className="text-center">
        <p className="font-mono text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Something Went Wrong
        </p>
        <h1 className="mt-4 text-balance text-3xl font-semibold text-primary sm:text-4xl">
          We hit an unexpected error
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted">
          Please try again. If the problem continues, contact our team and
          we'll help sort it out.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={reset} variant="primary" icon={RefreshCw}>
            Try Again
          </Button>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
