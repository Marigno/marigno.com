import assert from "node:assert/strict"
import { test } from "node:test"
import { cv } from "../../data/cv.ts"
import { renderCv } from "./renderCv.ts"
import { escapeHtml, formatPeriod } from "./text.ts"
import type { Language } from "./types.ts"

const languages: readonly Language[] = ["en", "es"]

const count = (html: string, pattern: RegExp): number =>
  (html.match(pattern) ?? []).length

languages.forEach((language) => {
  const html = renderCv(cv, language)

  test(`${language}: every entry is on the page`, () => {
    const entries = [...cv.experience, ...cv.projects, ...cv.education]
    // One more for the "Other work" entry.
    assert.equal(count(html, /<div class="entry">/g), entries.length + 1)
    assert.equal(count(html, /undefined|\[object/g), 0)
  })

  test(`${language}: the contact block leaves LinkedIn to the header`, () => {
    const contact = html.match(/<div class="contact">[\s\S]*?<\/div>/)![0]
    const header = html.match(/<header>[\s\S]*?<\/header>/)![0]
    assert.ok(contact.includes("mailto:"))
    assert.ok(!contact.includes("linkedin"))
    assert.ok(header.includes("linkedin"))
  })

  test(`${language}: the location block is marked exactly once`, () => {
    assert.equal(count(html, /<!-- location:start[^>]*-->/g), 1)
    assert.equal(count(html, /<!-- location:end -->/g), 1)
  })
})

test("each page declares its own language and address", () => {
  assert.match(renderCv(cv, "en"), /<html lang="en">/)
  assert.match(
    renderCv(cv, "en"),
    /rel="canonical" href="https:\/\/marigno\.com\/cv">/
  )
  assert.match(renderCv(cv, "es"), /<html lang="es">/)
  assert.match(
    renderCv(cv, "es"),
    /rel="canonical" href="https:\/\/marigno\.com\/cv_spanish">/
  )
})

test("periods follow the language", () => {
  const ongoing = { from: { year: 2020, month: 4 }, to: "present" } as const
  assert.equal(formatPeriod(ongoing, "en"), "April 2020 – Present")
  assert.equal(formatPeriod(ongoing, "es"), "Abril 2020 – Actualidad")
  assert.equal(formatPeriod({ from: { year: 2026 } }, "en"), "2026")
})

test("text is escaped", () => {
  assert.equal(escapeHtml(`<b> "AT&T"`), "&lt;b&gt; &quot;AT&amp;T&quot;")
})
