/**
 * Central company configuration.
 * Replace placeholder values with the real company details before launch.
 * Every field here is intentionally editable in one place.
 */
export const siteConfig = {
  companyName: "Ravi Randal Enterprise",
  legalName: "Ravi Randal Enterprise",
  shortName: "Ravi Randal",
  tagline: "Precision Power Press Machines",
  url: "https://www.vantechpowerpress.com",
  foundedYear: null, // set once confirmed, used to compute "years of experience"

  description:
    "Vantech Power Press manufactures pneumatic power press machines and industrial press machinery engineered for precision sheet metal production.",

  contact: {
    phone: "+91 93137 71832",
    phoneDisplay: "+91 93137 71832",
    whatsapp: "919313771832",
    email: "dharmikmakwana40001@gmail.com",
    supportEmail: "dharmikmakwana40001@gmail.com",
  },

  address: {
    line1: "Survey No. 000, GIDC Industrial Estate",
    locality: "Aji Industrial Area",
    city: "Rajkot",
    state: "Gujarat",
    postalCode: "360003",
    country: "India",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=Rajkot,Gujarat,India&output=embed",
    mapsLinkUrl: "https://www.google.com/maps?q=Rajkot,Gujarat,India",
  },

  businessHours: [
    { days: "Monday – Saturday", hours: "8:00 AM – 8:00 PM" },
    { days: "Wednesday", hours: "Closed" },
  ],

  social: {
    linkedin: "",
    indiamart: "",
    youtube: "",
  },

  // Trust metrics — placeholders only. Replace with confirmed company figures.
  // Set `value: null` to hide a metric until a real number is available.
  metrics: [
    { label: "Years of Engineering", value: null, suffix: "+" },
    { label: "Machines Delivered", value: null, suffix: "+" },
    { label: "Industrial Applications", value: null, suffix: "+" },
    { label: "Service Coverage", value: "Pan-India", suffix: "" },
  ],
};
