# mahdiportfolio.com

The code for my personal website: https://mahdiportfolio.com

It is a small React and TypeScript site, built with Vite and hosted on Vercel.
The page is in English, and in Swedish at `/?lang=sv`.

## Run it locally

```bash
npm install
npm run dev
```

`npm run build` puts the finished site in `dist/`. Vercel builds and publishes every push to `main`.

## Where things are

- `components/` has one file per part of the page (intro, projects, experience, education, skills, contact).
- `content.ts` has all the longer texts (projects, jobs, education, skills) in English and Swedish.
- `translations.ts` has the short labels in English and Swedish.
- `site.ts` has my contact details.
- The styling is Tailwind classes in the components. `index.css` has the font and a few global rules.
- `public/resume.pdf` is my CV. It is shown at https://mahdiportfolio.com/resume.

## Contact

- Email: mahdi.mosavi.work@gmail.com
- GitHub: https://github.com/mahdi475
- LinkedIn: https://www.linkedin.com/in/mahdi-mosavi-dev/
