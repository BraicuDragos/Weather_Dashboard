# Weather Dashboard

A React dashboard where you search for a place, choose the right one among places with the same name, and check its current weather and 7-day forecast.

## Purpose

Most weather websites are crowded with ads, maps and dozens of measurements, while most people only want to know what it is like outside now and what the next days will bring. Place names are also ambiguous: "Paris" can be the capital of France, a town in Texas or a town in Tennessee, so it is easy to read the forecast for the wrong place.

Weather Dashboard shows a small set of useful measurements clearly and makes the choice between places with the same name obvious, using the region, the country and the population. It is meant for students and commuters who check the weather for a few places they know, and for people planning a trip.

## Main features

- **Place search** with validation: 2 to 100 characters, with the message shown as text under the field. Escape clears the field.
- **Duplicate names resolved:** every result shows its region, country, population and country code, and results with the same coordinates appear only once. When only one place matches, its forecast opens directly.
- **Current conditions:**
  - temperature, with the condition as text and as an icon coloured by weather type (a moon replaces the sun on clear nights);
  - "feels like" temperature, wind speed and direction, precipitation and humidity;
  - the time of the last update, in the place's local time.
- **7-day forecast:** condition, high and low temperature, precipitation, chance of precipitation and maximum wind for each day. The grid has 2, 3 or 4 columns depending on the screen, and all 7 days fit on one row on wide screens.
- **Favourites:**
  - add or remove a place from its weather page;
  - open or remove saved places on the Favourites page;
  - shortcut chips to saved places on the Search page.
- **Settings:** temperature unit (°C or °F; the forecast is requested again in the chosen unit) and theme (follow the system, light or dark).
- **Saved between visits:** favourites, unit and theme are kept in the browser. Favourites and the unit also update in other open tabs.
- **Clear states:**
  - loading skeletons;
  - error messages with a Retry button;
  - "No location selected", "No places found" and "No favourites yet" messages;
  - a "This location is not valid" page for bad coordinates;
  - a not found page with links to Search and Favourites.
- **Links that keep working:** the search query and the selected place are part of the address, so refresh, Back and shared links work.
- **Tab title** that follows the current page and place, for example "Sibiu | Weather Dashboard".
- **Responsive layout** from 320 px phones to wide screens, with light and dark colour schemes.

## Screenshots

| Desktop | Mobile |
|---|---|
| <img src="docs/screenshots/desktop-weather.png" alt="Weather page for Sibiu on a desktop screen: current conditions card and seven daily forecast cards in one row" width="560"> | <img src="docs/screenshots/mobile-weather.png" alt="Weather page for Sibiu on a 375 px phone: current conditions card and daily forecast cards in two columns" width="240"> |

