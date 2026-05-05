# HTTP.ERRORS // anime edition

> Every HTTP status code explained through anime — because why not.

A visual reference for HTTP status codes, each paired with an anime image and a description that makes sense if you've seen too much anime.

Built with React + Vite. Dark terminal aesthetic, neon glow, scanlines.

![Header](docs/screenshot-header.png)
![Cards](docs/screenshot-cards.png)

## Features

- 40 HTTP status codes (1xx → 5xx)
- Live search — filter by code, name, or description
- Color-coded by category (blue / green / yellow / pink / red)

## Status

Work in progress. 32/40 codes have images. Still figuring out what anime scenes fit these:

| Code | Name |
|------|------|
| 201  | Created |
| 301  | Moved Permanently |
| 302  | Found |
| 401  | Unauthorized |
| 404  | Not Found |
| 409  | Conflict |
| 501  | Not Implemented |
| 504  | Gateway Timeout |

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Adding an image

1. Drop the image in `public/images/` — name it after the status code (e.g. `404.png`)
2. Update the `image` field in `src/data/httpErrors.js` from `null` to the filename

## Stack

- React 19
- Vite 8
- No dependencies beyond that
