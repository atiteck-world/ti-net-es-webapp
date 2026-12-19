/**
 * Central business settings. Edit here; the whole site updates.
 */
export const site = {
  name: "Ti-Net Engineering Services",
  shortName: "Ti-Net",
  motto: "The best services you need",
  tagline: "Skilled craftsmen for the 21st century",
  description:
    "Ti-Net Engineering Services connects homes and businesses in Ghana to vetted engineers and artisans: electrical, AC, plumbing, masonry, carpentry, interiors, security systems and more.",
  /** The live address, used in the sitemap, robots.txt and search/social previews. Change it when the domain is connected. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://tinet.at-suite.workers.dev",

  phones: [
    { display: "024 611 6669", tel: "+233246116669" },
    { display: "024 809 2555", tel: "+233248092555" },
  ],
  /** Number used for WhatsApp chat links (international format, digits only). */
  whatsapp: "233246116669",
  email: "tinetengineering@gmail.com",
  country: "Ghana",

  /**
   * Ti-Net's fixed fee, as a percentage of the engineer's workmanship charge.
   * It is taken from workmanship only, never added to materials.
   */
  serviceFeePercent: 7,

  /** Shown in the footer and contact page. Update once confirmed. */
  hours: "Mon – Sat, 7:00am – 6:00pm",

  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function cedis(amount: number) {
  return `GH₵${amount.toLocaleString("en-GH")}`;
}
