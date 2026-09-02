export const resources = [
  {
    slug: "what-is-pneumatic-power-press-machine",
    title: "What Is a Pneumatic Power Press Machine?",
    excerpt:
      "A plain overview of how pneumatic power press machines work, their main components and where they're used in sheet metal production.",
    image: "/images/resources/what-is-pneumatic-power-press.png",
    author: "Vantech Engineering Team",
    publishedDate: "2026-01-15",
    updatedDate: "2026-01-15",
    relatedProducts: ["power-press-machine"],
    content: [
      {
        heading: "A machine built for repeatable strokes",
        body: "A pneumatic power press machine uses compressed air, rather than a purely mechanical linkage, to engage the ram through its working stroke. Air pressure drives a clutch-brake assembly that couples the flywheel to the crankshaft for each cycle, then disengages cleanly at the top of the stroke. The result is a fast, controlled motion suited to high-repetition sheet metal operations.",
      },
      {
        heading: "Core components",
        body: "The main components are the frame, flywheel, pneumatic clutch-brake assembly, crankshaft, ram, and the die set mounted on the bolster and ram face. Frame rigidity and guideway precision determine how consistently the machine holds tolerance across a production run.",
      },
      {
        heading: "Where it fits in production",
        body: "Pneumatic power presses are used for punching, blanking, forming and light stamping across sheet metal component manufacturing — from automotive and electrical components to general fabrication work.",
      },
    ],
    faqs: [
      {
        question: "Is a pneumatic power press suitable for thick material?",
        answer:
          "Suitability depends on machine capacity, tooling and material shear strength rather than the drive type alone. Our team can review your material specification and recommend a suitable machine capacity.",
      },
    ],
  },
  {
    slug: "how-to-choose-power-press-machine",
    title: "How to Choose the Right Power Press Machine",
    excerpt:
      "Key factors that determine the right power press capacity, frame type and configuration for your production requirement.",
    image: "/images/resources/how-to-choose-power-press.png",
    author: "Vantech Engineering Team",
    publishedDate: "2026-01-22",
    updatedDate: "2026-01-22",
    relatedProducts: ["power-press-machine"],
    content: [
      {
        heading: "Start with the component, not the machine",
        body: "Capacity selection begins with the component drawing: material, thickness, the area being cut or formed, and the tooling design. These determine the tonnage and stroke length required, rather than choosing a machine size first.",
      },
      {
        heading: "Frame type and accessibility",
        body: "A C-frame offers open, three-side die access suited to manual or semi-automatic feeding. Straight-side and other frame configurations suit higher tonnage or automated production lines. The right choice depends on how the component is fed and handled.",
      },
      {
        heading: "Production rate and strokes per minute",
        body: "Required output volume determines the strokes-per-minute range needed, which in turn affects frame and drive design. Higher SPM configurations require additional attention to balance and guideway precision to hold tolerance.",
      },
    ],
    faqs: [
      {
        question: "Do I need to provide a component drawing to get a recommendation?",
        answer:
          "A component drawing helps our team give an accurate capacity and configuration recommendation. If one isn't available yet, we can still discuss your requirement and guide you on what's needed.",
      },
    ],
  },
  {
    slug: "pneumatic-vs-mechanical-power-press",
    title: "Pneumatic vs Mechanical Power Press: What's the Difference?",
    excerpt:
      "How pneumatic and mechanical power press drive systems differ, and how that affects cycle time, control and application fit.",
    image: "/images/resources/pneumatic-vs-mechanical.png",
    author: "Vantech Engineering Team",
    publishedDate: "2026-02-03",
    updatedDate: "2026-02-03",
    relatedProducts: ["power-press-machine"],
    content: [
      {
        heading: "The drive mechanism",
        body: "A pneumatic power press engages the ram through a compressed-air-driven clutch-brake system. A mechanical power press typically uses a continuously running flywheel coupled through a mechanical clutch. Both ultimately drive a crank-and-ram mechanism, but engagement and control differ.",
      },
      {
        heading: "Control and cycle behaviour",
        body: "Pneumatic systems generally offer quick engagement and disengagement, which can support flexible single-stroke or continuous operation with lower vibration transfer to the frame.",
      },
      {
        heading: "Choosing between them",
        body: "The right drive type depends on the application: cycle rate, control requirement, tooling and existing shop-floor infrastructure such as compressed air availability all factor into the decision.",
      },
    ],
    faqs: [],
  },
];

export function getResourceBySlug(slug) {
  return resources.find((r) => r.slug === slug);
}
