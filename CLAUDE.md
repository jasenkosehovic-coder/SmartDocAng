# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

SmartDoc ("cliniva" in package.json, "angularlight" in angular.json): clinic/hospital management frontend. Angular 9 (Ivy) built on top of a purchased admin template (Cliniva). Talks to a separate REST backend (not in this repo) at `environment.API_URL` (`https://localhost:5001` in both dev and prod env files). UI language target is Bosnian (BOS); code identifiers and comments mix English and Bosnian (e.g. `daLiJeAdmin`, `odabraniJezik`, `prevod`). `TODO.txt` holds the feature/bug backlog (in Bosnian).

## Commands

- `npm start` / `ng serve` — dev server on http://localhost:4200 (hash routing: URLs look like `/#/dashboard/main`)
- `npm run build` / `ng build --prod` — output in `dist/light`
- `npm run lint` — tslint (codelyzer rules in `tslint.json`)
- `npm test` — Karma + Jasmine, all `*.spec.ts` (loaded via `require.context` in `src/test.ts`)
- Single spec: `ng test --include src/app/roomAllotment/**/*.spec.ts` (or `fdescribe`/`fit`); add `--watch=false` for a one-shot run.
- `ng e2e` — Protractor (`e2e/`)
- `npx gulp` — rebuilds vendor bundles `src/assets/js/app.min.js`, `src/assets/js/chart.min.js`, `src/assets/css/app.min.css` from node_modules (jQuery, bootstrap, moment, morris, chart.js...). Only needed when those vendor libs change; the outputs are referenced from `angular.json` `scripts`/`styles`.

Toolchain is legacy (Angular CLI 9, TypeScript 3.7, node-sass 4, tslint). node-sass 4 and Angular CLI 9 target Node 12/14; expect `npm install`/build problems on newer Node.

Specs are template-generated stubs (`should create`), not real coverage.

## Architecture

**Routing / shell.** `app-routing.module.ts`: `authentication` module is public; everything else is a child of the `''` route rendering `AppComponent` behind `AuthGuard`, each feature lazy-loaded (`loadChildren`). `AppComponent` hides header/sidebar when the URL contains `/authentication`. Sidebar menu is static config in `layout/sidebar/sidebar-items.ts` (some entries gated by `authService.daLiJeAdmin()` in the sidebar component). `HashLocationStrategy` is used.

**Auth (`core/`).** `AuthService` logs in via `POST /api/login` (Basic auth header), and the sign-in component stores the JWT plus session fields in `localStorage`: `jwt_token`, `userId`, `companyId`, `admin`, `doctor`, `tokenExpiration`. `AuthInterceptor` (in `auth.service.ts`) adds `Authorization: Bearer` and clears storage on 401. `AuthGuard` requires a non-expired token and `userId`. `DashBoardGuardService` additionally requires admin. Note `auth.service.ts` and `doctors.service.ts` import `environment.prod` directly instead of `environment`.

**Multi-tenancy.** Data is scoped by company: services read `localStorage.getItem('companyId')` and `userId` directly and append companyId to GET URLs (e.g. `/api/Rooms/{companyId}`) and set `companyId`/`creatorId`/`modifierId` on entities before POST/PUT. Follow this pattern for new endpoints.

**Feature module pattern** (template-derived, e.g. `roomAllotment/`, `room/`, `patient/`, `staff/`, `doctors/`):
- `<feature>.module.ts` + `<feature>-routing.module.ts` (child routes like `all-roomAllotment`)
- `<feature>.model.ts` — class with a constructor taking a raw object and defaulting fields
- `<feature>.service.ts` — holds `dataChange: BehaviorSubject<T[]>` populated by `getAll...()`; add/update methods stash the edited object in `dialogData` and return the HTTP observable
- `all<feature>/` list component: Material table with a custom `ExampleDataSource` (filter/sort/paginate over `dataChange`), plus `dialog/form-dialog` (add/edit, reactive form) and `dialog/delete`. After a dialog closes with success, the list component mutates `dataChange.value` locally using `service.getDialogData()` rather than refetching.
- Services for several features are provided in `AppModule` `providers`, not `providedIn: 'root'`; register new ones the same way or use `providedIn`.

**Real vs demo modules.** Backend-wired (use `environment.API_URL`): doctors, staff, patient, room, roomAllotment, departments. Still on template mock JSON from `src/assets/data/*.json`: appointment, payment, and others. Template showcase modules (`apps`, `widget`, `ui`, `forms`, `tables`, `media`, `charts`, `timeline`, `icons`, `extra-pages`) are leftover demo pages and useful as copy-paste references for Material/chart components.

`core/api.service.ts` (generic `HttpRequest` wrapper) exists but feature services use `HttpClient` directly.

**Styling.** Component styles are `.sass` (schematic default); global theme SCSS lives in `src/assets/scss/`. jQuery and vendor JS are loaded globally via `angular.json` scripts, and some components call them through `declare const` (e.g. `Waves`). Dates use Moment adapter with `en-GB` locale and UTC (`MAT_MOMENT_DATE_ADAPTER_OPTIONS`).

## Workflow

Active branch is `develop`; `main` is the PR target. Commit messages are short and often in Bosnian.
