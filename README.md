# Weather Dashboard

A React dashboard where you search for a place, choose the right one among places with the same name, and check its current weather and 7-day forecast.

> Work in progress — full documentation will be added at the end of development.

## Planned features

- Search places by name and tell apart places with the same name (region, country, population)
- Current temperature, "feels like", wind, precipitation and humidity
- 7-day forecast with readable weather labels and icons
- Favourite locations and the preferred temperature unit (°C or °F), saved in the browser
- Loading skeletons, error messages with retry, and empty states
- Responsive layout with light and dark themes

## Tech stack

- [React](https://react.dev) with [Vite](https://vite.dev)
- [React Router](https://reactrouter.com)
- [Material UI](https://mui.com/material-ui/)
- [Open-Meteo](https://open-meteo.com) Geocoding and Forecast APIs (no API key needed)

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Project plan

The full plan (idea, scope, user journey, structure, data model, wireframes, accessibility and testing plans) is in [docs/plan.md](docs/plan.md).
