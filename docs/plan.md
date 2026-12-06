# Weather Dashboard — Project Plan

This plan was written on 2026-12-04, before any application code. It describes what the app will do and how it will be built. Sections 1–10 will not be rewritten during development: decisions that change will be appended to section 11 with the date, the change and the reason.

## 1. Initial idea

**Problem.** Weather websites are often crowded with ads, maps and dozens of measurements, while most people only need a few answers: what it is like outside now and what the next days will bring. Place names are also ambiguous. "Paris" can be the capital of France, a town in Texas or a town in Tennessee, so it is easy to read the forecast for the wrong place.

**Intended users.**
- Students and commuters who quickly check the weather for a few places they know well, such as their home town and their university town.
- People planning a trip who want a short, clear forecast for their destination.

**Goals.**
- Find a place in a few seconds.
- Make the choice between places with the same name obvious, using the region, the country and the population.
- Show a small set of useful measurements clearly, on desktop and on mobile.
- Remember favourite places and the preferred temperature unit between visits.

**Why this idea.**
- Open-Meteo needs no API key, so the repository has no secrets and the app runs right after `npm install`.
- The topic practises exactly what the lab covered: dependent requests (geocoding, then forecast), Effects with cleanup, a preferences Context, custom Hooks, routing and responsive Material UI cards.
- It is useful every day, for example in Sibiu, where the weather changes quickly.

## 2. Scope

### Must-have

- Search places by name and resolve duplicate names: every result shows its region, country and population.
- Current conditions: temperature, "feels like" temperature, wind speed and direction, precipitation and humidity.
- 7-day forecast: condition, high and low temperature, precipitation, chance of precipitation and maximum wind for each day.
- Readable labels and icons for the WMO weather codes returned by the API.
- Favourite locations, saved in `localStorage`.
- Preferred temperature unit (°C or °F), saved in `localStorage`.
- Skeleton, error with retry, empty and no-location states.
- Responsive layout, from 320 px phones to wide desktop screens.
- A useful not found page.

### Optional (if time allows)

- Theme choice in Settings: follow the system, light or dark.
- Escape clears the search field.
- Open the forecast directly when the search returns a single place.
- Browser tab title that follows the current page and place.

### Deliberately left out

- Hourly forecast and charts
- Maps
- Geolocation ("use my location")
- Air quality and weather alerts
- More than one data provider
- Accounts and syncing between devices
- Translations (the app will be in English only)
- Request caching
- Automated tests (a manual test plan is used instead, see section 9)

## 3. User journey

### J1 — Search and choose a place

1. The user opens the app on the Search page.
2. They type "Paris" in the "City or place" field and press Enter.
3. A loading skeleton appears, followed by the list of matching places.
4. Each result shows the region, the country, the population and the country code: Paris, Île-de-France Region, France; Paris, Texas, United States; Paris, Tennessee, United States, and so on.
5. The user selects Paris, France.

### J2 — Inspect the weather

1. The weather page shows the place name with its region and country.
2. A "Current conditions" card shows the temperature, the condition as text and icon, "feels like", wind, precipitation and humidity.
3. Below it, seven daily cards show the forecast for the coming week.

### J3 — Save and reopen a favourite

1. On the weather page, the user selects "Add to favourites".
2. Later, they open the Favourites page, or use the favourite shortcut on the Search page.
3. One click opens the forecast for that place without searching again.

### J4 — Change preferences

1. The user opens Settings and chooses Fahrenheit and, optionally, the dark theme.
2. Back on a weather page, the forecast reloads in °F.
3. After a page refresh, both choices are still applied.

### J5 — Recover from an error

1. The network drops while the user searches or opens a forecast.
2. The app shows a clear error message with a Retry button.
3. When the connection is back, Retry loads the data.

### J6 — Wrong address

1. The user opens an address that does not exist, such as `/unknown`, and sees a not found page with links to Search and Favourites.
2. The user opens a weather address with invalid coordinates, such as `/weather/abc/500`, and sees "This location is not valid" with a link back to Search.

## 4. Application structure

### Technology

- React 19 with Vite 8, JavaScript (JSX) and ES Modules.
- React Router 8 in Declarative Mode (`BrowserRouter`, `Routes`, `Route`, `Outlet`).
- Material UI 9 with Material Icons, Emotion and the Roboto font. Styling will use only the theme and the `sx` prop, without CSS files.
- Oxlint for linting.
- Open-Meteo as the only data source.

