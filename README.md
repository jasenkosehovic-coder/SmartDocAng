# SmartDoc

Clinic / hospital management web frontend built with Angular 9 and Angular Material, based on the Cliniva admin template. It consumes a separate REST API (not part of this repository).

## Features

Backend-connected modules:

- Doctors, Staff, Patients
- Departments
- Rooms and Room Allotments
- Authentication (JWT) with admin / doctor roles, data scoped per company

Modules still running on mock data (`src/assets/data/*.json`): Appointments, Payments and others. The `ui`, `forms`, `tables`, `charts`, `widget`, `media`, `timeline`, `icons`, `apps` and `extra-pages` modules are template demo pages.

The planned feature and bug list is in [TODO.txt](TODO.txt).

## Prerequisites

- Node.js 12 or 14 (Angular CLI 9 and node-sass 4 do not build on newer Node versions)
- npm
- Running SmartDoc backend API

## Setup

```bash
npm install
```

Set the backend URL in `src/environments/environment.ts` (development) and `src/environments/environment.prod.ts` (production):

```ts
export const environment = {
  production: false,
  API_URL: "https://localhost:5001"
};
```

## Development server

```bash
npm start
```

Open `http://localhost:4200/`. The app uses hash routing (e.g. `http://localhost:4200/#/dashboard/main`); unauthenticated users are redirected to `#/authentication/signin`.

## Build

```bash
npm run build          # development build
ng build --prod        # production build
```

Output goes to `dist/light`.

## Tests and linting

```bash
npm test                                              # all unit tests (Karma + Jasmine)
ng test --include src/app/room/**/*.spec.ts           # tests for one folder
npm run lint                                          # tslint
ng e2e                                                # end-to-end tests (Protractor)
```

## Vendor bundles

Global third-party scripts and styles (jQuery, Bootstrap, Moment, Morris, Chart.js, ...) are pre-bundled into `src/assets/js/app.min.js`, `src/assets/js/chart.min.js` and `src/assets/css/app.min.css`. Rebuild them after changing those dependencies:

```bash
npx gulp
```

## Project structure

```
src/app/
  core/            auth service, JWT interceptor, route guards
  layout/          header, sidebar (menu in sidebar-items.ts), page loader
  authentication/  sign in, sign up, forgot password, 404/500 pages
  shared/          shared services (language, alerts, script loader)
  <feature>/       lazy-loaded feature modules (doctors, patient, room, ...)
```

Each feature module follows the same layout: `<feature>.model.ts`, `<feature>.service.ts`, a list component with a Material table, and add/edit and delete dialogs.

## Branches

Development happens on `develop`; `main` is the release branch.
