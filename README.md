# Saucedemo Playwright Practice (TypeScript + Page Object Model)

Practice project for https://www.saucedemo.com/ covering:
- Adding items to the cart
- Checking the cart shows the right items
- Checking out all the way to "Thank you for your order!"
- Going back from the thank you page to the products page
- One checkout validation error case

## Folder structure

```
PageObject/  -> one file per screen, holds locators + click/fill actions
DataObject/  -> plain data (usernames, product names/ids) - no Playwright code here
factories/   -> functions that build data for tests to use
tests/       -> the actual test() + expect() files
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

```bash
npm test              # runs everything, headless
npm run test:headed   # watch it run in a real browser window
npm run test:ui       # Playwright's UI mode, good for seeing each step
npm run report        # opens the html report after a run
```

## Notes for myself

- Most locators use `[data-test="..."]` because that's what Saucedemo puts
  on its buttons/inputs - right click any element -> Inspect to see it.
- `test.beforeEach` in each spec file logs in before every test, so tests
  don't depend on each other.
- `factories/` just return plain objects, nothing fancy - the point is
  tests call `getStandardUser()` instead of typing out the username and
  password every time.
