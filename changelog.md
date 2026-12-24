# Changelog

## 2026-12-24

- `d704c00` — Posts without categories no longer break the build; their page omits the category links.
- `2e39e2e` — Added a categories field to the `/admin` editor, and made it save covers as `../images/...` so they show up on the site.
- `2eb5023` — Page titles and share tags are now part of the built HTML (`gatsby-plugin-react-helmet`), and each post shares its own cover image, or the site logo when it has none.

## 2026-08-11

- `44011c7` — Added a “My blog” link at the top of `/links` that navigates to the homepage (`/`).
