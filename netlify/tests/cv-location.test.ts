import assert from "node:assert/strict"
import { test } from "node:test"
import { cv } from "../../data/cv.ts"
import { renderCv } from "../../src/cv/renderCv.ts"
import handler from "../edge-functions/cv-location.ts"

const pages = {
  "/cv/": {
    language: "en",
    lines: ["Open to remote opportunities", "(relocation possible)"],
  },
  "/cv_spanish/": {
    language: "es",
    lines: ["Abierto a oportunidades remotas", "(reubicación posible)"],
  },
} as const

const visit = async (path: keyof typeof pages, country?: string) => {
  const html = renderCv(cv, pages[path].language)
  const original = new Response(html, {
    headers: { "content-type": "text/html; charset=UTF-8", etag: '"abc"' },
  })
  const context: any = {
    geo: country ? { country: { code: country } } : {},
    next: async () => original,
  }
  const request = new Request(`https://marigno.com${path}`)
  return { html, response: await handler(request, context) }
}

const paths = Object.keys(pages) as (keyof typeof pages)[]

paths.forEach((path) => {
  test(`${path} shows Caracas to visitors in Venezuela`, async () => {
    const { html, response } = await visit(path, "VE")
    const body = await response!.text()
    const contact = body.match(/<div class="contact">[\s\S]*?<\/div>/)![0]

    ;["Caracas, Venezuela", "+58 422 748 7386", ...pages[path].lines].forEach(
      (line) => assert.ok(contact.includes(line), line)
    )
    assert.ok(contact.includes("mailto:diego@marigno.com"))
    assert.ok(!contact.includes("Bogotá"))
    assert.ok(!contact.includes("+57"))
    assert.equal(
      body.replace(contact, ""),
      html.replace(/<div class="contact">[\s\S]*?<\/div>/, "")
    )
    assert.equal(response!.headers.get("etag"), null)
    assert.equal(response!.headers.get("cache-control"), "private, no-store")
  })
  ;["CO", "US", undefined].forEach((country) =>
    test(`${path} is unchanged for ${
      country ?? "an unknown country"
    }`, async () => {
      const { html, response } = await visit(path, country)
      assert.equal(response, undefined)
      assert.ok(html.includes("Bogotá, Colombia"))
      assert.ok(html.includes("+57 316 748 7386"))
      assert.ok(!html.includes("+58"))
    })
  )
})

test("a redirect passes through untouched", async () => {
  const redirect = new Response(null, {
    status: 301,
    headers: { location: "/cv/" },
  })
  const context: any = {
    geo: { country: { code: "VE" } },
    next: async () => redirect,
  }
  const response = await handler(new Request("https://marigno.com/cv"), context)
  assert.equal(response, redirect)
})
