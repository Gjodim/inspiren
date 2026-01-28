# Inspiren
Inspiren Assignment - Lead QA

## Prerequisites
- Node.js (version 16 or higher)
- npm (usually comes with Node.js)
- Playwright (will be installed via `npm install`)

## Local Setup
1. Clone the repository.
2. Run `npm install`.

## Running tests (Located at repository root)
1. Run tests in UI mode: `npx playwright test --ui`.
2. Run all tests using terminal: `npx playwright test`.
- report open in browser after fail on each run.
- for successful run report, execute in terminal: `npx playwright show-report`.
4. Run a single test: `npx playwright test tests/${nameOfTest}`.
- example `npx playwright test tests/gameplay.spec.ts`.
5. Run all on chrome: `npm run test:chrome`.
6. Run all on firefox: `npm run test:firefox`.
7. Run all on safari: `npm run test:safari`.
8. Run all on chrome mobile: `npm run test:chrome:mobile`.
9. Run all (on chrome desktop) from sanity suite `npm run test:sanity`.
10. Run all (on chrome desktop) from visual suite `npm run test:visual`.
11. Run all (on chrome desktop) from accessibility suite `npm run test:accessibility`.
12. Run tests in headed mode `npx playwright test --headed`.
13. Use `npx playwright test --verbose` for detailed logs.


## Visual tests
1. Run once in order to take base snapshot (used for comparing for the rest of the test runs).
- In this instance all will fail
2. Each other consecutive run will compare current snapshot to base snapshot
3. Tests are based on .html files (all including tests under 'visual' folder).

## Reports
- Under 'test-results' folder and under 'playwright-report'

## Artifacts
Artifacts are available in CI/CD under each run (not integrated but `playwright.yml` is configured).