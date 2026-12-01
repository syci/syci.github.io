# Mario José Montes Penichet

Sitio personal estático, en español, hecho con [Astro](https://astro.build) y [Tailwind CSS](https://tailwindcss.com). Se publica en GitHub Pages: <https://syci.github.io>.

## Desarrollo local

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev
```

`npm run dev` abre el sitio en local. `npm run build` genera `dist/` y `npm run preview` sirve esa carpeta. El build no llama a GitHub: usa la caché ya guardada en el repositorio.

```bash
npm test
npm run fetch-prs
```

`npm run fetch-prs` actualiza las contribuciones a la OCA. Si existe la variable de entorno `GITHUB_TOKEN`, la usa; si no, consulta la API pública. No hace falta ningún token para desarrollar, y no hay que guardar tokens en el repositorio.

## Editar la información personal

Todo el texto personal está en un solo archivo: [`src/config.ts`](src/config.ts).

Ahí se cambian el nombre, el título, la presentación, la biografía, la foto, la trayectoria y los enlaces. Un campo vacío se muestra como pendiente.

| Campo | Qué poner |
| --- | --- |
| `intro` | Presentación breve del inicio. |
| `about` | Biografía, un párrafo por cadena. |
| `aboutLead` | Resumen opcional encima de la biografía. |
| `role`, `subtitle` | Titular y línea de localización fiscal. |
| `photoSrc` | Ruta de una imagen en `public/`, por ejemplo `/mario.webp`. |
| `photoAlt` | Texto alternativo de esa foto. |
| `email` | Correo. El enlace `mailto` va directo en el HTML. |
| `linkedin` | URL completa del perfil. |
| `xHandle` | Usuario de X, sin `@`. |
| `experience` | Trayectoria. |
| `specialties`, `facts`, `tags` | Especialidades y datos de la ficha. |
| `skills` | Aptitudes para abordar los proyectos. Título y una frase. |
| `technologies` | Tecnologías que se muestran como insignias en Skills. |

## Resúmenes de las pull requests

La sección **Contribuciones a OCA** se construye sola. En cada despliegue, el workflow busca en GitHub:

```text
author:syci org:OCA is:pr is:merged
```

Ordena los resultados por fecha de fusión, de más reciente a más antigua, y pinta una tarjeta con repositorio, título, fecha, enlace y, si existe, un resumen en castellano.

Solo se listan las pull requests con al menos un commit de `syci` (por usuario de GitHub o por el correo del autor). Además, [`src/data/oca-excludes.json`](src/data/oca-excludes.json) excluye claves concretas (`OCA/repositorio#número`), aunque el commit sea de syci. El refresco semanal aplica las mismas reglas, y el recuento de PRs y repositorios que se muestra en la página sale de esa lista ya filtrada.

Los resúmenes viven en [`src/data/pr-summaries.json`](src/data/pr-summaries.json). La clave es `OCA/repositorio#número`:

```json
{
  "OCA/l10n-spain#5395": "Explicación breve, en castellano llano."
}
```

Si una pull request no tiene entrada, la tarjeta muestra solo el título. Para añadir o corregir un resumen, edita ese JSON y no hace falta tocar el HTML.

La caché de respaldo está en [`src/data/oca-prs.json`](src/data/oca-prs.json). Si la API falla, el script la deja como está (o escribe un listado vacío si todavía no existía) y el build continúa. El workflow consulta la búsqueda y, para cada candidato, los commits del PR. No hace falta ningún secreto adicional.

El token del workflow es el `GITHUB_TOKEN` automático de GitHub Actions. No crees un secreto para esto y no lo commits.

## Activar GitHub Pages

Después de fusionar en `main`:

1. En el repositorio, abre **Settings → Pages**.
2. En **Build and deployment**, elige **Source: GitHub Actions**.

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica el sitio. Se ejecuta:

- en cada push a `main`;
- cada lunes a las 06:00 UTC, para refrescar las contribuciones;
- a mano, desde la pestaña **Actions** (`workflow_dispatch`).

Si el primer intento falla porque Pages aún no estaba activado, vuelve a lanzar el workflow desde Actions cuando el origen ya sea GitHub Actions.

## Créditos

Implementación propia. La organización de la página toma como referencia [DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) de Ryan Fitzgerald, publicado bajo licencia MIT. No se incluye su código.
