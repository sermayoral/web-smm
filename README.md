# web-smm

A bilingual (Spanish / English) personal website for a freelance software engineer: availability,
experience, projects, education and skills on a single page. It is a static site built with
[Astro](https://astro.build) and served by nginx in Docker, with no cookies, trackers or external requests.

## Features

- Single-page, responsive layout with automatic light / dark mode and a print stylesheet.
- Spanish (`/`) and English (`/en/`) versions with a language switcher. The first visit uses the browser
  language (Spanish or English; anything else falls back to English), and a manual choice is remembered.
- Self-hosted fonts (Fraunces and Inter) and an optimized portrait (WebP, several sizes).
- Tiny Docker image: a multi-stage build and a non-root nginx with basic security headers.

## Run it

```
docker compose up -d --build
```

The site is served at `http://SERVER-IP:2999`. To use another host port, change the first number of
`ports` in `docker-compose.yml`.

### Behind a reverse proxy

Point your reverse proxy (for example Nginx Proxy Manager) to the server IP and the host port above, and let
it handle the domain and HTTPS. If the proxy itself runs in Docker, use the host IP rather than `127.0.0.1`,
or attach both containers to the same Docker network and forward to `web-smm:8080`.

### Inside an existing Compose file

If you already have a `compose.yml` in a parent folder, add a service that builds from this project:

```yaml
  web-smm:
    build: ./web-smm
    container_name: web-smm
    ports:
      - 2999:8080
    restart: unless-stopped
```

Then run `docker compose up -d --build web-smm`. In that case, do not use this project's own
`docker-compose.yml` at the same time.

## Customize

| What | Where |
| --- | --- |
| Name, email, LinkedIn and GitHub links (shared by all languages) | `src/data/common.ts` |
| Spanish texts | `src/data/es.ts` |
| English texts (same structure as `es.ts`) | `src/data/en.ts` |
| Colors, typography, layout | `src/styles/global.css` |
| Portrait | `src/assets/retrato.jpg` |

To show a CV download button, copy the PDF files into `public/` and set the `cv` field in each language file
(for example `/cv.pdf` and `/cv-en.pdf`).

To reuse this project for yourself, replace the content in `src/data/` and the portrait in `src/assets/`.

## Project structure

```
src/
├── assets/retrato.jpg        Portrait (optimized at build time)
├── components/Page.astro     The page layout, shared by both languages
├── data/                     Content: common.ts, es.ts, en.ts
├── pages/
│   ├── index.astro           Spanish version  (/)
│   ├── en/index.astro        English version  (/en/)
│   └── 404.astro
└── styles/global.css
public/                       Files served as they are (favicon, CV PDFs)
Dockerfile                    Multi-stage build: Astro, then nginx
nginx.conf                    Static serving and security headers
```

## Local development

Requires Node.js 22.23.4 or later.

```
npm install
npm run dev
```

## Update a running server

```
git pull && docker compose up -d --build
```

## License

The code is released under the [MIT License](LICENSE).

The personal content is not covered by that license: the texts in `src/data/` and the portrait in
`src/assets/` are © Sergio Mayoral Martínez, all rights reserved. If you reuse the project, replace them with your own.