### Routes

| Route | Page | Responsibility |
|---|---|---|
| `/` | `HomePage` | Title, search form and results for the `?q=` query. Without a query: the no-location state and shortcuts to favourites. |
| `/weather/:latitude/:longitude` | `WeatherPage` | Validates the coordinates, requests the forecast and shows the place header, the favourite button, the current conditions card and the 7-day forecast. The query string (`name`, `region`, `country`, `countryCode`) carries the place details. |
| `/favourites` | `FavouritesPage` | Lists the saved places with open and remove actions, or an empty state. |
| `/settings` | `SettingsPage` | Temperature unit and theme mode. |
| `*` | `NotFoundPage` | Clear message with buttons to Search and Favourites. |

All routes will be nested in a layout route (`AppLayout`) with the app bar, the main navigation, the `main` area (`Outlet`) and a footer with the Open-Meteo attribution.

### Reusable components

| Component | Responsibility | Main props | Used in |
|---|---|---|---|
| `AppLayout` | Skip link, app bar, navigation, `Outlet`, footer | — | `App` (layout route) |
| `SearchForm` | Controlled input, validation, submit, Escape clears the field | `initialQuery`, `onSearch` | `HomePage` |
| `SearchResults` | Chooses what to show: skeleton, error, empty state or list | `query`, `loading`, `error`, `locations`, `onRetry` | `HomePage` |
| `LocationList` | List of places as links, with an optional remove button | `locations`, `onRemove` (optional) | `SearchResults`, `FavouritesPage` |
| `ListSkeleton` | Loading placeholder for a list | `rows` (optional) | `SearchResults` |
| `WeatherSkeleton` | Loading placeholder with the shape of the weather page | — | `WeatherPage` |
| `ErrorState` | Alert with a title, a message and a Retry button | `title`, `message`, `onRetry` (optional) | `SearchResults`, `WeatherPage` |
| `EmptyState` | Icon, title, description and optional actions | `icon`, `title`, `description`, `titleComponent`, `children` | `HomePage`, `WeatherPage`, `FavouritesPage`, `NotFoundPage`, `SearchResults` |
| `CurrentWeatherCard` | Current conditions with four metric tiles | `current`, `units` | `WeatherPage` |
| `MetricTile` | One measurement: icon, label and value | `icon`, `label`, `value` | `CurrentWeatherCard` |
| `ForecastList` | "7-day forecast" section with a responsive grid | `days`, `units` | `WeatherPage` |
| `DailyForecastCard` | One day: condition, high, low, precipitation, chance and wind | `day`, `index`, `units` | `ForecastList` |
| `WeatherIcon` | Maps a WMO code to a Material icon (day or night) | `code`, `isDay`, `sx` | Weather cards |
| `FavouriteButton` | Adds the place to favourites or removes it | `location` | `WeatherPage` |

### Shared state

| State | Where it will live | Why |
|---|---|---|
| Search field text and validation message | `useState` in `SearchForm` | Only the form needs it |
| Search query (`q`) | URL (`useSearchParams`) | Survives refresh and Back, can be shared as a link |
| Selected place | URL (`useParams` and the query string) | Survives refresh and Back, can be shared as a link |
| Request data, loading and error | `useFetch` (state plus derived values) | One hook reused for both endpoints |
| Temperature unit and favourites | `PreferencesContext` with `useLocalStorage` | Shared by several pages and kept between visits |
| Theme mode | Material UI `useColorScheme` | Saved automatically by Material UI |
| Page title | `useDocumentTitle` (Effect with cleanup) | Keeps the external `document.title` in sync |

Values that can be computed from existing state, such as `loading`, the number of favourites or the transformed forecast, will be calculated during render instead of being stored in state.

### Planned custom Hooks

- `useFetch(url)`: fetches JSON with an `AbortController` and returns `data`, `loading`, `error` and `retry`. A `null` URL means "no request", which is how the dependent request will wait for a valid place.
- `useLocalStorage(key, initialValue)`: state saved in `localStorage` and synchronised between browser tabs (the hook from the lab).
- `useDocumentTitle(title)`: sets the tab title to `<title> | Weather Dashboard` and restores the previous title on cleanup.
- `usePreferences()`: reads `PreferencesContext` and throws a clear error when used outside the provider.

