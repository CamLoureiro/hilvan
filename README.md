# Hilván

Moldes de costura a medida, generados a partir de tus medidas.

Elegís para quién es, la prenda y la tela, y Hilván dibuja el molde con margen de costura, hilo recto y piquetes, y te explica cómo coserlo. Proyecto personal y de portfolio de Camila Loureiro.

**Estado:** prototipo funcional (SCRUM-104) con la marca de Hilván y acceso con Google. Dibuja falda, remera, vestido y pantalón con trazados simplificados, e incluye la guía de telas, agujas e hilos, la guía para medir y la carga de fotos y videos con sesión iniciada (la prenda se confirma a mano: todavía no hay detección).

## Cómo funciona

- `index.html`: la página (HTML, CSS y JavaScript).
- `js/freesewing.js`: los diseños de FreeSewing empaquetados para el navegador. Se genera, no se edita a mano. La página todavía no lo usa: queda listo para cuando los moldes pasen de los trazados simplificados a FreeSewing.
- `src/freesewing.mjs`: qué diseños de FreeSewing entran en ese paquete.

La web se publica con GitHub Pages desde la rama `main`. No necesita servidor.

## Acceso con Google

Sin iniciar sesión, la web funciona en modo demo con perfiles inventados. Al acceder con Google, lee los perfiles del Google Sheet privado de medidas con permiso solo de lectura.

- La configuración está en `CONFIG`, al principio del script de `index.html`: el ID de cliente OAuth, el ID del Sheet y el nombre de la pestaña (`Medidas`). No son secretos: lo que protege las medidas es que solo las cuentas con las que se comparte el Sheet pueden leerlo.
- El cliente OAuth es del proyecto "Hilvan" en Google Cloud (Google Auth Platform), tipo "Aplicación web", con `https://camloureiro.github.io` como origen autorizado. La app está en modo Prueba: solo pueden entrar los usuarios de prueba cargados ahí.
- Para sumar a una persona: agregarla como usuaria de prueba en Google Auth Platform y compartirle el Sheet como Lector.
- Formato del Sheet: pestaña `Medidas`; en la fila 1, `Persona` y el nombre de cada medida (Altura, Busto, Cintura, Cadera, Altura de cadera, Talle, Cuello, Hombro, Brazo, Largo de manga, Tiro, Largo de pantalón); desde la fila 2, una persona por fila, en centímetros. La altura es obligatoria; las medidas vacías las estima la web.
- El permiso de Google queda en memoria mientras la pestaña está abierta y se revoca al cerrar sesión.

## Actualizar o sumar diseños de FreeSewing

Requiere Node.js.

```
npm install
npm run build
```

Para sumar un diseño, se agrega su paquete (`npm install --save-dev @freesewing/<diseño>`), se exporta en `src/freesewing.mjs` y se vuelve a correr `npm run build`.

Nota: `@freesewing/plugin-transform` y `@freesewing/config` se instalan aparte porque los paquetes de FreeSewing los usan pero no los declaran.

## Fotos y videos

Solo se pueden subir con sesión iniciada. Se preparan en el navegador y se descartan al armar el molde, salvo que se marque "Guardar en Drive".

- Fotos JPG, PNG o WebP de hasta 10 MB: se achican y se les borran los datos ocultos. Videos MP4 de hasta 30 segundos y 100 MB: se guardan como están, y pueden conservar la ubicación.
- "Guardar en Drive" pide aparte el permiso `drive.file`, que solo alcanza a lo que crea Hilván. La primera vez crea la carpeta "Prendas" en Mi unidad; después se puede mover a otra carpeta. Hilván no puede usar una carpeta "Prendas" creada a mano.
- Hace falta activar Google Drive API en el proyecto "Hilvan" de Google Cloud y sumar `drive.file` en Google Auth Platform > Acceso a los datos.

## Privacidad

Las medidas reales viven solo en un Google Sheet privado. Nunca van en este repo, en el código ni en la dirección de la página. El modo demo usa medidas inventadas.

## Créditos y licencia

Los moldes se generan con [FreeSewing](https://freesewing.org), licencia MIT (Joost De Cock y colaboradores). Hilván también usa licencia MIT: ver [LICENSE](LICENSE).
