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

// Runs for both `gatsby build` and `gatsby develop`.
export const onPostBootstrap: GatsbyNode["onPostBootstrap"] = async ({
  store,
}) => {
  const { directory } = store.getState().program
  await Promise.all(LANGUAGES.map((language) => writePage(directory, language)))
}