### Planned folder structure

```text
Weather_Dashboard/
├── docs/
│   └── plan.md
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── openMeteo.js
│   ├── components/
│   │   ├── AppLayout.jsx
│   │   ├── CurrentWeatherCard.jsx
│   │   ├── DailyForecastCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── FavouriteButton.jsx
│   │   ├── ForecastList.jsx
│   │   ├── ListSkeleton.jsx
│   │   ├── LocationList.jsx
│   │   ├── MetricTile.jsx
│   │   ├── SearchForm.jsx
│   │   ├── SearchResults.jsx
│   │   ├── WeatherIcon.jsx
│   │   └── WeatherSkeleton.jsx
│   ├── context/
│   │   ├── PreferencesContext.js
│   │   └── PreferencesProvider.jsx
│   ├── data/
│   │   └── weatherCodes.json
│   ├── hooks/
│   │   ├── useDocumentTitle.js
│   │   ├── useFetch.js
│   │   ├── useLocalStorage.js
│   │   └── usePreferences.js
│   ├── pages/
│   │   ├── FavouritesPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── SettingsPage.jsx
│   │   └── WeatherPage.jsx
│   ├── utils/
│   │   ├── format.js
│   │   ├── location.js
│   │   └── weather.js
│   ├── App.jsx
│   ├── main.jsx
│   └── theme.js
├── .gitignore
├── .oxlintrc.json
├── index.html
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

| Folder | Contents |
|---|---|
| `src/api/` | Open-Meteo URL builders and response transforms, kept out of the components |
| `src/components/` | Reusable components |
| `src/context/` | The preferences Context and its provider |
| `src/data/` | Bundled JSON data (weather code labels) |
| `src/hooks/` | Custom Hooks |
| `src/pages/` | One component per route |
| `src/utils/` | Pure helpers for formatting, locations and weather codes |

## 5. Data model

### Location

| Field | Type | Example | Notes |
|---|---|---|---|
| `id` | string | `"45.8,24.15"` | `latitude,longitude`; the same value comes from the search results and from the URL |
| `name` | string | `"Sibiu"` | Falls back to `"Selected location"` when the URL has no name |
| `region` | string | `"Sibiu County"` | `admin1` from geocoding; `""` when missing |
| `country` | string | `"Romania"` | `""` when missing |
| `countryCode` | string | `"RO"` | `""` when missing |
| `population` | number | `134309` | `0` when missing |
| `latitude` | number | `45.8` | |
| `longitude` | number | `24.15` | |

```json
{
  "id": "45.8,24.15",
  "name": "Sibiu",
  "region": "Sibiu County",
  "country": "Romania",
  "countryCode": "RO",
  "population": 134309,
  "latitude": 45.8,
  "longitude": 24.15
}
```

### Forecast

| Field | Type | Notes |
|---|---|---|
| `units` | object | `temperature` (`"°C"` or `"°F"`), `windSpeed` (`"km/h"`), `precipitation` (`"mm"`), taken from `daily_units` in the response |
| `current` | object | `time`, `temperature`, `apparentTemperature`, `humidity`, `precipitation`, `windSpeed`, `windDirection`, `weatherCode`, `isDay` |
| `daily` | `DailyForecast[]` | 7 items, one per day, starting with today |

### DailyForecast

| Field | Type | Notes |
|---|---|---|
| `date` | string | ISO date in the place's time zone |
| `weatherCode` | number | WMO weather code |
| `temperatureMax` | number | In the preferred unit |
| `temperatureMin` | number | In the preferred unit |
| `precipitationSum` | number | Millimetres |
| `precipitationProbability` | number or `null` | Percentage; may be missing for some places |
| `windSpeedMax` | number | km/h |

```json
{
  "date": "2026-12-05",
  "weatherCode": 71,
  "temperatureMax": -2.2,
  "temperatureMin": -4.9,
  "precipitationSum": 0.5,
  "precipitationProbability": 65,
  "windSpeedMax": 2.4
}
```

### Preferences

| Field | Type | Default | Notes |
|---|---|---|---|
| `unit` | string | `"celsius"` | `"celsius"` or `"fahrenheit"` |
| `favourites` | `Location[]` | `[]` | No duplicates by `id` |

Saved in `localStorage` under `weather-dashboard:unit` and `weather-dashboard:favourites`. The theme mode is saved by Material UI under `mui-mode`.

### Relationships

- A favourite is a saved `Location`.
- A `Forecast` is requested for the coordinates of one `Location` and for the preferred `unit`. Changing either of them starts a new request.
- The weather codes in `Forecast.current` and in each `DailyForecast` are turned into labels and icons through the bundled `src/data/weatherCodes.json`.

### Validation rules

- **Search text:** trimmed, 2 to 100 characters (Open-Meteo returns nothing for fewer than 2). Invalid input shows an inline message and sends no request.
- **Coordinates from the URL:** finite numbers, latitude between -90 and 90, longitude between -180 and 180. Otherwise the page shows "This location is not valid" and sends no request.
- **Unit from storage:** any value other than `"fahrenheit"` becomes `"celsius"`.
- **Favourites from storage:** a value that is not an array becomes `[]`.
- **Adding a favourite:** a place that is already saved (same `id`) is not added again.
- **Geocoding results:** results with the same coordinates are shown only once.

## 6. Data source

The app will use two endpoints of [Open-Meteo](https://open-meteo.com). Both are free for non-commercial use and need no API key, so the project has no environment variables and no `.env` file.

### Geocoding API

Turns a place name into candidate places with coordinates.

| Parameter | Value |
|---|---|
| `name` | The search text |
| `count` | `10` |
| `language` | `en` |
| `format` | `json` |

```text
https://geocoding-api.open-meteo.com/v1/search?name=Paris&count=10&language=en&format=json
```

The response contains `results[]` with `name`, `latitude`, `longitude`, `country`, `country_code`, `admin1` and `population`. Empty fields are left out, and `results` itself is missing when nothing matches, so the app will read `data.results ?? []`. The `toLocations(data)` helper will rename the fields, fill in defaults and remove duplicates, returning `Location[]`.

### Forecast API

Returns the current conditions and the daily forecast for one pair of coordinates.

| Parameter | Value |
|---|---|
| `latitude`, `longitude` | From the selected `Location` |
| `current` | `temperature_2m`, `apparent_temperature`, `relative_humidity_2m`, `precipitation`, `weather_code`, `wind_speed_10m`, `wind_direction_10m`, `is_day` |
| `daily` | `weather_code`, `temperature_2m_max`, `temperature_2m_min`, `precipitation_sum`, `precipitation_probability_max`, `wind_speed_10m_max` |
| `timezone` | `auto` (required for daily values; times are local to the place) |
| `forecast_days` | `7` |
| `temperature_unit` | `celsius` or `fahrenheit`, from the preferences |
| `wind_speed_unit` | `kmh` |
| `precipitation_unit` | `mm` |

```text
https://api.open-meteo.com/v1/forecast?latitude=45.8&longitude=24.15&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m,wind_direction_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto&forecast_days=7&temperature_unit=celsius&wind_speed_unit=kmh&precipitation_unit=mm
```

The response contains `current` (single values), `daily` (parallel arrays that share the index of `daily.time`) and `daily_units` (unit symbols). The `toForecast(data)` helper will turn the parallel arrays into seven day objects and take the unit symbols from `daily_units`, so the symbol on screen always matches the data.

### Why the requests are dependent

The forecast endpoint needs coordinates, but users know place names. The geocoding request turns the name into candidate places. Only after the user picks one, or the search returns a single place, does the forecast request run, with the chosen coordinates and the preferred unit. In the code, `useFetch` will receive `null` until a valid place exists, so no forecast request can start too early.

### Planned request states

| State | When | What the user sees |
|---|---|---|
| Loading | A request is in progress | A skeleton with `role="status"`: a list skeleton for search, a page-shaped skeleton for the weather |
| Error | The response is not OK (for example HTTP 400 with `{ "error": true, "reason": "..." }`) or the network fails | A message and a Retry button |
| Empty | Geocoding returns no `results` | `No places found for "…"` |
| Aborted | The query, place or unit changes, or the user leaves the page before the response | Nothing: the old request is cancelled with `AbortController`, and an old response can never replace a newer one |
| Success | The data arrived | The results list or the weather cards |

### Weather codes

The WMO codes used by Open-Meteo (0, 1, 2, 3, 45, 48, 51–57, 61–67, 71–77, 80–86, 95–99) will be mapped to English labels and icon types in the bundled `src/data/weatherCodes.json`. An unknown code shows "Unknown conditions".

### Attribution

The footer will show "Weather data by Open-Meteo.com" with a link to the website. The terms of use will be checked again before the final README is written.

## 7. Interface plan

### Wireframes

```text
DESKTOP — Search with duplicate results (/?q=Paris)
+------------------------------------------------------------------------+
| (o) Weather Dashboard             [Search] [Favourites] [Settings]     |
+------------------------------------------------------------------------+
| Search the weather                                                     |
| Find a city or place, then check current conditions and 7 days.        |
| [ City or place: Paris_________________________________ ] [Search]     |
|                                                                        |
| Choose a location                                                      |
| 10 places match "Paris". Check the region and country.                 |
| +--------------------------------------------------------------------+ |
| | (pin) Paris  Ile-de-France Region, France - Pop. 2,138,551    [FR] | |
| | (pin) Paris  Texas, United States - Population 24,782         [US] | |
| | (pin) Paris  Tennessee, United States - Population 10,150     [US] | |
| | ... 7 more places                                                  | |
| +--------------------------------------------------------------------+ |
+------------------------------------------------------------------------+
|                     Weather data by Open-Meteo.com                     |
+------------------------------------------------------------------------+

