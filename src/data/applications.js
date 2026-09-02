export const applications = [
  {
    slug: "punching",
    name: "Punching",
    image: "/images/applications/punching.png",
    description:
      "Producing holes, slots and cut-outs in sheet metal with repeatable accuracy across production runs.",
  },
  {
    slug: "blanking",
    name: "Blanking",
    image: "/images/applications/blanking.png",
    description:
      "Separating a flat blank from sheet stock as the first step in downstream forming or stamping operations.",
  },
  {
    slug: "bending",
    name: "Bending",
    image: "/images/applications/bending.png",
    description:
      "Forming angles and profiles in sheet metal components with controlled, repeatable stroke geometry.",
  },
  {
    slug: "forming",
    name: "Forming",
    image: "/images/applications/forming.png",
    description:
      "Shaping flat stock into three-dimensional components using application-specific tooling.",
  },
  {
    slug: "stamping",
    name: "Stamping",
    image: "/images/applications/stamping.png",
    description:
      "High-cycle production of precision components where dimensional consistency across parts is critical.",
  },
  {
    slug: "sheet-metal-processing",
    name: "Sheet Metal Processing",
    image: "/images/applications/sheet-metal-processing.png",
    description:
      "General sheet metal processing operations across punching, blanking and forming production lines.",
  },
  {
    slug: "component-manufacturing",
    name: "Component Manufacturing",
    image: "/images/applications/component-manufacturing.png",
    description:
      "Producing discrete metal components for assembly into larger sub-systems and finished products.",
  },
];

export function getApplicationBySlug(slug) {
  return applications.find((a) => a.slug === slug);
}
