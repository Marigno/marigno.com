import { filter, fromNullable, getOrElse, just, map } from "./maybe.ts"
import type { Maybe } from "./maybe.ts"

type Language = "en" | "es"

interface LocationCopy {
  readonly place: string
  readonly availability: string
  readonly relocation: string
  readonly phone: string
}

const VENEZUELA = "VE"

const LOCATION_BLOCK =
  /(<!-- location:start[^>]*-->)[\s\S]*?(<!-- location:end -->)/

const CARACAS: Readonly<Record<Language, LocationCopy>> = {
  en: {
    place: "Caracas, Venezuela",
    availability: "Open to remote opportunities",
    relocation: "(relocation possible)",
    phone: "+58 422 748 7386",
  },
  es: {
    place: "Caracas, Venezuela",
    availability: "Abierto a oportunidades remotas",
    relocation: "(reubicación posible)",
    phone: "+58 422 748 7386",
  },
}

export const isVenezuela = (countryCode: string | undefined): boolean =>
  getOrElse(
    map(fromNullable(countryCode), (code) => code === VENEZUELA),
    false
  )

export const languageOf = (pathname: string): Language =>
  pathname.startsWith("/cv_spanish") ? "es" : "en"

const renderLocation = (copy: LocationCopy): string =>
  [
    `<p class="strong">${copy.place}</p>`,
    `<p>${copy.availability}</p>`,
    `<p>${copy.relocation}</p>`,
    `<p class="strong">${copy.phone}</p>`,
  ].join("\n        ")

export const showCaracas = (html: string, language: Language): Maybe<string> =>
  map(
    filter(just(html), (page) => LOCATION_BLOCK.test(page)),
    (page) =>
      page.replace(
        LOCATION_BLOCK,
        (_block: string, start: string, end: string) =>
          `${start}\n        ${renderLocation(
            CARACAS[language]
          )}\n        ${end}`
      )
  )
