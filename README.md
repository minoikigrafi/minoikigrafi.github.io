# Μινωικός Πολιτισμός και Γραφές

The website of the association, as a static site built with [Astro](https://astro.build). No PHP and no database.

## Run it

Needs [Node.js](https://nodejs.org) 24 or later.

```
npm install
npm run dev
npm run build
npm run preview
```

`npm run dev` shows changes as you type. Search and the old-address redirects only exist after `npm run build`; `npm run preview` shows that finished version.

## Add an article

Create a file in `src/content/articles/el/` and one with the same file name in `src/content/articles/en/`. The file name becomes the address.

```
---
title: "Νέο σεμινάριο"
lang: el
date: 2027-01-15
eventDate: 2027-02-01
section: news
kind: seminar
images:
  - ../../../assets/photos/photo.jpg
videos: [{"id":"YouTube-id"}]
pdfs: [{"file":"file.pdf","lang":"el"}]
---
Κείμενο σε Markdown.
```

- `section`: news, seminars, scripts, voyages, videos, photos, about, contact
- `kind`: news, seminar, workshop, talk, excursion, exhibition, video, article, page
- `eventDate`, `images`, `videos` and `pdfs` are optional
- Photos go in `src/assets/photos/`. PDFs go in `public/images/pdf/`. Video covers go in `src/assets/video/<YouTube-id>.jpg`

Both languages are needed: the language button links each article to its twin.

`kind: seminar`, `workshop`, `talk`, `excursion` and `exhibition` show a "from the archive" note once `eventDate` (or `date`) has passed, at the next build.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository, on the `main` branch.
2. In the repository, open Settings, Pages, and set Source to "GitHub Actions".
3. To use minoikigrafi.gr, enter it there as the custom domain and point the domain's DNS to GitHub.

## Where things are

- `src/views/`: the pages. `src/components/`: shared parts
- `src/data/`: Linear B signs and words, the Phaistos Disc text, the places on the map
- `src/lib/transliterate.ts`: the rules that turn a name into Linear B
- `scripts/redirects.mjs`: sends the old Joomla addresses to the new pages

Fonts are under the SIL Open Font License. Map outlines: Natural Earth, public domain.
