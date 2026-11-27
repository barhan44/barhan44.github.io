# CLAUDE.md

## Project

Static personal CV site for **Sergey Gunyashov**, targeting **Java Tech Lead** roles. Hosted on GitHub Pages at https://barhan44.github.io/. No build step, no dependencies, no backend.

- `index.html` — semantic markup + RU content fallback for SEO / no-JS
- `i18n.js` — RU and EN dictionaries; EN exists only here
- `script.js` — theme, i18n, menu, scroll-spy, copy-email, language-aware CV link
- `styles.css` — design tokens, light/dark themes, responsive layout, animations
- `assets/` — avatar, CV PDFs/TXT/JSON, OG image, favicons, self-hosted fonts
- `cv-src/` — tracked HTML sources for the CV PDFs and OG image (do not confuse with `.qa/`)

## Commands

```bash
# Preview
python3 -m http.server 8000
# open http://localhost:8000

# Validate JSON Resume
python3 -m json.tool assets/cv.json >/dev/null && echo OK

# Validate i18n keys used in HTML against both dictionaries
python3 - <<'PY'
import re
html = open('index.html', encoding='utf-8').read()
i18n = open('i18n.js', encoding='utf-8').read()
html_keys = set(re.findall(r'data-i18n(?:-aria-label|-alt|-title)?="([^"]+)"', html))
ru = re.search(r'ru: \{(.*?)\n  \},\n\n  en:', i18n, re.S).group(1)
en = re.search(r'en: \{(.*?)\n  \}\n\};', i18n, re.S).group(1)
ru_keys = set(re.findall(r'"([^"]+)":', ru))
en_keys = set(re.findall(r'"([^"]+)":', en))
print('Missing RU:', sorted(html_keys - ru_keys))
print('Missing EN:', sorted(html_keys - en_keys))
print('RU/EN mismatch:', sorted(ru_keys ^ en_keys))
PY
```

## Content Rules

- The site uses **real content**. Do not add demo companies, fake metrics, fake certificates, or placeholder text.
- The user wants confident, hireable “superhero” positioning, but facts must remain defensible in an interview. Emphasize ownership, measurable impact, leadership and modern engineering practice.
- **AI is a deliberate positioning pillar**: AI-assisted development (LLM for code review, tests, documentation, incident analysis) plus the real **Buoy Health AI assistant** integration in the Emergn health app. Do not claim ML research, model training, or an AI team.
- **RU texts are duplicated** in `index.html` and `i18n.js` (`ru`). Update both. EN lives only in `i18n.js` (`en`).
- Keep metrics consistent everywhere: **12+ years**, **3 years as Tech Lead**, **team of 7**, **10+ microservices**, **1200 RPS**, **100M+ records**.
- Timeline:
  - **Neoflex** 2020 — present, Java Tech Lead (first 3 years Senior Java Developer)
  - **Emergn** 2018 — 2020, Senior Java Developer: AI-powered health app + US insurance quoting platform
  - **Luxoft** 2017 — 2018, Senior Java Developer: WMS for a large Russian retailer
  - **2014–2017** — early experience shown only as a one-line note at the end of the timeline
- Education: NNGU (2017, second degree, IT-focused) first; RANEPA (2015, first degree) second. Certificates are intentionally omitted.
- Projects: exactly three cases. The Neoflex search platform is featured and open by default; WMS appears only in experience.
- Skills layout is intentionally **6 groups**: Languages & Frameworks (merged), AI & LLM, Infra & Cloud, Data & Streaming, Practices, Leadership. Keep the grid balanced.
- Matrix includes **High-load** and **AI & LLM**; Yandex Cloud is the Russian-market cloud highlight.

## CV and OG Generation

Tracked sources:

- `cv-src/cv-en.html` → `assets/cv.pdf`
- `cv-src/cv-ru.html` → `assets/cv-ru.pdf`
- `cv-src/og-image.html` → `assets/og-image.jpg`

Generate from the repo root while the local server is running:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --run-all-compositor-stages-before-draw --virtual-time-budget=5000 \
  --print-to-pdf=assets/cv.pdf http://localhost:8000/cv-src/cv-en.html

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --run-all-compositor-stages-before-draw --virtual-time-budget=5000 \
  --print-to-pdf=assets/cv-ru.pdf http://localhost:8000/cv-src/cv-ru.html

"$CHROME" --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --virtual-time-budget=3000 \
  --window-size=1200,630 --screenshot=/tmp/og.png \
  http://localhost:8000/cv-src/og-image.html
sips -s format jpeg -s formatOptions 88 /tmp/og.png --out assets/og-image.jpg
```

After changing facts, also update:

- `assets/cv-en.txt` and `assets/cv-ru.txt` — plain-text versions for ATS / AI parsers
- `assets/cv.json` — JSON Resume v1.0.0

Validate that both PDFs remain **2 pages** (`file assets/cv.pdf assets/cv-ru.pdf`).

## Validation Checklist

- `python3 -m json.tool assets/cv.json` passes.
- JSON-LD in `index.html` parses.
- No missing i18n keys (script above).
- RU and EN layouts have no horizontal overflow at 390 px and 1440 px.
- RU CV button points to `assets/cv-ru.pdf`; EN button points to `assets/cv.pdf`.
- `.qa/` is gitignored and safe for screenshots / temporary QA files. Do not move tracked CV sources there.
- Do not commit unless the user asks. The user reviews changes locally first.

## Environment Notes

- macOS; Chrome is available at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- GitHub Pages deploys from `master`, root folder. No GitHub Actions.
- User communicates in Russian; site is RU/EN.
