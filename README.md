# Playwright + JavaScript API Automation Practice

Target API: https://restful-booker.herokuapp.com

## Setup
```bash
npm install
npx playwright install   # only needed if you add UI tests later
cp .env.example .env
```

## Run
```bash
npm test               # all tests
npm run test:smoke     # @smoke tests only
npm run report         # open HTML report
```

## Roadmap
- [x] Phase 1: setup + smoke test
- [x] Phase 2: CRUD tests
- [x] Phase 3: auth fixture
- [x] Phase 4: data factory + setup/teardown fixture
- [x] Phase 5: negative cases (starter set)
- [ ] Phase 6: JSON schema validation with ajv
- [ ] Phase 7: more clients, env configs, filtering tests
- [ ] Phase 8: CI pipeline (Jenkins / GitHub Actions)
