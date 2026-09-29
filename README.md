# Weather Dashboard

A city-based current-weather interface built with HTML, CSS, vanilla JavaScript, OpenWeatherMap, and a Lottie animation.

## Features

- Search for a city and display its name and country.
- Show a weather description and temperature in Celsius.
- Display request errors and clear the current search.
- Play a local Lottie weather animation.

## Run locally

1. Clone or download this repository.
2. Configure your own OpenWeatherMap API key in the `apiKey` constant in `script.js`.
3. Serve the repository with a local static server, such as VS Code Live Server.
4. Open the local address, enter a city, and click **Check**.

There is no npm build step or application backend. An internet connection is required for weather requests and the Lottie player loaded from a CDN.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Search controls and result display |
| `script.js` | OpenWeatherMap requests, Kelvin-to-Celsius conversion, and UI updates |
| `style.css` | Page styling |
| `Weather-storm.json` | Animation loaded by Lottie |

## Configuration notes

The current implementation calls OpenWeatherMap's `/data/2.5/weather` endpoint directly from the browser. A browser-side API key is visible to visitors; keep real credentials out of commits and use a backend proxy if the key must remain private.

This project displays current weather, not a multi-day forecast. API availability and valid credentials are required; no working hosted deployment is assumed.
