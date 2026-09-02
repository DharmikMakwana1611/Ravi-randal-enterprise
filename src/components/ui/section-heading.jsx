import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  light = false,
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 font-mono text-xs font-medium uppercase tracking-[0.2em]",
            light ? "text-accent" : "text-accent"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-balance text-3xl font-semibold leading-tight sm:text-4xl",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            light ? "text-white/70" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
