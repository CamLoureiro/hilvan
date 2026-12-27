# Hilván

Moldes de costura a medida, generados a partir de tus medidas.

Elegís para quién es, la prenda y la tela, y Hilván dibuja el molde con margen de costura, hilo recto y piquetes, y te explica cómo coserlo. Proyecto personal y de portfolio de Camila Loureiro.

**Estado:** prototipo funcional (SCRUM-104) con la marca de Hilván y acceso con Google. Dibuja falda (con tajo opcional), remera, vestido y pantalón con trazados propios (la falda, la remera y el vestido, con el método del curso de Fragor Atelier), e incluye la guía de telas, agujas e hilos, la guía para medir y la carga de fotos y videos con sesión iniciada (la prenda se confirma a mano: todavía no hay detección).

## Cómo funciona

- `index.html`: la página (HTML, CSS y JavaScript).

La web se publica con GitHub Pages desde la rama `main`. No necesita servidor.

## Acceso con Google

Sin iniciar sesión, la web funciona en modo demo con perfiles inventados. Al acceder con Google, lee los perfiles del Google Sheet privado de medidas con permiso solo de lectura.

- La configuración está en `CONFIG`, al principio del script de `index.html`: el ID de cliente OAuth, el ID del Sheet y el nombre de la pestaña (`Medidas`). No son secretos: lo que protege las medidas es que solo las cuentas con las que se comparte el Sheet pueden leerlo.
- El cliente OAuth es del proyecto "Hilvan" en Google Cloud (Google Auth Platform), tipo "Aplicación web", con `https://camloureiro.github.io` como origen autorizado. La app está en modo Prueba: solo pueden entrar los usuarios de prueba cargados ahí.
- Para sumar a una persona: agregarla como usuaria de prueba en Google Auth Platform y compartirle el Sheet como Lector.
- Formato del Sheet: pestaña `Medidas`; en la fila 1, `Persona` y el nombre de cada medida (los nombres están en `M`, en `index.html`); desde la fila 2, una persona por fila, en centímetros. La altura es obligatoria; las medidas vacías las estima la web.
- El permiso de Google queda en memoria mientras la pestaña está abierta y se revoca al cerrar sesión.

## Revisar el código

Requiere Node.js.

```
npm install
npm run lint
```

## Fotos y videos

Solo se pueden subir con sesión iniciada. Se preparan en el navegador y se descartan al armar el molde, salvo que se marque "Guardar en Drive".

- Fotos JPG, PNG o WebP de hasta 10 MB: se achican y se les borran los datos ocultos. Videos MP4 de hasta 30 segundos y 100 MB: se guardan como están, y pueden conservar la ubicación.
- "Guardar en Drive" pide aparte el permiso `drive.file`, que solo alcanza a lo que crea Hilván. La primera vez crea la carpeta "Prendas" en Mi unidad; después se puede mover a otra carpeta. Hilván no puede usar una carpeta "Prendas" creada a mano.
- Hace falta activar Google Drive API en el proyecto "Hilvan" de Google Cloud y sumar `drive.file` en Google Auth Platform > Acceso a los datos.

## Guardar diseños

"Guardar diseño" arma un PDF en el navegador, con las medidas, las opciones elegidas, el molde y las instrucciones (materiales, orden de costura y consejos). En la falda suma las medidas para trazar el molde a mano. Es un registro del diseño: no está en escala real y no reemplaza a la impresión del molde.

- Con sesión iniciada, cada vez se elige entre descargarlo o guardarlo en la carpeta "Prendas" de Drive (mismo permiso `drive.file` que las fotos). En el modo demo solo se descarga.
- El PDF tiene medidas personales: no subirlo a este repo.

## Privacidad

Las medidas reales viven solo en un Google Sheet privado. Nunca van en este repo, en el código ni en la dirección de la página. El modo demo usa medidas inventadas.

## Créditos y licencia

Los trazados de la falda y la remera siguen el método del curso de Fragor Atelier. El material del curso no está en este repo.

Hilván usa licencia MIT: ver [LICENSE](LICENSE).
