# Pixel Pro

Sitio corporativo estático de Pixel Pro, construido con Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion y Lucide React. Se publica en GitHub Pages mediante GitHub Actions.

## Requisitos

- Node.js 20.9 o posterior.
- npm.

## Ejecución local

```bash
npm ci
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Comandos

- `npm run dev`: inicia el servidor local de desarrollo.
- `npm run typecheck`: comprueba los tipos TypeScript.
- `npm run build`: genera la web estática en `out/`.

## Publicar en GitHub Pages

1. Crea un repositorio público llamado **`pixelprocl.github.io`** en la cuenta `pixelprocl`.
2. Sube el contenido de este proyecto a la rama `main`, incluyendo `package-lock.json`.
3. En el repositorio, ve a **Settings → Pages → Build and deployment** y selecciona **GitHub Actions** como fuente.
4. El workflow `.github/workflows/deploy.yml` compila y publica el sitio después de cada push a `main`. También se puede iniciar manualmente desde la pestaña **Actions**.
5. La dirección del sitio será [https://pixelprocl.github.io](https://pixelprocl.github.io). No se requiere dominio externo ni configuración DNS.

## Contenido y datos de contacto

- Servicios, preguntas frecuentes y proyectos: `src/data/site-content.ts`.
- Imágenes del portafolio: `public/images/projects/`.
- Datos públicos de contacto y URL canónica: `src/lib/config.ts`.
- Estilos y diseño responsive: `src/app/globals.css`.

El portafolio contiene tres proyectos proporcionados por Pixel Pro. Casa Agurto está indicado como proyecto en desarrollo. La sección de agendamiento comercial mantiene el precio definido de **$500.000 CLP** y su calendario es solo demostrativo: no crea ni almacena reservas.

## Demos para clientes

GitHub Pages no ofrece autenticación, backend ni almacenamiento privado. Por eso, esta alternativa no incluye un panel para subir demos: cada demo se agrega manualmente al repositorio y se publica con el sitio. `templates/demos/` contiene archivos fuente y no se publica; el sitio solo sirve los archivos que estén en `public/demos/`. Las demos no aparecen en la navegación ni en el sitemap, pero **cualquier persona que tenga el enlace puede abrirlas**. No incluyas información confidencial ni datos personales de clientes.

1. Crea una carpeta para la demo, por ejemplo `public/demos/cliente-nombre/`.
2. Copia dentro los archivos de la demo, incluyendo un `index.html` y sus recursos. Para empezar desde una página vacía, copia `templates/demos/index.html`.
3. En el HTML, cambia el título y el contenido. Mantén la etiqueta `noindex` para pedir a los buscadores que no indexen la demo; esto no es una medida de seguridad.
4. Publica los cambios en `main`. La URL será `https://pixelprocl.github.io/demos/cliente-nombre/`.
5. Envía ese enlace directamente al cliente. No hay un listado público de demos.

Para tener un panel privado real con acceso exclusivo, carga de archivos y enlaces protegidos, hay que migrar desde GitHub Pages a un servicio con backend y autenticación.

## Formulario de contacto

GitHub Pages sirve sitios estáticos y no ejecuta Route Handlers ni servicios backend de Next.js. Por eso, el formulario valida los campos en el navegador y abre WhatsApp con el texto preparado. La consulta **no se envía hasta que la persona la confirme en WhatsApp**. También se ofrece un enlace directo al correo publicado en el sitio.

## Privacidad

El formulario no almacena los datos en esta web. Al continuar, la información escrita se incorpora al mensaje de WhatsApp para que el visitante la revise y decida si desea enviarla.
