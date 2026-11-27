# Sergey Gunyashov — personal CV site

Одностраничный сайт-резюме для GitHub Pages: чистый HTML, CSS и JavaScript без сборки и зависимостей. Двуязычный (RU / EN), со светлой, тёмной и системной темой, адаптивной вёрсткой и сдержанными анимациями.

**Live:** https://barhan44.github.io/

![Предпросмотр сайта](assets/og-image.jpg)

---

## Что внутри

- Sticky-навигация, мобильное бургер-меню, scroll-spy и индикатор прокрутки.
- Hero с фото, CTA «Скачать CV» (PDF на текущем языке) и кнопкой связи; в `<head>` подключены plain-text версии и JSON Resume для ATS / AI-парсеров.
- Блоки About, Impact-метрики, Experience (timeline), Skills + матрица уровней, Projects, Education и Contact.
- AI-акцент: AI-assisted development, LLM в code review / тестах / документации / разборе инцидентов и реальная интеграция AI-ассистента Buoy Health.
- Проекты раскрываются через нативные `<details>/<summary>`; флагманский кейс открыт по умолчанию, весь текст присутствует в HTML для SEO.
- Переключение RU / EN с сохранением выбора в `localStorage`; переводятся тексты, `alt`, `aria-label`, `<title>` и meta-теги.
- Тема `auto → light → dark`, выбор сохраняется, применяется до первой отрисовки без «мигания».
- Scroll-reveal, мягкий параллакс на десктопе, hover-эффекты; `prefers-reduced-motion` уважается.
- Семантическая разметка, skip-link, focus-visible, клавиатурная навигация, live-region для копирования email.
- Self-hosted Inter + JetBrains Mono, inline SVG-иконки, OG-изображение, favicon, JSON-LD, robots.txt и sitemap.xml.

## Структура

```text
.
├── index.html                 # разметка и RU-контент (fallback / SEO)
├── styles.css                 # токены, темы, адаптив, анимации
├── script.js                  # тема, i18n, меню, scrollspy, копирование
├── i18n.js                    # словари RU и EN
├── cv-src/                    # исходники CV и OG-картинки
│   ├── cv-en.html             # → assets/cv.pdf
│   ├── cv-ru.html             # → assets/cv-ru.pdf
│   └── og-image.html          # → assets/og-image.jpg
├── assets/
│   ├── avatar.jpg             # деловое фото
│   ├── cv.pdf                 # CV на английском (2 страницы)
│   ├── cv-ru.pdf              # CV на русском (2 страницы)
│   ├── cv-en.txt              # plain-text CV для ATS / AI-парсеров
│   ├── cv-ru.txt              # то же на русском
│   ├── cv.json                # JSON Resume для ATS / AI-парсеров
│   ├── og-image.jpg           # картинка для соцсетей 1200×630
│   ├── favicon.svg
│   ├── apple-touch-icon.png
│   └── fonts/                 # Inter / JetBrains Mono + лицензии
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── .nojekyll                  # отключает обработку Jekyll на GitHub Pages
├── CLAUDE.md                  # памятка для Claude Code
└── README.md
```

---

## Локальный запуск

Достаточно любого статического сервера:

```bash
python3 -m http.server 8000
# открыть http://localhost:8000
```

Сайт не использует fetch и сборку, но локальный сервер удобнее для проверки шрифтов, PDF и поведения на мобильных.

## Публикация на GitHub Pages

Репозиторий уже настроен как пользовательский сайт `barhan44.github.io`.

1. Изменения коммитятся в ветку `master`.
2. В GitHub: **Settings → Pages → Build and deployment**: `Deploy from a branch`, ветка `master`, папка `/ (root)`.
3. После push сайт обновится на https://barhan44.github.io/.

Никаких Actions и сборки не требуется. Все пути к локальным файлам относительные, роутинг — только якоря на одной странице.

---

## Контент

Сейчас на сайте реальные данные; демо-плейсхолдеров не осталось. Основные факты:

