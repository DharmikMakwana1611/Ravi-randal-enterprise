import Image from "next/image";
import Reveal from "@/components/ui/reveal";

export default function IndustryCard({ industry, index = 0 }) {
  return (
    <Reveal delay={index * 0.05} className="group relative aspect-[4/5] overflow-hidden border border-border">
      <Image
        src={industry.image}
        alt={`${industry.name} manufacturing using power press machinery`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="text-base font-semibold text-white">{industry.name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-white/70">
          {industry.description}
        </p>
      </div>
    </Reveal>
  );
}
