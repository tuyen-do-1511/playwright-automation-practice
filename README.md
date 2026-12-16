# Playwright Automation Practice

Playwright + TypeScript practice for test cases TC01–TC28 (the-internet.herokuapp.com, jsbin, TodoMVC), written with the Page Object Model and fixtures.

## Setup

```bash
npm install
npx playwright install chromium
```

## Run

| Command | What it does |
|---|---|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with the browser visible |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Step through with the Playwright Inspector |
| `npm run report` | Open the last HTML report |
| `npx playwright test tests/<file>.spec.ts` | Run one spec file |

## Structure

```
pages/      Page Objects: locators + page actions (no assertions)
fixtures/   Test fixtures that create and provide Page Objects
tests/      Spec files: test steps + assertions
```

## Conventions

- Locators live only in Page Objects, declared together in one block; prefer semantic locators (`getByRole`, `getByLabel`, `getByText`).
- Page Objects contain no assertions; assertions stay in spec files.
- Specs get Page Objects through fixtures, one fixture file per page.
- Folder names are plural: `pages/`, `fixtures/`, `tests/`.
- File names: Page Objects in PascalCase with a `Page` suffix (`LoginPage.ts`); specs and fixtures in camelCase (`login.spec.ts`, `loginFixture.ts`).
- Every step and every assertion has a comment explaining its purpose and expected result.

## Progress

- [ ] TC01 Form Authentication - Login successful with valid credentials
- [ ] TC02 Form Authentication - Login fail with invalid credentials
- [ ] TC03 Checkboxes - Check to a box
- [ ] TC04 Dropdown - Select single option
- [ ] TC05 Dropdown - Select multiple options
- [ ] TC06 Hyperlink - Status codes navigation
- [ ] TC07 Upload a file
- [ ] TC08 Web Table - Validate largest due person from a table
- [ ] TC09 Drag & Drop columns
- [ ] TC10 Horizontal Slider - Set value to 3.5
- [ ] TC11 Right click - Context menu
- [ ] TC12 Download a single file
- [ ] TC13 Download multiple files
- [ ] TC14 Detect broken images
- [ ] TC15 TodoMVC - Add new todos
- [ ] TC16 TodoMVC - Mark todo as completed
- [ ] TC17 TodoMVC - Delete a todo
- [ ] TC18 TodoMVC - Edit/rename a todo
- [ ] TC19 TodoMVC - Clear completed todos
- [ ] TC20 TodoMVC - Filter All/Active/Completed
- [ ] TC21 TodoMVC - Persistence across page refresh
- [ ] TC22 TodoMVC - Toggle all
- [ ] TC23 Screenshot utilities
- [ ] TC24 Frame - Nested frames
- [ ] TC25 JavaScript Alert - Accept alert
- [ ] TC26 JavaScript Confirm - Cancel
- [ ] TC27 JavaScript Confirm - OK
- [ ] TC28 JavaScript Prompt - Enter text
