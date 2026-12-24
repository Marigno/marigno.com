import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import type { GatsbyNode } from "gatsby"
import { cv } from "../../data/cv.ts"
import { PATHS } from "../../src/cv/labels.ts"
import { renderCv } from "../../src/cv/renderCv.ts"
import type { Language } from "../../src/cv/types.ts"

const LANGUAGES: readonly Language[] = ["en", "es"]

const writePage = async (root: string, language: Language): Promise<void> => {
  const folder = path.join(root, "public", PATHS[language])
  await mkdir(folder, { recursive: true })
  await writeFile(path.join(folder, "index.html"), renderCv(cv, language))
}

export const onPostBuild: GatsbyNode["onPostBuild"] = async ({ store }) => {
  const { directory } = store.getState().program
  await Promise.all(LANGUAGES.map((language) => writePage(directory, language)))
}

// `gatsby develop` does not serve plain HTML files, so it needs these routes.
export const onCreateDevServer: GatsbyNode["onCreateDevServer"] = ({ app }) =>
  LANGUAGES.forEach((language) =>
    app.get(PATHS[language], (_request: unknown, response: any) =>
      response.type("html").send(renderCv(cv, language))
    )
  )
