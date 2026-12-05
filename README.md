# Playwright API Automation Framework (JavaScript)

![API Tests](https://github.com/rumankhalander94/pw-api-practice/actions/workflows/api-tests.yml/badge.svg)

An API test automation framework built with **Playwright Test** and **JavaScript**, targeting the public [Restful-Booker](https://restful-booker.herokuapp.com) API. It covers CRUD, authentication, negative scenarios, JSON schema validation, query filtering, multi-environment configuration, and CI with GitHub Actions.

## Highlights

- **Client layer (page-object style for APIs):** one class per resource (`AuthClient`, `BookingClient`, `PingClient`) on top of a shared `BaseClient`, so tests read like business actions instead of raw HTTP calls.
- **Custom Playwright fixtures:** auth token, authenticated clients, and a `booking` fixture that creates test data before a test and deletes it afterwards.
- **Test data factory:** randomized payloads with `@faker-js/faker` and per-test overrides.
- **JSON schema validation:** response contracts checked with `ajv` and `ajv-formats`.
- **Multi-environment config:** switch environments with `TEST_ENV` (`demo`, `staging`) without touching code.
- **CI/CD:** GitHub Actions runs on push, pull request, manual trigger, and a nightly schedule. The HTML report is saved as an artifact.
- **Real findings:** known API bugs are documented and tracked with `test.fail` (see [Bugs found](#bugs-found)).

## Tech stack

| Area | Tool |
|---|---|
| Test runner and HTTP client | Playwright Test (`request` fixture) |
| Language | JavaScript (Node.js, CommonJS) |
| Test data | @faker-js/faker |
| Schema validation | ajv, ajv-formats |
| Configuration | dotenv |
| CI | GitHub Actions |

## Project structure

```
pw-api-practice/
├── .github/workflows/api-tests.yml   # CI pipeline
├── clients/                          # API clients (BaseClient, AuthClient, BookingClient, PingClient)
├── data/bookingData.js               # Test data factory
├── fixtures/index.js                 # Custom fixtures (token, bookingApi, booking, ...)
├── schemas/booking.schema.js         # JSON schemas
├── utils/schemaValidator.js          # ajv helper
├── tests/
│   ├── smoke.spec.js
│   ├── health.spec.js
│   ├── auth.spec.js
│   ├── booking.crud.spec.js
│   ├── booking.negative.spec.js
│   ├── booking.schema.spec.js
│   └── booking.filter.spec.js
├── playwright.config.js
├── .env.example
└── package.json
```

## Getting started

**Prerequisites:** Node.js 22 (or the current LTS) and npm.

```bash
git clone https://github.com/rumankhalander94/pw-api-practice.git
cd pw-api-practice
npm install
cp .env.example .env
npm run test:smoke      # quick check that setup works
```

Browsers are not needed, because these are API tests.

## Running tests

```bash
npm test                                    # all tests (22)
npm run test:smoke                          # tests tagged @smoke
npm run test:demo                           # use .env.demo
npm run test:staging                        # use .env.staging
npx playwright test tests/booking.crud.spec.js
npx playwright test -g "create a booking"   # by test name
npx playwright test --workers=1             # serial run, easier to debug
npm run report                              # open the HTML report
```

## Environments

Environment files are loaded by `TEST_ENV`:

| File | Purpose |
|---|---|
| `.env.example` | Template to copy to `.env` (committed) |
| `.env.demo` | Default environment (git-ignored) |
| `.env.staging` | Example second environment (git-ignored) |

Variables: `BASE_URL`, `API_USER`, `API_PASSWORD`. Real credentials should never be committed. In CI, use GitHub Secrets.

## Test coverage

| Suite | What it checks |
|---|---|
| Smoke and health | The API is reachable and returns a booking list |
| Auth | Valid credentials return a token. Invalid credentials return none |
| CRUD | Create, read, full update (PUT), partial update (PATCH), delete and verify 404 |
| Negative | Missing or invalid token (403), unknown ID (404), missing required field |
| Schema | List, create, and get responses match their JSON schemas. The schema is proven to fail on bad data |
| Filtering | Filter by firstname, firstname with lastname, checkin date, and no-match behavior |

## Design decisions

- **Fixtures over `beforeEach` hooks:** setup and teardown live next to each other (`await use(...)`), tests only request what they need, and cleanup runs even when a test fails.
- **Unique test data:** timestamped names and far-future dates keep tests independent on a shared public server.
- **Clients return the raw response:** tests assert on status and body themselves, so assertions stay visible in the test and not buried in helpers.
- **Schemas in their own folder:** one schema is reused across several tests.

## Bugs found

The Restful-Booker playground API contains intentional bugs. Findings from this suite:

1. **`GET /booking?checkin=` excludes the exact date.**
   - Expected: bookings with a checkin on or after the given date are returned.
   - Actual: the filter behaves as strictly greater than. A booking with checkin `2030-01-10` is returned for `checkin=2030-01-09` but not for `checkin=2030-01-10`.
   - Tracked by the `KNOWN BUG` test using `test.fail`, which turns into a failure when the API is fixed.
2. **`GET /booking?checkout=` does not appear to filter.** A query for one checkout date returned thousands of bookings. No assertion is written for this because the behavior is unclear.
3. **Creating a booking without a required field returns a server error** instead of a validation error.

## CI

The workflow in `.github/workflows/api-tests.yml`:

- runs on push to `main`, on pull requests, manually, and nightly
- installs dependencies with `npm ci`
- runs the full suite
- uploads the Playwright HTML report as a build artifact (always, even on failure)

## Possible next steps

- Generate schemas from an OpenAPI spec
- Add a custom `toMatchSchema` matcher
- Add retry and rate-limit handling for the shared public server
- Add a Jenkins pipeline
