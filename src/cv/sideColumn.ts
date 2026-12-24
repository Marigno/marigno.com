import { LABELS } from "./labels.ts"
import { renderHeading } from "./mainColumn.ts"
import { escapeHtml, renderLink, say } from "./text.ts"
import type {
  Contact,
  Cv,
  LabeledLink,
  LabeledText,
  Language,
  SpokenLanguage,
} from "./types.ts"

// netlify/lib/cv-location.ts finds the block to replace by these two comments.
const LOCATION_START =
  "<!-- location:start (netlify/edge-functions/cv-location.ts replaces this for visitors in Venezuela) -->"
const LOCATION_END = "<!-- location:end -->"

const renderPhone = ({ phone, phoneNote }: Contact): string =>
  `<p class="strong">${escapeHtml(
    phone
  )} <span style="color:var(--muted);font-weight:400">${escapeHtml(
    phoneNote
  )}</span></p>`

const renderContact = (contact: Contact, language: Language): string =>
  [
    `<div class="contact">`,
    LOCATION_START,
    `<p class="strong">${say(contact.location, language)}</p>`,
    `<p>${say(contact.availability, language)}</p>`,
    `<p>${say(contact.relocation, language)}</p>`,
    renderPhone(contact),
    LOCATION_END,
    `<p>${renderLink({
      url: `mailto:${contact.email}`,
      text: contact.email,
    })}</p>`,
    `<p>${renderLink(contact.profile)}</p>`,
    `</div>`,
  ].join("\n")

const renderSkill = (
  { label, text }: LabeledText,
  language: Language
): string => `<li><b>${say(label, language)}</b> ${say(text, language)}</li>`

const renderSpokenLanguage = (
  { name, level }: SpokenLanguage,
  language: Language
): string =>
  `<p><span class="lang-name">${say(name, language)}</span>, ${say(
    level,
    language
  )}</p>`

const renderLabeledLink = (link: LabeledLink, language: Language): string =>
  `<p><span class="label">${say(link.label, language)}</span> ${renderLink(
    link
  )}</p>`

const renderAll = <T>(
  items: readonly T[],
  render: (item: T, language: Language) => string,
  language: Language
): string => items.map((item) => render(item, language)).join("\n")

export const renderSideColumn = (cv: Cv, language: Language): string =>
  [
    `<div class="side-col">`,
    renderContact(cv.contact, language),
    renderHeading(LABELS.skills, language),
    `<ul class="skills">`,
    renderAll(cv.skills, renderSkill, language),
    `</ul>`,
    renderHeading(LABELS.languages, language),
    `<div class="langs">`,
    renderAll(cv.languages, renderSpokenLanguage, language),
    `</div>`,
    renderHeading(LABELS.links, language),
    `<div class="links">`,
    renderAll(cv.links, renderLabeledLink, language),
    `</div>`,
    `</div>`,
  ].join("\n")