| Блок | Содержание |
|---|---|
| Позиционирование | Java Tech Lead / Senior Java Developer, 12+ лет в backend, AI-assisted engineering, Москва, Remote / Hybrid |
| Neoflex | 2020 — наст. время · Java Tech Lead (первые 3 года — Senior Java Developer) · банк из топ-3 · поисковая платформа: 10+ микросервисов, сотни миллионов записей, до 1200 RPS · команда 7 человек |
| Emergn | 2018 — 2020 · Senior Java Developer · health-приложение с AI-ассистентом (Google Play / App Store, Buoy Health, Google Maps / Search, native-функции Android) и котировщик страховок для ассоциаций малого бизнеса США · команды 12 и 7 человек |
| Luxoft | 2017 — 2018 · Senior Java Developer · WMS для крупного российского ритейлера, интеграция с SAP ERP, Oracle DB, JavaFX, поддержка продакшена |
| Проекты | Три кейса: поисковая платформа, health-приложение с AI-ассистентом, платформа расчёта страховок. WMS показан только в опыте |
| Образование | ННГУ им. Н. И. Лобачевского — высшая математика и кибернетика, 2017, второе высшее (профильное для IT); РАНХиГС при Президенте РФ — государственное и муниципальное управление, 2015, первое высшее |
| Ранний опыт | 2014–2017 — строка в конце таймлайна, детали не раскрываются |
| Сертификаты | Намеренно не показываются |
| Скиллы | Актуальный стек Java Tech Lead: Java 17/21, Spring Boot 3, Kafka, Kubernetes, PostgreSQL, Oracle, Redis, Yandex Cloud, AI & LLM, observability, архитектура и лидерство |
| AI | AI-assisted development, LLM в code review / тестах / документации / разборе инцидентов, prompt engineering, evaluation и guardrails; реальная AI-интеграция — Buoy Health в health-приложении |

### Где менять

| Что | Где |
|---|---|
| Hero, About, Impact, Experience, Skills, Projects, Education, Contact (RU) | `index.html` + `i18n.js` (`ru`) |
| Английская версия | `i18n.js` (`en`) |
| CV PDF / TXT / JSON | `assets/cv.pdf`, `assets/cv-ru.pdf`, `assets/cv-en.txt`, `assets/cv-ru.txt`, `assets/cv.json` |
| Исходники CV / OG | `cv-src/cv-en.html`, `cv-src/cv-ru.html`, `cv-src/og-image.html` |
| OG-картинка | `assets/og-image.jpg` |
| Фото | `assets/avatar.jpg` |
| Контакты и ссылки | `index.html` (mailto, LinkedIn, GitHub, JSON-LD) |

**Важно:** русские тексты продублированы в `index.html` (fallback без JS и для SEO) и в `i18n.js`. При изменении RU-текста обновляйте оба места. Английская версия живёт только в `i18n.js`.

Метрики (12+, 10+, 1200 RPS, 100M+, команда 7) повторяются в hero, About, Impact, Experience, Projects, CV и OG-картинке — проверяйте согласованность после правок.

### CV: PDF / TXT / JSON

- `assets/cv.pdf` — резюме на английском, 2 страницы, собрано из тех же фактов, что и сайт.
- `assets/cv-ru.pdf` — русская версия, тоже 2 страницы.
- `assets/cv-en.txt` и `assets/cv-ru.txt` — plain-text версии для ATS и AI-парсеров: простые заголовки, списки и ключевые слова без вёрстки.
- `assets/cv.json` — JSON Resume (схема v1.0.0): структурированные basics, work, education, skills и projects для ATS и LLM-парсеров.
- Кнопка «Скачать CV» переключает файл по языку: в RU-версии отдаёт `cv-ru.pdf`, в EN-версии — `cv.pdf` (см. `data-cv-link` в `index.html` и `applyLanguage` в `script.js`).
- Текстовые версии и JSON подключены в `<head>` через `<link rel="alternate">`, чтобы их было проще найти парсерам.
- Исходники PDF и OG-картинки лежат в `cv-src/`; это отслеживаемые файлы, а не временные.
- При изменении опыта, метрик или скиллов обновите оба PDF, оба TXT и `cv.json`, чтобы они не расходились с сайтом.
- Если CV не нужно, удалите кнопку-ссылку с `download` в `.hero-actions` и обновите `i18n.js`.

Пересборка PDF и OG-картинки (macOS, Chrome; локальный сервер должен быть запущен):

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

Проверка: оба PDF должны оставаться по 2 страницы (`file assets/cv.pdf assets/cv-ru.pdf`), `cv.json` — валидный JSON.

### Фото

- Замените `assets/avatar.jpg`.
- Рекомендация: квадратное фото 1:1, от 800×800 px, лицо по центру, JPG/WebP. Сайт кадрирует центр (`object-position: center 24%`).
- Если файл удалить, сработает аккуратный fallback с инициалами `SG` — он уже реализован в CSS/JS.
- Alt-текст: `data-i18n-alt="hero.photoAlt"` в `index.html` и ключ `hero.photoAlt` в `i18n.js`.

