import { fromNullable, getOrElse, map } from "../../netlify/lib/maybe.ts"
import { LABELS, MONTHS } from "./labels.ts"
import type { CvDate, Language, Link, Period, Text } from "./types.ts"

const ENTITIES: Readonly<Record<string, string>> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
}

export const escapeHtml = (text: string): string =>
  text.replace(/[&<>"]/g, (character) => ENTITIES[character])

const localize = (text: Text, language: Language): string =>
  typeof text === "string" ? text : text[language]

/** Picks the language and makes the text safe to place in HTML. */
export const say = (text: Text, language: Language): string =>
  escapeHtml(localize(text, language))

/** Renders a value that may be missing, as nothing when it is. */
export const optional = <T>(
  value: T | undefined,
  render: (value: T) => string
): string => getOrElse(map(fromNullable(value), render), "")

export const formatDate = (date: CvDate, language: Language): string =>
  `${optional(date.month, (month) => `${MONTHS[language][month - 1]} `)}${
    date.year
  }`

export const formatPeriod = (period: Period, language: Language): string =>
  `${formatDate(period.from, language)}${optional(
    period.to,
    (to) =>
      ` – ${
        to === "present"
          ? say(LABELS.present, language)
          : formatDate(to, language)
      }`
  )}`

export const renderLink = ({ url, text }: Link): string =>
  `<a href="${escapeHtml(url)}">${escapeHtml(text)}</a>`
