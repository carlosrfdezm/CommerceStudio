// config/site.ts

export const siteConfig = {
  name: "Commerce Studio",
  slogan: "Tu tienda online, lista para vender.",
  description:
    "Plantilla SaaS profesional para crear tiendas online modernas y escalables.",

  url: "http://localhost:3000",

  logo: "/images/logo.svg",
  favicon: "/favicon.ico",

  contact: {
    email: "contacto@commercestudio.com",
    phone: "+56 9 1234 5678",
    whatsapp: "56912345678",
  },

  address: {
    country: "Chile",
    city: "Santiago",
  },

  social: {
    facebook: "",
    instagram: "",
    x: "",
    tiktok: "",
    youtube: "",
  },

  currency: {
    code: "CLP",
    symbol: "$",
    locale: "es-CL",
  },

  seo: {
    title: "Commerce Studio",
    description:
      "La plataforma SaaS para construir tiendas online profesionales.",
    keywords: [
      "ecommerce",
      "nextjs",
      "saas",
      "tienda online",
      "comercio electrónico",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;