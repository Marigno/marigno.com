export type Language = "en" | "es"

/** Plain text. Use a single string when both languages read the same. */
export type Text = string | Readonly<Record<Language, string>>

export type Month = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12

export interface CvDate {
  readonly year: number
  readonly month?: Month
}

export interface Period {
  readonly from: CvDate
  /** Leave out for something that happened within `from`. */
  readonly to?: CvDate | "present"
}

export interface Link {
  readonly url: string
  readonly text: string
}

export interface LabeledLink extends Link {
  readonly label: Text
}

export interface LabeledText {
  readonly label: Text
  readonly text: Text
}

export interface Entry {
  readonly name: Text
  /** Shown in brackets after the name. */
  readonly products?: string
  /** Shown after the name, such as "Remote". */
  readonly workplace?: Text
  readonly role?: Text
  readonly inDevelopment?: boolean
  readonly link?: Link
  /** Shown before the dates. */
  readonly city?: Text
  readonly period: Period
  readonly description: Text
}

export interface Contact {
  readonly location: Text
  readonly availability: Text
  readonly relocation: Text
  readonly phone: string
  readonly phoneNote: string
  readonly email: string
  readonly profile: Link
}

export interface SpokenLanguage {
  readonly name: Text
  readonly level: Text
}

export interface Seo {
  readonly intro: Text
  readonly technologies: string
  readonly experience: Text
  readonly siteUrl: string
  readonly image: string
}

export interface Cv {
  readonly name: string
  /** The year in the page title. */
  readonly edition: number
  readonly jobTitle: Text
  readonly focus: Text
  readonly seo: Seo
  readonly headerLinks: readonly Link[]
  readonly profile: Text
  readonly experience: readonly Entry[]
  readonly projects: readonly Entry[]
  readonly otherWork: LabeledText
  readonly education: readonly Entry[]
  readonly contact: Contact
  readonly skills: readonly LabeledText[]
  readonly languages: readonly SpokenLanguage[]
  readonly links: readonly LabeledLink[]
}
