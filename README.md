# Escribanía Delavault Rocco

Sitio estático con Vite. Única dependencia de ejecución: Lenis (scroll suave).

```bash
npm install
npm run dev      # desarrollo
npm run build    # genera dist/, listo para subir a cualquier hosting
```

| Qué cambiar | Archivo |
|---|---|
| WhatsApp del formulario, horario y feriados | `src/datos.js` |
| Textos, dirección, teléfonos y correo | `index.html` (los datos de contacto se repiten, incluido el bloque JSON-LD) |
| Colores y tipografías | variables al inicio de `src/estilos/sitio.css` |
| Fotos | `public/palacio-municipal.webp` (portada), `public/palacio-municipal-celular.webp` (portada en el celular) y `public/protocolos.webp` |

Al publicar, poner la URL completa del dominio en `og:image` (`index.html`).

La foto de portada es de Danielsantiago9128 en [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Palacio_Municipal_de_La_Plata_11..JPG), licencia [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.es), convertida a WebP. El crédito al pie de la página es obligatorio mientras se use.
