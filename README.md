# web-smm

Web estática hecha con [Astro](https://astro.build), servida con nginx en Docker.

## Arrancar

    docker compose up -d --build

Se abre en `http://IP-DEL-SERVIDOR:2999`. Para cambiar el puerto, edita el primer número de
`ports` en `docker-compose.yml`.

## Personalizar

- Datos que no cambian con el idioma (nombre, email, LinkedIn, GitHub): `src/data/common.ts`.
- Textos en español: `src/data/es.ts`. Textos en inglés: `src/data/en.ts` (misma estructura).
- Colores y tipografía: `src/styles/global.css`. Foto: `src/assets/retrato.jpg`.
- Botón de CV: copia el PDF a `public/` y pon su ruta en `cv` de cada idioma (por ejemplo `/cv.pdf` y `/cv-en.pdf`).

## Idiomas

La web existe en español (`/`) y en inglés (`/en/`). Al entrar por primera vez se abre el idioma del
navegador (español o inglés; cualquier otro, inglés). Si el visitante usa el selector ES / EN, se
recuerda su elección en ese navegador.

## Desarrollo local (opcional)

    npm install
    npm run dev

## Actualizar en el servidor

    git pull && docker compose up -d --build
