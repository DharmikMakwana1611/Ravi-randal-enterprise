import Image from "next/image";
import Reveal from "@/components/ui/reveal";

export default function ApplicationCard({ application, index = 0 }) {
  return (
    <Reveal delay={index * 0.06} className="group border border-border bg-surface">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-border">
        <Image
          src={application.image}
          alt={`${application.name} operation on a power press machine`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <h3 className="text-base font-semibold text-primary">{application.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {application.description}
        </p>
      </div>
    </Reveal>
  );
}
