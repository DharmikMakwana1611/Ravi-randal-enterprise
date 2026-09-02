"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border border-border bg-surface transition-colors duration-300 hover:border-accent/50"
    >
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden border-b border-border">
        <Image
          src={product.image}
          alt={`${product.name} — industrial power press machine`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 border border-white/30 bg-primary/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-sm">
          {product.capacity}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-base font-semibold text-primary">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary transition-colors group-hover:text-accent"
          >
            View Details
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
          <Link
            href="/contact"
            className="text-xs font-semibold uppercase tracking-wide text-accent"
          >
            Get Quote
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
