import Container from "@/components/ui/container";
import StatCounter from "@/components/ui/stat-counter";
import { siteConfig } from "@/lib/site-config";

export default function TrustMetrics() {
  const metrics = siteConfig.metrics.filter((m) => m.value !== null);

  if (metrics.length === 0) return null;

  return (
    <section className="border-b border-border bg-primary">
      <Container className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 sm:gap-6">
        {metrics.map((metric) => (
          <StatCounter
            key={metric.label}
            value={metric.value}
            suffix={metric.suffix}
            label={metric.label}
          />
        ))}
      </Container>
    </section>
  );
}
