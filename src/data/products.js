/**
 * Product catalog.
 * Each entry drives a listing card and a full SEO product page at
 * /products/[slug]. Only populated specification fields are rendered —
 * leave a field out (or empty) rather than guessing a value.
 */
export const products = [
  {
    slug: "power-press-machine",
    name: "Power Press Machine",
    shortDescription:
      "General-purpose power press built for punching, blanking and forming in continuous production runs.",
    description:
      "Our power press machine is engineered for consistent, high-cycle sheet metal operations. The pneumatic drive delivers fast, controlled strokes with lower vibration than comparable mechanical presses, making it suited to punching, blanking, forming and light stamping work across component manufacturing lines.",
    image: "/images/products/press-4.jpeg",
    gallery: [
      "/images/products/press-1.jpeg",
      "/images/products/press-5.jpeg",
      "/images/products/press-4.jpeg",
      "/images/products/press-6.jpeg"
    ],
    capacity: "3 – 50 Tonnes",
    specifications: [
      { label: "Capacity", value: "3 – 50 Tonnes" },
      { label: "Stroke", value: "4 Stroke" },
      { label: "Strokes Per Minute", value: "60" },
      { label: "Table Size", value: "Configurable to application" },
      { label: "Air Pressure", value: "6 – 8 Bar" },
    ],
    features: [
      "Clutch-brake drive for controlled, repeatable strokes",
      "Rigid frame construction for reduced deflection under load",
      "Adjustable stroke length for application flexibility",
      "Safety interlocks on guarding and operating controls",
    ],
    applications: ["punching", "blanking", "forming"],
    industries: ["automotive-components", "sheet-metal-fabrication", "hardware-manufacturing"],
    seoTitle: "Pneumatic Power Press Machine Manufacturer | Vantech Power Press",
    seoDescription:
      "Pneumatic power press machine manufacturer engineered for punching, blanking and forming. Configurable capacity and stroke for continuous production.",
    keywords: ["pneumatic power press machine", "pneumatic power press machine manufacturer"],
  },
  {
    slug: "shearing-machine",
    name: "Shearing Machine",
    shortDescription:
      "High-precision metal shearing machine engineered for straight, clean cutting of sheet metal and metal plates.",
    description:
      "Our shearing machine is engineered for clean, precise, and burr-free cutting of sheet metal and heavy plate materials. Built with heavy-duty steel frame construction, hardened alloy blades, and hydraulic hold-down cylinders, it delivers reliable straight-line shearing across demanding metal fabrication applications.",
    image: "/images/products/shearing-machine-1.png",
    gallery: [
      "/images/products/shearing-machine-1.png",
      "/images/products/shearing-machine-2.png",
      "/images/products/shearing-machine-3.png"
    ],
    capacity: "2 mm – 16 mm Thickness",
    specifications: [
      { label: "Cutting Capacity", value: "2 mm – 16 mm Thickness" },
      { label: "Cutting Length", value: "1250 mm – 4000 mm" },
      { label: "Stroke Rate", value: "12 – 30 Strokes/Min" },
      { label: "Rake Angle", value: "1° – 3° Adjustable" },
      { label: "Back Gauge Range", value: "750 mm Motorized" },
    ],
    features: [
      "Hardened high-carbon alloy blades with multiple cutting edges",
      "Hydraulic hold-down cylinders prevent sheet slippage during shear",
      "Motorized back gauge with digital readout for precision setting",
      "Heavy-duty rigid side frames for minimum deflection and high accuracy",
    ],
    applications: ["sheet-metal-processing", "blanking"],
    industries: ["sheet-metal-fabrication", "industrial-components", "engineering-workshops"],
    seoTitle: "Shearing Machine Manufacturer | High Precision Metal Shearing",
    seoDescription:
      "Heavy-duty industrial shearing machine manufacturer. Engineered for precise, burr-free sheet metal and plate cutting with configurable cutting length and thickness.",
    keywords: ["shearing machine", "hydraulic shearing machine", "metal shearing machine manufacturer"],
  },
  {
    slug: "hydraulic-press-machine",
    name: "Hydraulic Press Machine",
    shortDescription:
      "Heavy-duty hydraulic press machine providing high force and precise pressure control for deep drawing, moulding, and forming.",
    description:
      "Our hydraulic press machine provides powerful, controlled pressing force suited to heavy forming, deep drawing, moulding, and punching operations. Featuring precision hydraulic valves, adjustable pressure control, and smooth stroke progression, it ensures high consistency and safety across heavy manufacturing processes.",
    image: "/images/products/hydraulic-press-machine-1.png",
    gallery: [
      "/images/products/hydraulic-press-machine-1.png",
      "/images/products/hydraulic-press-machine-2.png",
      "/images/products/hydraulic-press-machine-3.png",
      "/images/products/hydraulic-press-machine-4.png"
    ],
    capacity: "10 – 500 Tonnes",
    specifications: [
      { label: "Capacity Range", value: "10 – 500 Tonnes" },
      { label: "Max Daylight", value: "400 mm – 1000 mm" },
      { label: "Stroke Length", value: "200 mm – 600 mm" },
      { label: "Working Pressure", value: "150 – 250 Bar" },
      { label: "Control System", value: "PLC with Touch Interface / Manual" },
    ],
    features: [
      "Variable hydraulic pressure control for precise tonnage application",
      "Heavy-duty stress-relieved steel frame for long operational life",
      "PLC automation compatibility with digital stroke control",
      "Dual hand operation button and safety light curtains",
    ],
    applications: ["forming", "stamping", "bending"],
    industries: ["automotive-components", "general-manufacturing", "industrial-components"],
    seoTitle: "Hydraulic Press Machine Manufacturer | Industrial Hydraulic Presses",
    seoDescription:
      "Heavy-duty hydraulic press machine manufacturer offering 10 to 500 tonne capacities. Built for deep drawing, moulding, stamping, and heavy metal forming.",
    keywords: ["hydraulic press machine", "hydraulic press manufacturer", "industrial hydraulic press"],
  },
  {
    slug: "h-type-press-machine",
    name: "H Type Press Machine",
    shortDescription:
      "Robust H-frame structure press designed for maximum rigidity, zero frame deflection, and high-precision stamping and punching.",
    description:
      "The H Type Press Machine is constructed with a dual-pillar H-frame geometry that provides superior stability and eliminates frame deflection under maximum load. Designed for high-precision stamping, blanking, and multi-stage progressive tooling operations, it delivers exceptional die life and tight component tolerances.",
    image: "/images/products/h-type-press-machine-1.png",
    gallery: [
      "/images/products/h-type-press-machine-1.png",
      "/images/products/h-type-press-machine-2.png",
      "/images/products/h-type-press-machine-3.png"
    ],
    capacity: "20 – 300 Tonnes",
    specifications: [
      { label: "Capacity Range", value: "20 – 300 Tonnes" },
      { label: "Frame Type", value: "Double Column H-Frame" },
      { label: "Stroke", value: "50 mm – 250 mm" },
      { label: "Bed Area", value: "Customized to progressive die dimensions" },
      { label: "Drive Type", value: "Pneumatic Clutch / Mechanical" },
    ],
    features: [
      "Symmetrical H-frame structure eliminates side deflection and tool wear",
      "Eight-point elongated slide guides for extreme angular accuracy",
      "High-energy flywheel for consistent energy delivery during deep strokes",
      "Automatic centralized lubrication system for extended bearing life",
    ],
    applications: ["punching", "stamping", "forming"],
    industries: ["electrical-equipment", "automotive-components", "hardware-manufacturing"],
    seoTitle: "H Type Press Machine Manufacturer | H-Frame Power Press",
    seoDescription:
      "H Type Press Machine manufacturer featuring double column H-frame for high precision punching and progressive die stamping. 20 to 300 tonne range.",
    keywords: ["h type press machine", "h frame power press", "h frame press manufacturer"],
  },


];

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product, count = 3) {
  return products
    .filter((p) => p.slug !== product.slug)
    .filter((p) => p.applications.some((a) => product.applications.includes(a)))
    .slice(0, count)
    .concat(products.filter((p) => p.slug !== product.slug))
    .filter((p, i, arr) => arr.findIndex((x) => x.slug === p.slug) === i)
    .slice(0, count);
}
