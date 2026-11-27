# CLAUDE.md

## Project

Static personal CV site for **Sergey Gunyashov**, targeting **Java Tech Lead / Performance Architect / Distributed Systems Lead** roles (remote / hybrid). Hosted on GitHub Pages at https://barhan44.github.io/. No build step, no dependencies, no backend.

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
- **Positioning**: Java Tech Lead / Performance Architect / Distributed Systems Lead; Highload, Low-Latency, System Design; remote / hybrid; 12+ years. Do not publish salary expectations.
- **AI**: keep only the real **Buoy Health AI assistant** integration in the Emergn health app (AI symptom triage, external APIs with Circuit Breaker / retry, LLM integrations). Do **not** position AI-assisted development, AI code review or prompt engineering — those mentions were intentionally removed from the site.
- Do not bring back removed terms / stack: `Apicurio`, `Tauri 2`, `AI-assisted development`, `lean-гейты` / `preflight guardrails`.
- **RU texts are duplicated** in `index.html` and `i18n.js` (`ru`). Update both. EN lives only in `i18n.js` (`en`).
- Keep metrics consistent everywhere. Site headline (Impact): **12+ years**, **10+ microservices**, **p99 399 µs matching-engine**, **RPO ≤ 2 ms**. Glance card: **300+ million records**, **1200 RPS**, **SLA 99.95%**, **399 µs p99**. Search platform (project description): **300+ million records**, **1200 RPS**, **SLA 99.95%**, team of **7** (3 backend, 2 QA, 2 analysts), **p95 850 → 340 ms**; do not repeat 1200 RPS or SLA 99.95% inside Project 2 bullets — bullets use 2.5× throughput, p95 −60%, DB load −40%, pod memory −20%, MTTR halved, 50+ interviews. Transport platform: **9 services**, **12 Maven modules**, **16 Kafka topics**, **Kubernetes**, team of **3**, **Java 21 (ZGC, FFM) / Netty matching-engine**, **p99 399 µs**, **RPO ≤ 2 ms**. CV KEY METRICS show 12+, 300+ million records, 1200 RPS / SLA 99.95%, p99 399 µs / RPO ≤ 2 ms, p95 850 → 340 ms.
- Neoflex project stack must include **ZGC, FFM, Schema Registry, Kubernetes, Helm, GitLab CI** (plus Java 21, Spring Boot 3.5, Netty, gRPC/Protobuf, Kafka 3.9 KRaft, PostgreSQL 16/PostGIS, Redis 7.2, ClickHouse 24.8, Elasticsearch 8.17, Keycloak 26, OpenTelemetry, React 19, TypeScript).
- Timeline:
  - **Neoflex** Apr 2021 — present, Java Tech Lead: sequentially two critical systems — first the search platform for a top-3 bank (launched, taken to production, handed over to L3 support), then the flagship transport capacity management platform (2024 — present, team of 3, core built personally) while keeping architectural oversight of the search platform
  - **Emergn (ex. Return on Intelligence)** Mar 2019 — Apr 2021, Senior Full-stack / Java Developer: health app with AI assistant + US insurance quoting platform
  - **Luxoft** Sep 2017 — Feb 2019, Senior Java Developer: high-load WMS for a large federal retailer
  - **Jun 2014 — Aug 2017** — early experience shown as a one-line note at the end of the timeline: Java Developer, enterprise web applications on Java / Spring / SQL
- Education: NNGU (2017, second degree, IT-focused) first; RANEPA (2015, first degree) second. Certificates are intentionally omitted.
- Projects: exactly four cases. The Neoflex transport capacity management platform (2024 — present) is featured; all case details are collapsed by default. The search platform is second; health app third; insurance quoting fourth (metric: −70% report generation time). WMS appears only in experience.
- Skills layout is intentionally **6 groups**: Languages & Frameworks (merged), AI & LLM, Infra & Cloud, Data & Streaming, Practices, Leadership. Keep the grid balanced. AI & LLM group contains only real integrations: LLM integrations, Buoy Health AI assistant, AI symptom triage, external API integrations, Circuit Breaker / retry.
- Matrix includes **High-load** and **AI integrations**; Yandex Cloud is the Russian-market cloud highlight. Expert rows: Java, Spring Boot, Netty / low-latency, Kafka, High-load, DDD & System Design, Event-driven & Saga; Advanced: Kubernetes, PostgreSQL, Yandex Cloud, Observability, AI integrations.

## CV and OG Generation

Tracked sources:

- `cv-src/cv-en.html` → `assets/cv.pdf`
- `cv-src/cv-ru.html` → `assets/cv-ru.pdf`
- `cv-src/og-image.html` → `assets/og-image.jpg`

**Sandbox note:** headless Chrome/Playwright cannot run inside the Claude sandbox (AF_UNIX `SingletonSocket` bind is blocked and Playwright browser CDNs are not allowlisted). Do not relax the sandbox or build custom renderer workarounds; update the HTML/TXT/JSON sources and ask the user to run the Chrome commands below in their own terminal to regenerate PDFs and OG.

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

Validate that both PDFs remain **2 pages** (`file assets/cv.pdf assets/cv-ru.pdf`). The transport project in the PDFs is condensed to fit 2 pages; the full detail lives in the site project case, `assets/cv-*.txt` and `assets/cv.json`.

## Validation Checklist

- `python3 -m json.tool assets/cv.json` passes.
- JSON-LD in `index.html` parses.
- No missing i18n keys (script above).
- No stale terms (`Apicurio`, `Tauri`, `AI-assisted`, `lean`, `preflight`, `100M+`, `22 containers`, old dates) in site/CV/README files.
- RU and EN layouts have no horizontal overflow at 390 px and 1440 px (browser check is performed by the user outside the sandbox; inside, use static checks / jsdom).
- RU CV button points to `assets/cv-ru.pdf`; EN button points to `assets/cv.pdf`.
- `.qa/` is gitignored and safe for screenshots / temporary QA files. Do not move tracked CV sources there.
- Do not commit unless the user asks. The user reviews changes locally first.
- Contacts, photo and social links (email, LinkedIn, GitHub) must be preserved.
- GitHub Pages / browsers cache static assets: when changing `styles.css`, `i18n.js`, `script.js` or CV PDFs, bump the `?v=YYYYMMDD` query string in `index.html` (CSS/JS/CV link) and `ASSET_VERSION` in `script.js`, otherwise a fresh HTML can pair with stale assets.

## Environment Notes

- macOS; Chrome is available at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- GitHub Pages deploys from `master`, root folder. No GitHub Actions.
- User communicates in Russian; site is RU/EN.