DESKTOP — Weather (/weather/45.8/24.15?name=Sibiu&region=Sibiu+County&country=Romania&countryCode=RO)
+------------------------------------------------------------------------+
| (o) Weather Dashboard             [Search] [Favourites] [Settings]     |
+------------------------------------------------------------------------+
| Sibiu                                          [* Add to favourites]   |
| Sibiu County, Romania                                                  |
| +--------------------------------------------------------------------+ |
| | Current conditions            | [Feels like 3C ] [Wind 12 km/h NE] | |
| | Updated at 14:15 local time   | [Precip. 0.2 mm] [Humidity 81%   ] | |
| | (icon)  5C  Partly cloudy     |                                    | |
| +--------------------------------------------------------------------+ |
| 7-day forecast                                                         |
| [Today ][Sat 5 ][Sun 6 ][Mon 7 ][Tue 8 ][Wed 9 ][Thu 10]  7 columns    |
+------------------------------------------------------------------------+
|                     Weather data by Open-Meteo.com                     |
+------------------------------------------------------------------------+

MOBILE — Weather (375 px wide)
+------------------------------+
| (o) Weather Dashboard  Q * G |
+------------------------------+
| Sibiu                        |
| Sibiu County, Romania        |
| [* Add to favourites]        |
| +--------------------------+ |
| | Current conditions       | |
| | (icon) 5C                | |
| | Partly cloudy            | |
| | [Feels 3C ] [Wind 12 NE] | |
| | [Prec 0.2 ] [Hum 81%   ] | |
| +--------------------------+ |
| 7-day forecast               |
| [Today    ] [Sat 5    ]      |
| [Sun 6    ] [Mon 7    ]      |
| [Tue 8    ] [Wed 9    ]      |
| [Thu 10   ]                  |
+------------------------------+
Q = Search, * = Favourites, G = Settings (icons only on mobile)
```

### Responsive decisions

- Material UI breakpoints: `xs` 0 px, `sm` 600 px, `md` 900 px, `lg` 1200 px.
- Forecast grid: 2 columns on `xs`, 3 on `sm`, 4 on `md` and all 7 days in one row from `lg`.
- Current conditions card: the main temperature next to four metric tiles (2×2) on wide screens; one column on phones, with the tiles still 2×2.
- Navigation: icon and text from `sm`; icons only on phones, each with an `aria-label`.
- Search form: field and button on one row from `sm`, stacked on phones.
- No horizontal scrolling down to 320 px.

### Planned Material UI components

AppBar, Toolbar, Container, Box, Stack, Grid, Card, CardContent, Paper, Typography, TextField, Button, IconButton, Chip, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Alert, AlertTitle, Skeleton, RadioGroup, Radio, FormControl, FormLabel, FormControlLabel, Link, CssBaseline and ThemeProvider.

### Theme

The theme will define light and dark colour schemes (`colorSchemes`). By default it follows the system setting (`prefers-color-scheme`), and Settings will allow a manual choice through `useColorScheme`.

| Colour | Light | Dark |
|---|---|---|
| Background | `#f3f6fa` | `#0d1520` |
| Cards (paper) | `#ffffff` | `#152233` |
| Primary (blue) | `#0b5cad` | `#7cb8ff` |
| Accent (amber, weather icons and favourites) | `#b45309` | `#fbbf24` |

