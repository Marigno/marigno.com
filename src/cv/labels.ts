import type { Language, Text } from "./types.ts"

export const PATHS: Readonly<Record<Language, string>> = {
  en: "/cv",
  es: "/cv_spanish",
}

export const MONTHS: Readonly<Record<Language, readonly string[]>> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  es: [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ],
}

type Label =
  | "present"
  | "inDevelopment"
  | "profile"
  | "experience"
  | "projects"
  | "education"
  | "skills"
  | "languages"
  | "links"

export const LABELS: Readonly<Record<Label, Text>> = {
  present: { en: "Present", es: "Actualidad" },
  inDevelopment: { en: "(in development)", es: "(en desarrollo)" },
  profile: { en: "Profile", es: "Perfil" },
  experience: { en: "Experience", es: "Experiencia" },
  projects: { en: "Projects", es: "Proyectos" },
  education: { en: "Education", es: "Educación" },
  skills: { en: "Skills", es: "Habilidades" },
  languages: { en: "Languages", es: "Idiomas" },
  links: { en: "Links", es: "Enlaces" },
}