More screenshots, including the search results, the dark theme and the Favourites page, are in [docs/plan.md](docs/plan.md#12-completion-evidence).

## Tech stack

| Technology | Version | Used for |
|---|---|---|
| React and React DOM | 19.3.1 | Components, state and Hooks |
| Vite | 8.4.1 | Development server and production build |
| @vitejs/plugin-react | 6.3.1 | JSX support and Fast Refresh in Vite |
| React Router (`react-router`) | 8.5.1 | Routing in Declarative Mode |
| Material UI (`@mui/material`) | 9.6.0 | Components, theme and responsive grid |
| Material Icons (`@mui/icons-material`) | 9.6.0 | Navigation, metric and weather icons |
| Emotion (`@emotion/react`, `@emotion/styled`) | 11.14.0 / 11.14.1 | Styling engine used by Material UI |
| Roboto (`@fontsource/roboto`) | 5.3.0 | Font, weights 300, 400, 500 and 700 |
| Oxlint | 1.96.0 | Linting, including the React Hooks rules |

The code is JavaScript (JSX) with ES modules. All styling uses the Material UI theme and the `sx` prop, without CSS files.

## Requirements

- Node.js 22.22 or newer (React Router 8 requires it)
- npm

The project was developed with Node.js 24.15.0 and npm 11.16.0.

## Setup

```bash
git clone https://github.com/BraicuDragos/Weather_Dashboard.git
cd Weather_Dashboard
npm install
npm run dev
```

Then open http://localhost:5173.

No API key or environment variables are needed.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the Vite development server (http://localhost:5173) |
| `npm run build` | Creates a production build in `dist/` |
| `npm run lint` | Runs Oxlint on the project |
| `npm run preview` | Serves the build from `dist/` locally |

## Data source

All data comes from [Open-Meteo](https://open-meteo.com), through two endpoints:

| Endpoint | Purpose | Parameters |
|---|---|---|
| [Geocoding API](https://open-meteo.com/en/docs/geocoding-api): `https://geocoding-api.open-meteo.com/v1/search` | Turns a place name into up to 10 candidate places with coordinates | `name`, `count=10`, `language=en`, `format=json` |
| [Forecast API](https://open-meteo.com/en/docs): `https://api.open-meteo.com/v1/forecast` | Current conditions and the daily forecast for the chosen coordinates | See the list below |

The Forecast API parameters are:
- `latitude` and `longitude`;
- `current`: temperature, apparent temperature, humidity, precipitation, weather code, wind speed, wind direction and day or night;
- `daily`: weather code, maximum and minimum temperature, precipitation sum, maximum chance of precipitation and maximum wind speed;
- `timezone=auto` and `forecast_days=7`;
- `temperature_unit=celsius` or `fahrenheit`, `wind_speed_unit=kmh` and `precipitation_unit=mm`.

Open-Meteo needs no API key, so the project has no environment variables and no `.env.example` file.

Terms of use:
- The free API may only be used for non-commercial purposes and has usage limits: fewer than 10,000 calls a day, 5,000 an hour and 600 a minute.
- Its data is licensed under CC BY 4.0. The geocoding locations come from GeoNames.
- The footer of every page shows the attribution link "Weather data by Open-Meteo.com".
- See the [terms](https://open-meteo.com/en/terms) and the [licence](https://open-meteo.com/en/licence).

## Project structure

```text
src/
├── api/          Open-Meteo URL builders and response transforms (toLocations, toForecast)
├── components/   Reusable components: layout, search form, lists, weather cards, loading, error and empty states
├── context/      Preferences Context (unit and favourites) and its provider
├── data/         Bundled JSON with labels and icon types for the WMO weather codes
├── hooks/        Custom Hooks: useFetch, useLocalStorage, useDocumentTitle, usePreferences
├── pages/        One component per route: Home, Weather, Favourites, Settings, Not found
├── utils/        Pure helpers for formatting, locations and weather codes
├── App.jsx       Route definitions inside the shared layout
├── main.jsx      Entry point: theme, preferences provider and router
└── theme.js      Material UI theme with light and dark colour schemes
```

Outside `src/`:
- `docs/plan.md` holds the project plan.
- `docs/screenshots/` holds the desktop and mobile screenshots.
- `public/favicon.svg` is the app icon.

## How it works

1. **Search.** The user types a place name. The form validates it and puts it in the address as `/?q=Paris`.
2. **Geocoding.** The Home page builds the Geocoding API URL and `useFetch` requests it. `toLocations` renames the fields, fills in missing values and removes places with the same coordinates.
3. **Choose.** The user picks a place from the list, using the region, country and population. If only one place matches, the app opens it directly with `navigate(..., { replace: true })`.
4. **Forecast.** The weather page reads and validates the coordinates and place details from the address:
   - the address looks like `/weather/45.8/24.15?name=Sibiu&region=Sibiu+County&country=Romania&countryCode=RO`;
   - the forecast request starts only after the coordinates are valid (`useFetch` receives `null` until then);
   - the request uses the temperature unit from `PreferencesContext`.
5. **Cards.** `toForecast` turns the parallel `daily` arrays from the response into seven day objects and takes the unit symbols from the same response. The current conditions card and the daily cards show the values, with labels and icons from `weatherCodes.json`.

Where the state lives:
- **The address** holds the search query and the selected place, so they survive a refresh and can be shared.
- **`localStorage`** holds the preferences:
  - `weather-dashboard:unit` and `weather-dashboard:favourites`, through `useLocalStorage`;
  - `mui-mode`, which Material UI uses for the theme.

  Invalid stored values fall back to the defaults.
- **Values computed during render:** loading, the number of favourites and the transformed forecast are not stored in state.

Request handling:
- Every request uses an `AbortController`.
- When the query, the place or the unit changes, or the user leaves the page, the old request is cancelled, so an old response can never replace a newer one.

## Accessibility

- **Labels:**
  - the search field has a visible label ("City or place");
  - the Settings radio groups have visible group labels;
  - icon-only buttons have an `aria-label`, for example the navigation icons on phones and "Remove Paris, Texas, United States from favourites".
- **Keyboard:**
  - a "Skip to main content" link is the first focusable element;
  - every action is a real link or button, with visible focus;
  - Enter submits the search and Escape clears it;
  - arrow keys change the Settings options.
- **Structure:**
  - one `h1` on every page, `h2` for sections and `h3` for each forecast day;
  - `header`, `nav` ("Main navigation"), `main` and `footer` landmarks.
- **Feedback:**
  - loading skeletons and the number of search results use `role="status"`;
  - validation and network errors are shown as text, not only by colour.
- **Weather icons** are hidden from screen readers, because the condition is always written next to them.
- **Contrast:** the light and dark palettes meet WCAG AA contrast.
- **Lighthouse:** the accessibility score is 100 on every page, in light and dark mode, on mobile and desktop. Checked on the production build on 2026-12-06.

## Known limitations

- No hourly forecast, maps or "use my location".
- Favourites and settings are stored only in this browser (`localStorage`), so they are not shared between devices.
- No request caching, so returning to a page requests the data again.
- The interface, search results and weather labels are in English only.
- The search shows at most 10 places.
- Open-Meteo's free API is for non-commercial use and has usage limits (see [Data source](#data-source)).
- The daily chance of precipitation may be missing for some places. The card then shows "Chance unknown".
- Saved favourites do not show the population, because the weather page address, from which they are saved, does not include it.
- The favourite shortcuts on the Search page show only the place name, so two saved places with the same name look alike there. The Favourites page also shows the region and country.
- No automated tests. A manual test plan is in [docs/plan.md](docs/plan.md#9-testing-plan).

## Planning

The full plan was written before any code and is in [docs/plan.md](docs/plan.md). It covers:
- the idea, the scope and the user journeys;
- the routes, components and data model;
- the wireframes and the accessibility and testing plans;
- the task breakdown.

Decisions that changed during development are recorded in [section 11](docs/plan.md#11-changes-during-development).