- Font: Roboto (300, 400, 500, 700).
- Headings: `h1` 2rem bold, `h2` 1.375rem, `h3` 1rem.
- Buttons without uppercase text; rounded corners of 12 px.

### UI states per page

| Page | Loading | Error | Empty | Success |
|---|---|---|---|---|
| Home without `q` | — | — | "No location selected" and favourite shortcuts | — |
| Home with `q` | List skeleton | "Search is not available right now" with Retry | `No places found for "…"` | "Choose a location" with the list; a single result opens the weather page |
| Weather | Page-shaped skeleton | "We could not load the forecast" with Retry | Invalid URL: "This location is not valid" | Place header, current card and 7 daily cards |
| Favourites | — | — | "No favourites yet" with a Search button | List with remove buttons |
| Settings | Skeleton while the theme mode is unknown | — | — | Two radio groups |
| Not found | — | — | "Page not found" with buttons | — |

## 8. Accessibility plan

### Keyboard

- Focus will move in a logical order, and the focus outline will stay visible.
- A "Skip to main content" link will be the first focusable element and will move focus to `main`.
- Enter submits the search and Escape clears it.
- Arrow keys change the options in the Settings radio groups.
- Every action will be a real button or link, never a clickable `div`.

### Labels

- The search field will have a visible label ("City or place"), not only a placeholder.
- Icon-only buttons will have an `aria-label`, including the place name where it helps (for example "Remove Sibiu from favourites").
- The navigation will be labelled `aria-label="Main navigation"`; on phones each icon link will have its own `aria-label`.
- Each radio group will have a visible `FormLabel` linked with `aria-labelledby`.

