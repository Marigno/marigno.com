import type { Config, Context } from "@netlify/edge-functions"
import { isVenezuela, languageOf, showCaracas } from "../lib/cv-location.ts"
import { getOrElse } from "../lib/maybe.ts"

// These describe the original file, so they are wrong for the changed page.
const STALE_HEADERS: readonly string[] = [
  "content-encoding",
  "content-length",
  "etag",
  "last-modified",
]

const isHtmlPage = (response: Response): boolean =>
  response.status === 200 &&
  (response.headers.get("content-type") ?? "").includes("text/html")

const localizedHeaders = (original: Headers): Headers =>
  new Headers([
    ...[...original].filter(
      ([name]) => ![...STALE_HEADERS, "cache-control"].includes(name)
    ),
    ["cache-control", "private, no-store"],
  ])

const withCaracas = async (
  response: Response,
  pathname: string
): Promise<Response> => {
  const html = await response.text()
  return new Response(
    getOrElse(showCaracas(html, languageOf(pathname)), html),
    { status: response.status, headers: localizedHeaders(response.headers) }
  )
}

export default async (
  request: Request,
  context: Context
): Promise<Response | undefined> => {
  if (!isVenezuela(context.geo?.country?.code)) return undefined

  const response = await context.next()
  return isHtmlPage(response)
    ? withCaracas(response, new URL(request.url).pathname)
    : response
}

// "bypass" serves the unchanged page if this function ever fails.
export const config: Config = {
  path: ["/cv", "/cv/*", "/cv_spanish", "/cv_spanish/*"],
  onError: "bypass",
}
