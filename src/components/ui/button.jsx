import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-dark border border-accent",
  secondary:
    "bg-transparent text-primary border border-primary/30 hover:border-primary hover:bg-primary/5",
  inverse:
    "bg-white text-primary hover:bg-white/90 border border-white",
  ghost:
    "bg-transparent text-primary hover:bg-primary/5 border border-transparent",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className,
  icon: Icon,
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide uppercase transition-colors duration-200",
    variants[variant],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
        {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
      {Icon ? <Icon className="size-4" aria-hidden="true" /> : null}
    </button>
  );
}