### Headings and landmarks

- Exactly one `h1` per page, `h2` for sections and `h3` for each forecast day, without skipped levels.
- Landmarks: `header` (app bar), `nav`, `main` and `footer`.

### Colour contrast

- The light and dark palettes are chosen to meet WCAG AA contrast.
- Contrast will be checked with Lighthouse in both colour schemes, with a target accessibility score of at least 95.

### Alternative text

- The app will have no content images.
- Weather icons are decorative (`aria-hidden="true"`), because the condition always appears as text next to them.
- Information will never be shown by colour alone.

### Validation and status feedback

- Validation messages will appear as text under the search field (`helperText`), not only as a red outline.
- Network errors will appear in an `Alert` with a Retry action.
- Loading states will have `role="status"` and an `aria-label`, and the number of search results will be announced with `role="status"`.

## 9. Testing plan

### Manual tests

| ID | Scenario | Expected |
|---|---|---|
| T1 | Submit an empty or 1-character search | Inline error, no request in the Network tab |
| T2 | Search "Paris" | Several results with region, country and population |
| T3 | Search a place with only one result | The weather page opens directly |
| T4 | Search "zzzz" | "No places found" message |
| T5 | Search while offline | Error with Retry; Retry works once back online |
| T6 | Open a weather page | Skeleton, then the current card and 7 daily cards |
| T7 | Switch to °F in Settings | The forecast reloads in °F and the choice survives a refresh |
| T8 | Add and remove a favourite | It appears on Favourites and Home, removal works, the list survives a refresh |
| T9 | Open `/weather/abc/500` | "This location is not valid" |
| T10 | Open `/unknown` | Not found page with working links |
| T11 | Change the search quickly several times | Only the latest results appear |
| T12 | Corrupt the values in `localStorage` | The app still works with the defaults |
| T13 | Use the keyboard only | Every action is reachable and the focus is visible |
| T14 | 375 px wide screen | No horizontal scroll, readable cards |
| T15 | Dark mode | Readable contrast everywhere |
| T16 | Add a favourite with the app open in two tabs | The favourite appears in the other tab as well |
| T17 | Reload `/weather/...` and `/favourites` in `npm run preview` | Both pages load directly |

### Logic to check separately

These pure functions will be checked with a temporary Node script (not saved in the project):

