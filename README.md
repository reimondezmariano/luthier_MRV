# Web del taller de lutería

Sitio vitrina en español e inglés: inicio, proyectos (violines y restauraciones), blog y contacto.
Se publica gratis en GitHub Pages y se edita desde el navegador con Pages CMS.

## Editar contenido (sin tocar código)

1. Entrar a https://app.pagescms.org con la cuenta de GitHub que tenga acceso al repositorio.
2. Elegir el repositorio. A la izquierda aparecen:
   - **Proyectos (Español)** / **Projects (English)**
   - **Blog (Español)** / **Blog (English)**
   - **Textos de inicio (Español)** / **Home texts (English)** (título y párrafo de la portada)
   - **Datos de contacto** (nombre, email, WhatsApp)
3. Para un proyecto nuevo: crear la ficha en español y después la de inglés.
   El campo **ID compartido** tiene que ser igual en las dos (ej. `violin-marzo-2027`), así el selector de idioma las une.
4. Guardar. En 1–2 minutos la web se actualiza sola.

Las fotos se suben desde el mismo editor. Conviene que no pasen de 2–3 MB.

**Ubicación en las fotos:** la web publica copias sin datos ocultos, pero el archivo original
queda en este repositorio, que es público. Antes de sacar fotos, desactivar la ubicación en la
cámara del celular, o limpiarlas con `scripts/importar-fotos.mjs`.

## Para desarrollo

```bash
npm install
npm run dev        # http://localhost:4321
npm run build && npm test
node scripts/importar-fotos.mjs <carpeta> <slug> --recorte 0.06   # importar y achicar fotos
```

## Publicar por primera vez

1. Crear un repositorio en GitHub y subir este código a la rama `main`.
2. En el repositorio: Settings → Pages → Source: **GitHub Actions**.
3. Si el repositorio se llama `<usuario>.github.io`, la web queda en `https://<usuario>.github.io/`. Con cualquier otro nombre, en `https://<usuario>.github.io/<repositorio>/`.