### Контакты и ссылки

- email: `gunyashov44@gmail.com` — встречается в `mailto:`, кнопке копирования (`data-copy-email`), мобильном меню и JSON-LD;
- LinkedIn: `https://www.linkedin.com/in/sergey-gunyashov-94a18418b`;
- GitHub: `https://github.com/barhan44`.

Быстрый поиск:

```bash
grep -n "gunyashov44@gmail.com\|linkedin.com/in\|github.com/barhan44" index.html
```

### Имя, домен и OG-картинка

- Имя и title встречаются в `<title>`, meta-тегах, JSON-LD, header, hero, footer и `i18n.js` (`meta.title`, `meta.description`, `meta.ogImageAlt`).
- Canonical, `og:url`, `og:image` и `twitter:image` указывают на `https://barhan44.github.io/`. При смене домена обновите их в `index.html`, а также `robots.txt` и `sitemap.xml`.
- OG-картинка: `assets/og-image.jpg`, 1200×630, соответствует текущим роли и метрикам.
- Favicon: `assets/favicon.svg` (инициалы `SG`), `assets/apple-touch-icon.png`, `favicon.ico`. При смене инициалов обновите все три файла.

---

## Языки

- По умолчанию — русский. Переключатель RU / EN находится в header и сохраняет выбор в `localStorage` (`sg-lang`).
- Разметка использует:
  - `data-i18n="key"` — обычный текст;
  - `data-i18n-aria-label="key"` — `aria-label`;
  - `data-i18n-alt="key"` — `alt` изображения.
- При переключении обновляются `<html lang>`, `<title>`, description, OG/Twitter-теги и все тексты.
- Чтобы добавить строку, добавьте ключ в оба словаря `ru` и `en` в `i18n.js` и повесьте `data-i18n` в HTML.
- Чтобы сбросить выбор языка/темы, очистите localStorage или откройте сайт в приватном окне.

## Темы

- Кнопка в header циклически переключает `auto → light → dark`.
- `auto` следует `prefers-color-scheme`; при смене системной темы сайт обновляется автоматически.
- Выбор хранится в `sg-theme`; начальный класс применяется inline-скриптом до отрисовки, поэтому вспышки светлой темы нет.
- Цвета и радиусы заданы токенами в начале `styles.css`: `:root` — light, `html.theme-dark` — dark.
- Тени используются только в светлой теме; в тёмной — бордеры.

## Доступность и анимации

- Семантические секции, один `h1`, alt у изображений, skip-link, focus-visible.
- Меню закрывается по Escape, фокус возвращается на кнопку; при открытом мобильном меню фокус удерживается в шапке/меню, основной контент получает `inert`.
- Переключатели языка/темы — нативные кнопки с `aria-pressed` / обновляемым `aria-label`.
- При `prefers-reduced-motion: reduce` отключаются transform-анимации и параллакс.
- После крупных правок контента рекомендуется заново прогнать `axe-core` (WCAG 2.1 AA, light/dark, mobile) и Lighthouse в Chrome DevTools.

## Проверка перед деплоем

1. `python3 -m http.server 8000` — пройти по всем секциям на 320 / 390 / 768 / 1024 / 1440 px.
2. Переключить RU/EN, проверить длинные английские заголовки и отсутствие горизонтального скролла.
3. Переключить light/dark/auto, обновить страницу — выбор должен сохраниться.
4. Скачать CV в RU и EN (`cv-ru.pdf`, `cv.pdf`), проверить текстовые версии и `cv.json`, email и обе внешние ссылки.
5. Проверить консоль (не должно быть ошибок) и Lighthouse в Chrome DevTools.
6. Если менялись факты или метрики — пересобрать CV и OG-картинку по инструкции выше.

## Ограничения

- Это статический сайт без бэкенда: нет формы обратной связи, аналитики и CMS. Контакты — `mailto:`, LinkedIn и GitHub.
- Мобильное меню, переключение темы и языка требуют JS. Без JS контент и desktop-навигация доступны, на мобильном добавлен статический fallback навигации.
- CV PDF и OG-картинка — статические файлы: при изменении фактов их нужно обновлять отдельно.
- Шрифты Inter и JetBrains Mono распространяются по SIL OFL; тексты лицензий лежат в `assets/fonts/`.
