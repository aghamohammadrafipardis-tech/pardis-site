# Pardis Aghamohammadrafi — personal website

Personal website of **Pardis Aghamohammadrafi** — computer engineering student at Azad
University, Khorasgan (Isfahan), Python developer and machine learning learner. The site is
Persian and right-to-left.

**Live site:** https://aghamohammadrafipardis-tech.github.io/pardis-site/

## What is inside

| Path | Page |
| --- | --- |
| `index.html` | Home — hero, focus areas, featured projects, learning path |
| `about.html` | About — background, learning path, goals |
| `projects.html` | Six projects from GitHub, with tag filters |
| `courses.html` | Learning paths list |
| `courses/python-and-cli.html` | Python & CLI applications — 8 steps |
| `courses/machine-learning.html` | Getting started with machine learning — 10 steps |
| `roadmap.html` | Learning roadmap — ten phases, from Python to medical deep learning |
| `cv.html` | Résumé page, with the `cv.pdf` download |
| `cv.pdf` | Résumé PDF (English) |
| `contact.html` | Contact details |
| `src/style.css` | Design tokens, dark/light neon themes, layout |
| `src/main.js` | Navigation, theme switch, projects filter, butterfly animation |

## Run locally

```sh
bun dev-server.js 4321
```

Then open http://127.0.0.1:4321

Opening `index.html` by double-clicking does not work, because the page loads
`src/main.js` as an ES module.

## Notes

- Static site only: no backend, no database, no build step on the host.
- All asset paths are relative, so the site works from the `/pardis-site/` sub-path
  of GitHub Pages as well as from the domain root.
- Privacy: phone number, date of birth and marital status are not published.
- `cv.pdf` is typeset in English because the PDF embeds no Persian font; the Persian
  résumé stays on `cv.html`.
- If you edit `cv.html`, keep `cv.pdf` in sync by hand.
