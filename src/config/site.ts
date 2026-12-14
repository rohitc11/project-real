// The brand name lives here and nowhere else — a rename is a one-line change.
const NAME = "Keyturn Media";

function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3100"; // same port as the dev/start scripts in package.json
}

export const SITE = {
  name: NAME,
  tagline: "Built to be seen.",
  description: "Real estate and brand marketing.",
  url: siteUrl(),

  email: "keyturnmediaco@gmail.com",
  phone: "+91 90547 87477",
  whatsapp: "919054787477", // digits only, with country code
  social: {
    instagram: "https://www.instagram.com/keyturn.media/",
  },
} as const;

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const whatsappUrl = `https://wa.me/${SITE.whatsapp}`;
export const emailUrl = `mailto:${SITE.email}`;
export const phoneUrl = `tel:${SITE.phone.replace(/[^\d+]/g, "")}`;
