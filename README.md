# Hilván

Moldes de costura a medida, generados a partir de tus medidas.

Elegís para quién es, la prenda y la tela, y Hilván dibuja el molde con margen de costura, hilo recto y piquetes, y te explica cómo coserlo. Proyecto personal y de portfolio de Camila Loureiro.

**Estado:** primera versión (SCRUM-86). Muestra una falda lápiz de ejemplo con medidas inventadas.

## Cómo funciona

- `index.html`: la página (HTML, CSS y JavaScript).
- `js/freesewing.js`: los diseños de FreeSewing empaquetados para el navegador. Se genera, no se edita a mano.
- `src/freesewing.mjs`: qué diseños de FreeSewing entran en ese paquete.

La web se publica con GitHub Pages desde la rama `main`. No necesita servidor.

## Actualizar o sumar diseños de FreeSewing

Requiere Node.js.

```
npm install
npm run build
```

Para sumar un diseño, se agrega su paquete (`npm install --save-dev @freesewing/<diseño>`), se exporta en `src/freesewing.mjs` y se vuelve a correr `npm run build`.

Nota: `@freesewing/plugin-transform` y `@freesewing/config` se instalan aparte porque los paquetes de FreeSewing los usan pero no los declaran.

## Privacidad

Las medidas reales viven solo en un Google Sheet privado. Nunca van en este repo, en el código ni en la dirección de la página. El modo demo usa medidas inventadas.

## Créditos y licencia

Los moldes se generan con [FreeSewing](https://freesewing.org), licencia MIT (Joost De Cock y colaboradores). Hilván también usa licencia MIT: ver [LICENSE](LICENSE).
