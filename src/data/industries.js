export const industries = [
  {
    slug: "automotive-components",
    name: "Automotive Components",
    image: "/images/industries/automotive-components.png",
    description:
      "Press machinery for producing sheet metal automotive components at the volume and consistency the sector requires.",
  },
  {
    slug: "electrical-equipment",
    name: "Electrical Equipment",
    image: "/images/industries/electrical-equipment.png",
    description:
      "Precision stamping and punching for electrical and electronic component manufacturing.",
  },
  {
    slug: "sheet-metal-fabrication",
    name: "Sheet Metal Fabrication",
    image: "/images/industries/sheet-metal-fabrication.png",
    description:
      "Core press capability for fabrication shops running punching, blanking and forming operations.",
  },
  {
    slug: "appliances",
    name: "Appliances",
    image: "/images/industries/appliances.png",
    description:
      "Sheet metal component production for household and industrial appliance manufacturing.",
  },
  {
    slug: "hardware-manufacturing",
    name: "Hardware Manufacturing",
    image: "/images/industries/hardware-manufacturing.png",
    description:
      "Press machinery suited to hardware and fastener component production runs.",
  },
  {
    slug: "industrial-components",
    name: "Industrial Components",
    image: "/images/industries/industrial-components.png",
    description:
      "General industrial component manufacturing across a range of tonnage and tooling requirements.",
  },
  {
    slug: "engineering-workshops",
    name: "Engineering Workshops",
    image: "/images/industries/engineering-workshops.png",
    description:
      "Compact, reliable press capability for engineering workshops handling varied job work.",
  },
  {
    slug: "general-manufacturing",
    name: "General Manufacturing",
    image: "/images/industries/general-manufacturing.png",
    description:
      "Dependable press machinery for general manufacturing operations across sheet metal processing.",
  },
];

export function getIndustryBySlug(slug) {
  return industries.find((i) => i.slug === slug);
}
