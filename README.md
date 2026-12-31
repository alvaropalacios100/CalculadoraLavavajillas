# Lavavajillas — PWA minimalista

Calculadora sencilla de retraso de inicio, para un ciclo de **4 horas**.

## Publicarla en GitHub Pages

1. Crea un repositorio público en GitHub.
2. Descomprime el ZIP y sube **los archivos de dentro** (index.html en la raíz del repositorio).
3. En **Settings → Pages**, elige **Deploy from a branch**, rama **main**, carpeta **/(root)** y guarda.
4. Abre la URL HTTPS de GitHub Pages cuando termine la publicación.

## Instalar como aplicación

- En Chrome Android: menú ⋮ → **Instalar aplicación** o **Añadir a pantalla de inicio**.
- Cuando el navegador ofrezca la instalación, se habilitará también el botón **Instalar aplicación** en la página.
- Después de la primera carga online, el service worker permite usarla sin conexión.

No necesita servidor, dependencias, cuentas ni claves.

## Importante: Todos los archivos están al mismo nivel

Esta versión no usa carpetas. En GitHub sube directamente, en la raíz del repositorio, `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, `logo.svg`, `icon-32.png`, `icon-192.png` e `icon-512.png`. No cambies sus nombres.

Si habías publicado la versión anterior, sustituye los archivos y vuelve a cargar la web una vez publicada; en algunos móviles puede ser necesario cerrar y abrir de nuevo la PWA para actualizar la caché.
