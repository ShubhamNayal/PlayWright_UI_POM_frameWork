# 🎟️ Eventim UI Test Automation — Playwright + TypeScript (POM)

[![Playwright Tests](https://github.com/snayal1865/eventim-playwright-pom/actions/workflows/playwright.yml/badge.svg)](https://github.com/snayal1865/eventim-playwright-pom/actions/workflows/playwright.yml)
[![Playwright](https://img.shields.io/badge/Playwright-1.49-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Code style: Prettier](https://img.shields.io/badge/code_style-prettier-ff69b4.svg)](https://prettier.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

A production-grade, end-to-end UI test automation framework for **[eventim.de](https://www.eventim.de/)**, built with **Playwright** and **TypeScript** following the **Page Object Model (POM)** design pattern.

The project is intentionally structured the way a real QA/SDET team would build it: layered architecture, reusable components, custom fixtures, data-driven tests, cross-browser execution, linting, CI, and rich reporting.

---

## ✨ Highlights

- **Page Object Model** with a shared `BasePage` and composable UI **components** (header, footer, cookie consent).
- **Custom Playwright fixtures** — page objects are injected into tests, so test bodies read like user journeys.
- **Data-driven testing** — scenarios live in data files and generate tests dynamically.
- **Cross-browser & mobile** — Chromium, Firefox, WebKit and Pixel 7 emulation out of the box.
- **Resilient by design** — automatic cookie-consent handling, smart waits, web-first assertions, auto-retry & tracing on CI.
- **Quality gates** — ESLint, Prettier, and TypeScript strict mode enforced in CI before tests run.
- **Rich reporting** — Playwright HTML report, Allure results, and JUnit XML for CI dashboards.
- **CI/CD** — GitHub Actions matrix pipeline (lint → typecheck → cross-browser tests) with uploaded artifacts.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                          tests/                              │
│   Specs describe behaviour — no selectors, just intentions   │
└───────────────┬─────────────────────────────────────────────┘
                │ uses fixtures
┌───────────────▼─────────────────────────────────────────────┐
│                      src/fixtures/                           │
│   Injects ready-to-use page objects into every test          │
└───────────────┬─────────────────────────────────────────────┘
                │ instantiates
┌───────────────▼──────────────┐   ┌──────────────────────────┐
│         src/pages/           │   │      src/components/      │
│  HomePage, SearchResults,    │◄──┤  Header, Footer, Cookie   │
│  EventPage  (extend BasePage) │   │  consent (reused widgets) │
└───────────────┬──────────────┘   └──────────────────────────┘
                │ relies on
┌───────────────▼─────────────────────────────────────────────┐
│            src/utils/ · src/config/ · src/data/              │
│     logger, helpers, env, constants, test data               │
└─────────────────────────────────────────────────────────────┘
```

The **dependency direction always points inward**: tests depend on fixtures, fixtures on pages, pages on components and utilities — never the reverse. This keeps each layer independently testable and easy to extend.

---

## 📁 Folder structure

```
eventim-playwright-pom/
├── .github/
│   └── workflows/
│       └── playwright.yml          # CI pipeline (lint, typecheck, cross-browser tests)
├── src/
│   ├── components/                 # Reusable UI widgets shared across pages
│   │   ├── cookie-consent.component.ts
│   │   ├── footer.component.ts
│   │   └── header.component.ts
│   ├── config/
│   │   ├── constants.ts            # Routes, timeouts, brand tokens
│   │   └── env.ts                  # Typed environment configuration
│   ├── data/
│   │   └── search-terms.ts         # Centralised, typed test data
│   ├── fixtures/
│   │   └── pages.fixture.ts        # Custom fixtures that inject page objects
│   ├── pages/
│   │   ├── base.page.ts            # Shared page behaviour (DRY)
│   │   ├── home.page.ts
│   │   ├── search-results.page.ts
│   │   └── event.page.ts
│   └── utils/
│       ├── helpers.ts              # Pure, reusable helpers
│       └── logger.ts              # Lightweight leveled logger
├── tests/
│   ├── home/homepage.spec.ts
│   ├── search/search.spec.ts
│   ├── event/event-details.spec.ts
│   └── navigation/navigation.spec.ts
├── playwright.config.ts            # Central Playwright configuration
├── tsconfig.json                   # Strict TS + path aliases (@pages, @components, …)
├── .eslintrc.json / .prettierrc.json
├── .env.example
└── package.json
```

---

## 🧪 Test coverage (11 test cases)

| ID   | Area       | Scenario                                          | Tags       |
| ---- | ---------- | ------------------------------------------------- | ---------- |
| TC01 | Homepage   | Loads with correct title and branding             | smoke      |
| TC02 | Homepage   | Renders primary navigation and header search      | smoke      |
| TC03 | Homepage   | Displays promoted event tiles                     | regression |
| TC04 | Search     | Returns relevant results for a popular artist     | smoke      |
| TC05 | Search     | Shows a no-results state for gibberish input      | regression |
| TC06 | Search     | Data-driven search across multiple scenarios      | regression |
| TC07 | Search     | Header search reachable for popular terms         | regression |
| TC08 | Event      | Opening a result loads a valid event/artist page  | smoke      |
| TC09 | Event      | Event page exposes a tickets/dates call-to-action | regression |
| TC10 | Navigation | Logo click returns to the homepage                | regression |
| TC11 | Navigation | Footer renders informational links                | regression |

> Tests are tagged with `@smoke` and `@regression` so suites can be sliced for fast feedback or full coverage.

---

## 🚀 Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20 or newer

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers
npm run install:browsers

# 3. (Optional) configure environment
cp .env.example .env
```

### Running the tests

```bash
npm test                  # Run the full suite, all browsers
npm run test:headed       # Watch the browser as tests run
npm run test:ui           # Interactive Playwright UI mode
npm run test:smoke        # Only @smoke tests (fast feedback)
npm run test:regression   # Only @regression tests
npm run test:chromium     # Single browser
```

### Reports

```bash
npm run report            # Open the Playwright HTML report
npm run report:allure     # Generate & open the Allure report
```

### Code quality

```bash
npm run typecheck         # TypeScript strict type checking
npm run lint              # ESLint
npm run format            # Prettier auto-format
```

### Generate new tests visually

```bash
npm run codegen           # Record interactions against eventim.de
```

---

## 🧠 Design decisions

**Why the Page Object Model?** It separates _what_ a test verifies from _how_ the UI is driven. When the UI changes, only the relevant page object is updated — tests stay untouched. This is the single biggest factor in keeping a UI suite maintainable as it grows.

**Why components in addition to pages?** Widgets like the header, footer and cookie banner appear on many pages. Modelling them once and composing them into pages avoids duplication and mirrors how the application itself is built.

**Why custom fixtures?** They remove boilerplate (`new HomePage(page)`) from every test, guarantee fresh isolated instances, and make dependencies explicit and injectable.

**Why path aliases (`@pages`, `@components`)?** Clean imports that don't break when files move, and they signal the architectural layers at a glance.

**Resilience choices.** Locators prefer roles and stable attributes over brittle CSS; consent handling is tolerant and reusable; CI runs with retries and trace-on-retry so failures are debuggable from artifacts alone.

---

## 🛠️ Tech stack

| Concern            | Tool                           |
| ------------------ | ------------------------------ |
| Test runner        | Playwright Test                |
| Language           | TypeScript (strict)            |
| Pattern            | Page Object Model + Components |
| Data               | Typed data modules             |
| Linting/Formatting | ESLint + Prettier              |
| Reporting          | Playwright HTML, Allure, JUnit |
| CI/CD              | GitHub Actions (matrix)        |

---

## 📌 Notes

This repository targets a live third-party website (eventim.de) for demonstration purposes. Because the live DOM and content can change, locators favour resilient strategies and assertions focus on stable behaviour rather than exact copy. The framework — not the specific assertions — is the deliverable.

---

## 📄 License

Released under the [MIT License](./LICENSE).
