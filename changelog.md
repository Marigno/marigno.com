# Changelog

## 2026-12-25

- `49b712b` — Removed the CV section from `/about`.
- `860f57f` — `/links` now shows the CV links only when the address has the `cv` parameter: `/links/?cv`.

## 2026-12-24

- `d704c00` — Posts without categories no longer break the build; their page omits the category links.
- `2e39e2e` — Added a categories field to the `/admin` editor, and made it save covers as `../images/...` so they show up on the site.
- `2eb5023` — Page titles and share tags are now part of the built HTML (`gatsby-plugin-react-helmet`), and each post shares its own cover image, or the site logo when it has none.
- `e5b7169` — Linked the English (`/cv`) and Spanish (`/cv_spanish`) CVs from `/about` and `/links`.
- `54901f7` — End Soflyy and WPCodeBox roles in December 2026 on both CVs.
- `ae9c6fc` — Add Moneta and Kuadre to both CVs.
- `1413dc6` — Correct Vissu start year to 2023 on both CVs.
- `22cd08b` — Widen the printed main column so both CVs still fit two A4 pages.
- `253c2aa` — Show Caracas contact details on the CVs to visitors in Venezuela.
- `8868376` — Add Chisel to both CVs.
- `ff7a4e9` — Generate both CV pages from one typed file, `data/cv.ts`, with the same content and addresses.
- `5e073ce` — Remove the placeholder `main` field from `package.json`, which broke Gatsby's TypeScript build.
- `38032d8` — Show both CVs in `gatsby develop`, and document how to edit them.
- `255daee` — On phones, show the CV contact details right after the name, and remove the repeated LinkedIn link from them.

## 2026-08-11

- `44011c7` — Added a “My blog” link at the top of `/links` that navigates to the homepage (`/`).
