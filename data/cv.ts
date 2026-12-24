// The content of both CV pages, /cv (English) and /cv_spanish (Spanish).
// Edit it here only: the build writes the pages from this file.
import type { Cv, Link } from "../src/cv/types.ts"

const LINKEDIN: Link = {
  url: "https://www.linkedin.com/in/diego-marigno",
  text: "linkedin.com/in/diego-marigno",
}
const WEBSITE: Link = { url: "https://www.marigno.com", text: "marigno.com" }
const GITHUB: Link = {
  url: "https://github.com/marigno",
  text: "github.com/marigno",
}
const VISSU: Link = { url: "https://vissu.app/", text: "vissu.app" }

const REMOTE = { en: "Remote", es: "Remoto" }

export const cv: Cv = {
  name: "Diego Mariño",
  edition: 2026,
  jobTitle: "Product Engineer",
  focus: {
    en: "Full-Stack Development & Applied AI",
    es: "Desarrollo Full Stack e IA Aplicada",
  },
  seo: {
    intro: { en: "CV of", es: "CV de" },
    technologies: "React, Next.js, TypeScript, Node.js, PHP",
    experience: {
      en: "8+ years building web applications",
      es: "Más de 8 años construyendo aplicaciones web",
    },
    siteUrl: "https://marigno.com",
    image: "https://marigno.com/myself.jpg",
  },
  headerLinks: [LINKEDIN, WEBSITE, GITHUB],
  profile: {
    en: "Product-focused full-stack developer with 8+ years of experience building, maintaining, and supporting web applications for international clients and software companies. Over six years at Soflyy contributing to commercial WordPress products through software development, advanced technical troubleshooting, internal tools, automation, documentation, and product feedback. Experienced with TypeScript, JavaScript, React, Next.js, Node.js, PHP, SQL, WordPress, Supabase, and production deployment. Builds AI-assisted workflows, agents, and integrations that improve products and operational processes, combining hands-on engineering with strong product judgment, customer understanding, technical communication, and end-to-end ownership.",
    es: "Desarrollador full stack orientado a producto, con más de 8 años construyendo, manteniendo y dando soporte a aplicaciones web para clientes internacionales y empresas de software. Más de seis años en Soflyy contribuyendo a productos comerciales de WordPress mediante desarrollo, soporte técnico avanzado, herramientas internas, automatización, documentación y feedback de producto. Experiencia con TypeScript, JavaScript, React, Next.js, Node.js, PHP, SQL, WordPress y Supabase. Construyo flujos con IA, agentes e integraciones que mejoran productos y procesos, y combino ingeniería práctica con criterio de producto, comunicación técnica y responsabilidad de extremo a extremo.",
  },
  experience: [
    {
      name: "Soflyy",
      products: "WP All Import / WP All Export",
      workplace: REMOTE,
      role: {
        en: "Technical Support Specialist & Developer",
        es: "Especialista en Soporte Técnico y Desarrollador",
      },
      link: {
        url: "https://www.wpallimport.com/",
        text: "www.wpallimport.com",
      },
      period: { from: { year: 2020, month: 4 }, to: { year: 2026, month: 12 } },
      description: {
        en: "Development and advanced technical support for the WP All Import and WP All Export plugins: bug fixes, add-ons, internal improvements, and AI-assisted workflows that streamline support and operations, using PHP, JavaScript, React, and Next.js. Translated recurring customer problems into product feedback and contributed documentation, QA, and product launches across other Soflyy products (Breakdance, Oxygen, AnalyticsWP, WPCodeBox).",
        es: "Desarrollo y soporte técnico avanzado de los plugins WP All Import y WP All Export: corrección de errores, add-ons, mejoras internas y flujos con IA que optimizan el soporte y las operaciones, con PHP, JavaScript, React y Next.js. Convertí problemas recurrentes de clientes en feedback de producto y contribuí con documentación, QA y lanzamientos en otros productos de Soflyy (Breakdance, Oxygen, AnalyticsWP, WPCodeBox).",
      },
    },
    {
      name: "WPCodeBox",
      workplace: REMOTE,
      role: {
        en: "Web Development & Special Projects",
        es: "Desarrollo Web y Proyectos Especiales",
      },
      link: { url: "https://wpcodebox.com/", text: "wpcodebox.com" },
      period: {
        from: { year: 2024, month: 12 },
        to: { year: 2026, month: 12 },
      },
      description: {
        en: "Internal Soflyy product assignment: developed and maintained the product's websites and web resources, with projects spanning integrations, technical SEO, content systems, and product operations, supporting engineering, product, and growth initiatives.",
        es: "Asignación interna de Soflyy: desarrollo y mantenimiento de los sitios web del producto, con proyectos de integraciones, SEO técnico, sistemas de contenido y operaciones de producto, apoyando iniciativas de ingeniería, producto y growth.",
      },
    },
    {
      name: "Freelance",
      workplace: REMOTE,
      role: {
        en: "Full-Stack Web Developer",
        es: "Desarrollador Web Full Stack",
      },
      period: { from: { year: 2016, month: 1 }, to: { year: 2020, month: 4 } },
      description: {
        en: "Delivered 10+ web projects for international clients using PHP, JavaScript, HTML, CSS, WordPress, and Shopify: corporate websites, online stores, and integrations, managed from requirements and implementation through hosting, deployment, maintenance, and customer support.",
        es: "Más de 10 proyectos web para clientes internacionales con PHP, JavaScript, HTML, CSS, WordPress y Shopify: sitios corporativos, tiendas online e integraciones, gestionados desde los requerimientos y la implementación hasta el hosting, el despliegue, el mantenimiento y el soporte al cliente.",
      },
    },
    {
      name: "Cloudworkers",
      workplace: REMOTE,
      role: {
        en: "Support & Moderation Specialist",
        es: "Especialista en Soporte / Moderación",
      },
      period: { from: { year: 2018, month: 7 }, to: { year: 2020, month: 5 } },
      description: {
        en: "Operational and technical support for teams using an online moderation platform, with incident resolution and case follow-up.",
        es: "Soporte operativo y técnico a equipos dentro de una plataforma de moderación, con resolución de incidencias y seguimiento de casos.",
      },
    },
    {
      name: "Sutherland Global Services",
      workplace: "Bogotá, Colombia",
      role: {
        en: "AT&T Technical Support Agent",
        es: "Agente de Soporte Técnico (AT&T)",
      },
      period: { from: { year: 2017, month: 3 }, to: { year: 2018, month: 7 } },
      description: {
        en: "Technical support for AT&T customers: diagnosing account and service issues and resolving incidents under pressure, sharpening communication and troubleshooting skills.",
        es: "Soporte técnico a clientes de AT&T: diagnóstico, cambios de cuenta y resolución de incidencias bajo presión, afinando comunicación y resolución de problemas.",
      },
    },
  ],
  projects: [
    {
      name: "Vissu Finances",
      role: {
        en: "Founder & full-stack developer",
        es: "Fundador y desarrollador full stack",
      },
      link: VISSU,
      period: { from: { year: 2023 }, to: "present" },
      description: {
        en: "Multi-currency personal-finance app for freelancers, digital nomads, entrepreneurs, and investors, built end to end: accounts, transactions, budgets, net worth, and investment tracking. React, Next.js, and TypeScript with Supabase/PostgreSQL, Stripe, Chakra UI, SWR, Zod, Chart.js, and PostHog; deployed on Vercel with Vitest and ESLint.",
        es: "App multidivisa de finanzas personales para freelancers, nómadas digitales, emprendedores e inversionistas, construida de extremo a extremo: cuentas, transacciones, presupuestos, patrimonio neto e inversiones. React, Next.js y TypeScript con Supabase/PostgreSQL, Stripe, Chakra UI, SWR, Zod, Chart.js y PostHog; desplegada en Vercel con Vitest y ESLint.",
      },
    },
    {
      name: "Valquiria",
      role: {
        en: "Telegram Bot ↔ Binance API",
        es: "Bot de Telegram ↔ API de Binance",
      },
      period: { from: { year: 2026 } },
      description: {
        en: "Secure TypeScript bot for managing controlled USDT withdrawals through Telegram and the Binance API. Node.js, grammY, SQLite, Zod, and Vitest, with administrator authorization, validated address aliases, transaction policies, and a 48-test automated suite; deployed as a Linux service.",
        es: "Bot seguro en TypeScript para gestionar retiros controlados de USDT a través de Telegram y la API de Binance. Node.js, grammY, SQLite, Zod y Vitest, con autorización de administradores, alias de direcciones validados, políticas de transacción y una suite de 48 pruebas automatizadas; desplegado como servicio Linux.",
      },
    },
    {
      name: "Moneta",
      role: {
        en: "Telegram bot & web app for currency-exchange settlement",
        es: "Bot de Telegram y app web para liquidar cambios de divisas",
      },
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Tracks fiat-to-USDT exchange rounds across operators, with running rates and balances. Claude reads payment screenshots, and transfers are confirmed on the TRON blockchain. TypeScript, Node.js, grammY, Hono, htmx, SQLite, and Vitest; self-hosted with Docker.",
        es: "Lleva la cuenta de rondas de cambio de moneda fiat a USDT entre operadores, con tasas y saldos al día. Claude lee las capturas de los pagos y las transferencias se confirman en la blockchain de TRON. TypeScript, Node.js, grammY, Hono, htmx, SQLite y Vitest; autoalojado con Docker.",
      },
    },
    {
      name: "Chisel",
      role: {
        en: "Food & training tracker for iPhone and web",
        es: "Registro de comidas y entrenamientos para iPhone y web",
      },
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Personal tracker that logs meals by photo or text, plans and records gym sessions, reads Apple Health data, and proposes weekly target adjustments. SwiftUI and Next.js apps sharing one Supabase backend and a common design system; Claude analyzes food photos.",
        es: "App personal que registra comidas por foto o texto, planifica y guarda sesiones de gimnasio, lee datos de Apple Health y propone ajustes semanales de objetivos. Apps en SwiftUI y Next.js con un mismo backend en Supabase y un sistema de diseño común; Claude analiza las fotos de comida.",
      },
    },
    {
      name: "Kuadre",
      role: {
        en: "Ledger for currency-exchange desks",
        es: "Libro de cuentas para mesas de cambio",
      },
      inDevelopment: true,
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Records trades between any currencies, values them in USDT, and keeps a statement for each client. Entries come from a form, a natural-language chat, or a Telegram bot. Next.js, React, TypeScript, PostgreSQL, Drizzle ORM, and Tailwind CSS.",
        es: "Registra cambios entre cualquier par de monedas, los valora en USDT y lleva el estado de cuenta de cada cliente. Los datos entran por un formulario, un chat en lenguaje natural o un bot de Telegram. Next.js, React, TypeScript, PostgreSQL, Drizzle ORM y Tailwind CSS.",
      },
    },
    {
      name: "Brecha",
      role: {
        en: "iOS app for the Venezuelan bolívar exchange-rate gap",
        es: "App iOS de la brecha cambiaria del bolívar (VES)",
      },
      inDevelopment: true,
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Swift / SwiftUI app tracking Binance P2P USDT/VES pricing, official Central Bank of Venezuela (BCV) rates, and the gap between both, with historical charts, a rule-based signal, and push notifications. Convex backend (TypeScript) with AI-assisted sentiment analysis.",
        es: "App en Swift / SwiftUI que sigue el dólar P2P de Binance (USDT/VES), las tasas oficiales del BCV y la brecha entre ambas, con gráficos históricos, una señal basada en reglas y alertas push. Backend en Convex (TypeScript) con análisis de sentimiento mediante IA.",
      },
    },
    {
      name: "Augurio",
      role: {
        en: "Oracle app for trading",
        es: "App oráculo para trading",
      },
      inDevelopment: true,
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Oracle-style app that turns market data and signals into readable guidance for trading decisions.",
        es: "App tipo oráculo que convierte datos y señales del mercado en orientación legible para las decisiones de trading.",
      },
    },
    {
      name: "Arinna",
      role: {
        en: "Personalized training mobile app",
        es: "App móvil de entrenamientos personalizados",
      },
      inDevelopment: true,
      period: { from: { year: 2026 }, to: "present" },
      description: {
        en: "Native iOS app for personalized workout planning, built with Swift and SwiftUI.",
        es: "App iOS nativa para planificar entrenamientos personalizados, construida en Swift y SwiftUI.",
      },
    },
  ],
  otherWork: {
    label: { en: "Other work:", es: "Otros:" },
    text: {
      en: "personal website and technical blog built with Gatsby + React (marigno.com), Digitalize (Python + Swift), and multiple stores, corporate sites, integrations, and automation projects on WordPress / Shopify.",
      es: "web personal y blog técnico en Gatsby + React (marigno.com), Digitalize (Python + Swift) y múltiples tiendas, sitios corporativos, integraciones y automatizaciones en WordPress / Shopify.",
    },
  },
  education: [
    {
      name: "Universidad Nacional Experimental del Táchira (UNET)",
      role: {
        en: "Computer Engineering coursework",
        es: "Ingeniería en Informática",
      },
      city: "San Cristóbal, Venezuela",
      period: { from: { year: 2010 }, to: { year: 2013 } },
      description: {
        en: "Programming (C, C++, Java), data structures, networking, computer infrastructure, and technical support. Completed four semesters.",
        es: "Programación (C, C++, Java), estructuras de datos, redes, infraestructura y soporte técnico. Cursada hasta el 4.º semestre.",
      },
    },
    {
      name: {
        en: "Continuing Professional Development",
        es: "Formación Profesional Continua",
      },
      period: { from: { year: 2016 }, to: "present" },
      description: {
        en: "Independent, project-based learning in full-stack development, software architecture, TypeScript, React, Next.js, PHP, SQL, applied AI, testing, deployment, and technical product development.",
        es: "Aprendizaje independiente basado en proyectos: desarrollo full stack, arquitectura de software, TypeScript, React, Next.js, PHP, SQL, IA aplicada, testing, despliegues y desarrollo técnico de producto.",
      },
    },
  ],
  contact: {
    // Visitors in Venezuela see netlify/lib/cv-location.ts instead of the
    // location, availability, relocation and phone below.
    location: "Bogotá, Colombia",
    availability: {
      en: "Open to remote opportunities",
      es: "Abierto a oportunidades remotas",
    },
    relocation: { en: "(relocation possible)", es: "(reubicación posible)" },
    phone: "+57 316 748 7386",
    phoneNote: "(WhatsApp)",
    email: "diego@marigno.com",
    profile: LINKEDIN,
  },
  skills: [
    {
      label: { en: "Primary languages:", es: "Lenguajes:" },
      text: "TypeScript, JavaScript, PHP, SQL",
    },
    {
      label: "Frontend:",
      text: "React, Next.js, HTML, CSS, Chakra UI, SwiftUI",
    },
    {
      label: { en: "Backend & data:", es: "Backend y datos:" },
      text: {
        en: "Node.js, REST APIs, PostgreSQL, Supabase, Convex, SQLite",
        es: "Node.js, APIs REST, PostgreSQL, Supabase, Convex, SQLite",
      },
    },
    {
      label: { en: "Applied AI:", es: "IA aplicada:" },
      text: {
        en: "LLM workflows, agents, tool integrations, MCP, prompt design, automation",
        es: "flujos con LLMs, agentes, integraciones, MCP, prompting y automatización",
      },
    },
    {
      label: { en: "Platforms:", es: "Plataformas:" },
      text: "WordPress, WooCommerce, Shopify, Stripe, Vercel, Cloudflare",
    },
    {
      label: { en: "Engineering practices:", es: "Prácticas:" },
      text: {
        en: "Git, Vitest, Zod, ESLint, debugging, QA, API integration, deployment",
        es: "Git, Vitest, Zod, ESLint, debugging, QA, integración de APIs y despliegues",
      },
    },
    {
      label: { en: "Infrastructure:", es: "Infraestructura:" },
      text: {
        en: "Linux, Docker, Nginx, VPS administration",
        es: "Linux, Docker, Nginx, administración de VPS",
      },
    },
    {
      label: { en: "Product:", es: "Producto:" },
      text: {
        en: "technical support, documentation, developer education, SEO, analytics and customer discovery",
        es: "soporte técnico, documentación, educación de desarrolladores, SEO, analítica y descubrimiento de clientes",
      },
    },
  ],
  languages: [
    {
      name: { en: "Spanish", es: "Español" },
      level: { en: "Native", es: "Nativo" },
    },
    { name: { en: "English", es: "Inglés" }, level: "C2" },
    { name: { en: "French", es: "Francés" }, level: "B2" },
    { name: { en: "Italian", es: "Italiano" }, level: "B1" },
    { name: { en: "Portuguese", es: "Portugués" }, level: "A1" },
    {
      name: { en: "Mandarin Chinese", es: "Chino mandarín" },
      level: { en: "Beginner", es: "Principiante" },
    },
  ],
  links: [
    { label: "Blog:", ...WEBSITE },
    { label: { en: "Project:", es: "Proyecto:" }, ...VISSU },
    { label: "GitHub:", ...GITHUB },
    { label: "LinkedIn:", url: LINKEDIN.url, text: "in/diego-marigno" },
  ],
}
