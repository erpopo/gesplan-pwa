GESPLAN PWA — Fase 1 (lanzador instalable Android)
=================================================

Archivos listos para desplegar en GitHub Pages:
- index.html (pantalla de acceso)
- manifest.webmanifest (nombre, iconos y pantalla independiente)
- sw.js (caché SOLO de los archivos estáticos del lanzador)
- gesplan-icon-180.png, gesplan-icon-192.png y gesplan-icon-512.png

INSTALACIÓN EN GITHUB PAGES
1) Crea un repositorio nuevo, por ejemplo 'gesplan-pwa', sin README automático.
2) Sube estos seis archivos a la raíz del repositorio (NO el ZIP).
3) En Settings > Pages, Source: Deploy from a branch, Branch: main / (root); Save.
4) Abre la URL https://TU_USUARIO.github.io/gesplan-pwa/ desde Chrome Android.
5) Menú de Chrome > Instalar aplicación / Añadir a pantalla de inicio.

LIMITACIONES IMPORTANTES
- Esta es una PWA INSTALABLE DE ACCESO. No incrusta la aplicación de Apps Script:
  el botón 'Abrir GESPLAN' abre la URL /exec en el navegador.
- No resuelve por sí sola el error de acceso a Chrome Android ni convierte los
  formularios internos de Apps Script en interfaz PWA independiente.
- No ofrece trabajo offline de tickets; NO almacena fotos ni credenciales.
- No modifica el backend, Firebase, Sheets, Drive ni el modo ACTIVO.
- Para una PWA completa integrada habrá que alojar/adaptar el frontend al mismo
  origen que el manifiesto y conectar de forma segura su backend.

La aplicación real sigue siendo la publicada en Apps Script.
