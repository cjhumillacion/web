# Web de la Cofradía Jesús de la Humillación

Web pública, en pruebas: https://cjhumillacion.github.io/web/

- `src/paginas/`: el contenido de cada página.
- `src/cabecera.html`, `src/pie.html`: lo común a todas.
- `src/logica/`: lo que cambia (agenda, filtros, formularios).
- `src/publico/`: escudo, tipos de letra y fotos (la lista, en `src/fotos.js`).
- `docs/`: la web montada. No se edita a mano.

## Noticias y agenda, con formularios

En https://app.pagescms.org, entrando con la cuenta de GitHub. Los formularios se definen en `.pages.yml` y lo que se guarda va a `src/datos/`. Las fotos se reducen solas y se les quita la ubicación.

## Cambiar un texto desde el navegador

1. Abre el archivo en `src/paginas/` y pulsa el lápiz.
2. Cambia solo el texto, sin tocar las etiquetas `<...>`.
3. Pulsa **Commit changes**. En un par de minutos se monta y se publica sola (pestaña **Actions**).

Si trabajas en tu ordenador, también puedes montarla con `node construir.mjs`.

- `src/efectos.js`: apariciones al bajar y visor de la galería.

Este repositorio es público: aquí no van claves, PIN ni datos de hermanos.

Textos adaptados de David Beneded Blázquez, CC BY-NC 3.0 ES.