- `toLocations`: missing fields, missing `results`, duplicate coordinates.
- `toForecast`: parallel arrays mapped to seven day objects, unit symbols from `daily_units`.
- `getWeatherInfo`: known codes and an unknown code.
- `parseLocation`: valid coordinates, text instead of numbers, values out of range.
- `formatDay`: "Today" for the first day, a short date for the others.
- Fallbacks: an unknown unit becomes Celsius, favourites that are not an array become an empty list, duplicate favourites are ignored.

### Checks at every stage

- `npm run lint`: 0 errors and 0 warnings.
- `npm run build`: succeeds without warnings.
- No leftover comments or `console.log` in `src/`.
- Browser tools: Chrome DevTools device toolbar, Network throttling (Offline, Slow 4G), Application → Local Storage, Rendering → `prefers-color-scheme`, and Lighthouse for accessibility.

## 10. Task breakdown

Each stage will be developed on its own branch and merged into `main` through a pull request.

| Stage | Branch | Commits | Estimate | Description |
|---|---|---|---|---|
| 01 | `docs/project-plan` | 2 | 2.5 h | Write this plan and replace the template README |
| 02 | `chore/project-setup` | 5 | 1 h | Remove the Vite starter files, install React Router and Material UI, configure Oxlint and the Vite build, add metadata and the favicon |
| 03 | `feature/layout-and-routes` | 4 | 2 h | Theme, shared layout, five routes, placeholder pages and the not found page |
| 04 | `feature/preferences-context` | 4 | 2.5 h | `useLocalStorage`, `useDocumentTitle`, the preferences Context and the Settings page |
| 05 | `feature/open-meteo-data` | 5 | 2.5 h | `useFetch`, Open-Meteo URL builders and transforms, weather code labels and icons, formatting helpers |
| 06 | `feature/location-search` | 4 | 3 h | Search form, geocoding results with duplicate resolution, loading, error, empty and no-location states |
| 07 | `feature/current-weather` | 4 | 2.5 h | Weather page with the dependent forecast request and the current conditions card |
| 08 | `feature/daily-forecast` | 2 | 1.5 h | Seven daily forecast cards in a responsive grid |
| 09 | `feature/favourites` | 3 | 2 h | Favourite button, Favourites page and shortcuts on the Search page |
| 10 | `fix/accessibility-polish` | 1–4 | 2.5 h | Accessibility, responsive and reliability audit with fixes |
| 11 | `docs/readme` | 1–2 | 1 h | Complete README and record the development changes in this plan |
| 12 | `docs/completion-evidence` | 2–3 | 1 h | Screenshots, completion evidence and a final check on a fresh clone |
| | | | **24 h** | |

## 11. Changes during development

No changes yet. Decisions that differ from this plan will be appended below with the date, the change and the reason.

### 2026-12-05 — Stage 10: Skip invalid saved favourites
- **Planned:** Favourites from storage that are not an array become `[]`.
- **Changed to:** Each saved favourite must also have a text `id`, a text `name` and numeric coordinates; items that do not are skipped.
- **Reason:** During the audit, a corrupted item such as `null` in local storage crashed every page that reads the favourites.

### 2026-12-05 — Stage 10: Region in the remove button label
- **Planned:** Remove buttons named with the place only, for example "Remove Sibiu from favourites".
- **Changed to:** The label also includes the region and country, for example "Remove Paris, Texas, United States from favourites".
- **Reason:** Two saved places with the same name had identical button names, so screen reader users could not tell them apart.

### 2026-12-05 — Stage 10: No sun icon in the app bar on phones
- **Planned:** The mobile wireframe shows the sun icon next to the "Weather Dashboard" title in the app bar.
- **Changed to:** Below 600 px the decorative sun icon is hidden and the title is slightly smaller (1.125rem instead of 1.25rem).
- **Reason:** On a 320 px screen the title did not fit next to the three navigation icons and wrapped onto two lines.

### 2026-12-06 — After stage 12: Coloured weather icons and a more polished theme
- **Planned:** Weather icons use the amber accent, like the favourites (section 7, Theme), and the cards keep the default Material UI look.
- **Changed to:**
  - every weather type has its own icon colour: amber sun, indigo moon, grey clouds and fog, blue drizzle and rain, cyan snow and violet thunderstorms;
  - fog and clear nights use clearer icons;
  - the theme adds a gradient to the light app bar, bordered cards with a soft shadow and flat buttons;
  - the current conditions card has a light primary tint, today's forecast card has a primary outline and the search form sits on a card;
  - metric and empty state icons sit on tinted backgrounds;
  - the dark error colour is lighter, so validation messages on the search card keep enough contrast.
