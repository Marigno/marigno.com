# [marigno.com](https://marigno.com)

This is the source code for my personal website and blog [marigno.com](https://marigno.com).

It's a fully static site built with Gatsby.js that maximizes speed (both of the website and of development) and simplicity. 

## Why?
I've decided to start my blog with some simple, light weight, fast and avaiable to let me focus on content, while controling everyhting else. 

## Tech Stack

- [React](https://github.com/facebook/react) - Fast, efficient development
- [Gatsby.js](https://github.com/gatsbyjs/gatsby) - Extremely powerful static site generator for React
- [Gatsby Advanced Started](https://github.com/Vagr9K/gatsby-advanced-starter) - A skeleton started for Gatsby that takes away a lot of boiler plate
- [Emotion](https://github.com/emotion-js/emotion) - Great CSS-in-JS library
- [Prettier](https://github.com/prettier/prettier) - Don't think about how your code looks but how it works

## CV
Both CV pages, `/cv` (English) and `/cv_spanish` (Spanish), are written by the build from one file: [`data/cv.ts`](data/cv.ts). Edit the content there only.

- `npm run develop` shows them at `/cv` and `/cv_spanish`. Restart it after editing the file.
- `npm run test:cv` checks the pages (Node 22.18 or later).
- No page links to them by default. The Links page shows both links at `/links/?cv`.
- The Caracas contact details for visitors in Venezuela are in `netlify/lib/cv-location.ts`.

## License
Licensed under the MIT License. Feel free to use parts of the code in your own projects with attribution!

Do keep in mind this is a personal website so it has a lot of modifications to the Gatsby Advanced Started theme.
You'd be wiser to use that instead of trying to base work off this repo, but please feel free to use this as an inspiration!