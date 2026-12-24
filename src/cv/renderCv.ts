import { PATHS } from "./labels.ts"
import { renderMainColumn } from "./mainColumn.ts"
import { renderSideColumn } from "./sideColumn.ts"
import { styles } from "./styles.ts"
import { escapeHtml, say } from "./text.ts"
import type { Cv, Language } from "./types.ts"

const FAVICONS = `<!-- Favicons (match the rest of marigno.com) -->
<link rel="apple-touch-icon" sizes="180x180" href="/logos/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/logos/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/logos/favicon-16x16.png">
<link rel="icon" href="/logos/favicon.ico">`

const titleOf = ({ name, edition }: Cv): string =>
  escapeHtml(`${name} — CV ${edition}`)

const renderSeo = (cv: Cv, language: Language): string => {
  const { intro, technologies, experience, siteUrl, image } = cv.seo
  const title = titleOf(cv)
  const url = `${siteUrl}${PATHS[language]}`
  const headline = `${say(cv.jobTitle, language)} | ${say(cv.focus, language)}.`
  const about = `${say(intro, language)} ${say(cv.name, language)}`

  return `<!-- SEO / Social sharing -->
<meta name="description" content="${about} — ${headline} ${technologies}.">
<link rel="canonical" href="${url}">
<meta property="og:type" content="profile">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${headline} ${say(
    experience,
    language
  )}.">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${headline}">
<meta name="twitter:image" content="${image}">`
}

const renderHead = (cv: Cv, language: Language): string => `<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${titleOf(cv)}</title>
<base target="_blank">

${renderSeo(cv, language)}

${FAVICONS}

<style>
${styles}
</style>
</head>`

/** Renders the whole CV page in one language. */
export const renderCv = (cv: Cv, language: Language): string => `<!DOCTYPE html>
<html lang="${language}">
${renderHead(cv, language)}
<body>
<div class="page">
<div class="cv-grid">
${renderMainColumn(cv, language)}
${renderSideColumn(cv, language)}
</div>
</div>
</body>
</html>
`