- **Reason:** Requested by Dragoș after the final review: with every icon in amber the conditions were hard to tell apart at a glance, and the interface looked too plain.

## 12. Completion evidence

### Screenshots

The screenshots were taken on 2026-12-06 with live Open-Meteo data, on a fresh clone of `main`: desktop at 1440 × 900 and mobile at 375 × 812.

| Desktop | Mobile |
|---|---|
| <img src="screenshots/desktop-search.png" alt="Search results on desktop: ten places named Paris, each with its region, country, population and country code" width="560"> | <img src="screenshots/mobile-weather.png" alt="Weather on mobile: current conditions for Sibiu and daily forecast cards in two columns" width="240"> |
| <img src="screenshots/desktop-weather.png" alt="Weather on desktop: current conditions for Sibiu and the 7-day forecast in one row" width="560"> | <img src="screenshots/mobile-favourites.png" alt="Favourites on mobile: Sibiu, Paris in France and Paris in Texas with remove buttons" width="240"> |
| <img src="screenshots/desktop-weather-dark.png" alt="Weather in dark mode: the same Sibiu page with the dark colour scheme" width="560"> | |

### Plan vs final result

- **Must-have scope delivered in full:**
  - search with duplicate names resolved by region, country, population and country code;
  - current conditions (temperature, "feels like", wind speed and direction, precipitation and humidity);
  - a 7-day forecast with condition, high, low, precipitation, chance of precipitation and maximum wind, with readable labels and icons for the WMO codes;
  - favourites and the temperature unit saved in `localStorage`;
  - skeleton, error with Retry, empty and no-location states;
  - a layout that works from 320 px, and a not found page.
- **All four optional features implemented:**
  - theme choice in Settings (system, light or dark);
  - Escape clears the search field;
  - a single search result opens its forecast directly;
  - the browser tab title follows the page and the place.
- **Structure as planned:**
  - the 5 routes, the 14 reusable components, the 4 custom Hooks, `PreferencesContext` and the data model from sections 4 and 5 match the final code;
  - the folder structure also matches; the only new folder is `docs/screenshots/`.
- **Three decisions changed**, all during the stage 10 audit and recorded in section 11:
  - saved favourites are now checked item by item;
  - remove buttons include the region and country in their names;
  - the app bar hides its sun icon on phones.
- **Still out of scope:**
  - hourly forecast, maps, geolocation, air quality and alerts;
  - other data providers, accounts and translations;
  - request caching and automated tests.

  The README lists these together with the other known limitations.
- **Testing:**
  - all 17 manual tests from section 9 were run in Chrome during stages 06–10 and passed;
  - the pure helpers were checked with temporary Node scripts;
  - the browser console showed no React warnings or errors, except the network errors caused on purpose in the offline tests.
- **Accessibility:**
  - the target was a Lighthouse accessibility score of at least 95;
  - the production build scores 100 on all 8 page states in light and dark mode, on mobile and on desktop (32 runs with Lighthouse 12.8.2 on 2026-12-06). The page states are search, results, no results, weather, invalid location, favourites, settings and not found;
  - the whole app works with the keyboard only, and there is no horizontal scrolling down to 320 px.
- **Final repository check on 2026-12-06**, on a fresh clone of `main`:
  - the clone contains only project files;
  - `npm install` reported 0 vulnerabilities;
  - `npm run lint` reported 0 warnings and 0 errors;
  - `npm run build` finished without warnings;
  - the app runs with `npm run dev`;
  - `npm run preview` opens `/weather/...`, `/favourites`, `/settings` and unknown addresses directly.

### Update after the design refresh (2026-12-06)

- After the comparison above, the weather icons got their own colours and the theme became more polished (see the last entry in section 11).
- The screenshots above were retaken on the development server after this change.
- The checks were run again on the production build:
  - `npm run lint` reported 0 warnings and 0 errors, and `npm run build` finished without warnings;
  - the Lighthouse accessibility score is still 100 on all 32 runs;
  - the accessibility audit from stage 10 still passes: headings, landmarks, contrast, keyboard use, responsive layout from 320 px and offline recovery.
