# seraphimsracedata.github.io

Personal portfolio website of **Hattie Seraphim Schwarz**, IT specialist for system integration in training (Hesse, Germany).

**Live:** https://seraphimsracedata.github.io

## About the site

- **Pages:** home, career path (scrolls sideways on larger screens) and projects (card fan with a detail page per project)
- **Six languages:** German, English, Dutch, Italian, French and Spanish, picked automatically from the browser language
- **Content** is stored as JSON inside `index.html` and maintained through a password-protected editor in the browser; changes are committed to this repository through the GitHub API
- **Contact form** delivered by e-mail via Web3Forms
- **Privacy:** no frameworks, no cookies, no tracking, self-hosted fonts

## Built with

HTML, CSS and plain JavaScript · Web Crypto API (PBKDF2, AES-GCM) for the editor login · GitHub Pages

## Structure

| File | Purpose |
|---|---|
| `index.html` | Page structure and all content (JSON block `#inhalt`) |
| `style.css` | Styles |
| `app.js` | Rendering, languages, animations, project pages, contact form |
| `bearbeiten.js` | Editor, loaded only when needed |
| `impressum.html`, `datenschutz.html`, `legal.css` | Legal notice and privacy policy (German) |
| `fonts/` | Archivo and Instrument Serif |

## License

© 2026 Hattie Seraphim Schwarz. All rights reserved. Texts and photos on this website may not be reused without permission.
The fonts Archivo and Instrument Serif are licensed under the SIL Open Font License 1.1 (see `fonts/`).
