import { LABELS } from "./labels.ts"
import { formatPeriod, optional, renderLink, say } from "./text.ts"
import type { Cv, Entry, LabeledText, Language, Text } from "./types.ts"

const MUTED = "color:var(--muted)"

export const renderHeading = (title: Text, language: Language): string =>
  `<h2 class="sec">${say(title, language)}</h2>`

const renderHeader = (cv: Cv, language: Language): string => `<header>
<h1 class="name">${say(cv.name, language)}</h1>
<p class="subtitle">${say(
  cv.jobTitle,
  language
)}<span class="sub-sep"> | </span><br class="sub-break">${say(
  cv.focus,
  language
)}</p>
<p class="header-links">
${cv.headerLinks.map(renderLink).join("\n&nbsp;&middot;&nbsp;\n")}
</p>
</header>`

const renderTitle = (entry: Entry, language: Language): string =>
  [
    `<b>${say(entry.name, language)}</b>`,
    optional(entry.products, (products) => ` (${say(products, language)})`),
    optional(entry.workplace, (workplace) => `, ${say(workplace, language)}`),
    optional(entry.role, (role) => ` — ${say(role, language)}`),
    entry.inDevelopment
      ? ` <span style="${MUTED}">${say(LABELS.inDevelopment, language)}</span>`
      : "",
  ].join("")

const renderEntry = (entry: Entry, language: Language): string =>
  [
    `<div class="entry">`,
    `<p class="entry-title">${renderTitle(entry, language)}</p>`,
    optional(
      entry.link,
      (link) => `<p class="entry-url">${renderLink(link)}</p>`
    ),
    `<p class="entry-date">${optional(
      entry.city,
      (city) => `${say(city, language)} &middot; `
    )}${formatPeriod(entry.period, language)}</p>`,
    `<p class="desc">${say(entry.description, language)}</p>`,
    `</div>`,
  ]
    .filter((line) => line !== "")
    .join("\n")

const renderEntries = (entries: readonly Entry[], language: Language): string =>
  entries.map((entry) => renderEntry(entry, language)).join("\n")

const renderOtherWork = (
  { label, text }: LabeledText,
  language: Language
): string => `<div class="entry">
<p class="desc"><b style="color:var(--ink)">${say(label, language)}</b> ${say(
  text,
  language
)}</p>
</div>`

export const renderMainColumn = (cv: Cv, language: Language): string =>
  [
    `<div class="main-col">`,
    renderHeader(cv, language),
    `<div class="main-body">`,
    renderHeading(LABELS.profile, language),
    `<p class="profile">\n${say(cv.profile, language)}\n</p>`,
    renderHeading(LABELS.experience, language),
    renderEntries(cv.experience, language),
    renderHeading(LABELS.projects, language),
    renderEntries(cv.projects, language),
    renderOtherWork(cv.otherWork, language),
    renderHeading(LABELS.education, language),
    renderEntries(cv.education, language),
    `</div>`,
    `</div>`,
  ].join("\n")
