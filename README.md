# Learn Playwright Fundamentals

A project for learning browser automation with [Playwright](https://playwright.dev/). It uses the Playwright Test runner and organizes examples by topic under `tests/`.

## Prerequisites

- Node.js (a supported LTS release)
- npm

## Install

From the project directory, install the npm packages and the browsers used by the tests:

```bash
npm install
npx playwright install
```

## Run the tests

Run all configured browser projects (Chromium, Firefox, and WebKit):

```bash
npx playwright test
```

Run only the Chromium project:

```bash
npx playwright test --project=chromium
```

The HTML report is generated after the test run. Open it with:

```bash
npx playwright show-report
```

## Generate tests with Codegen

Codegen opens a browser and the Playwright Inspector. Interact with the page; Playwright records actions and generates test code:

```bash
npx playwright codegen https://playwright.dev/
```

To select a browser explicitly:

```bash
npx playwright codegen --browser chromium https://playwright.dev/
```

Review the generated code, then save the test in the `tests/` directory (for example, `tests/my-first-test.spec.ts`) and run it with `npx playwright test`.

## Project structure

```text
playwright.config.ts        Playwright Test configuration and browser projects
tests/
  Basic_01/                 Introductory tests and browser-context examples
  Advanced_Framework/       Advanced framework topics, including API, CI/CD,
                            Cucumber BDD, and AI agent examples
  Locator_Commands/         Locator examples
  Misc_AI_Concept/          Playwright AI, CLI, MCP, skills, and migration topics
  Session_Storage/          Session storage examples
  Test_Annotations/         Test annotation examples
```

The introductory tests are in `tests/Basic_01/`, including the Playwright getting-started example. Run the full suite with `npx playwright test`, or select a specific test file, for example:

```bash
npx playwright test tests/Basic_01/example.spec.ts
```
