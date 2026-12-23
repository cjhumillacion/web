# Web de la Cofradía Jesús de la Humillación

Web pública, en pruebas: https://cjhumillacion.github.io/web/

- `src/datos/`: los textos y las fichas.
- `src/paginas/`: la plantilla de cada página.
- `src/menu.mjs`: el menú y sus desplegables.
- `src/cabecera.html`, `src/pie.html`: lo común a todas.
- `src/logica/`: lo que cambia (agenda, filtros, formularios).
- `src/publico/`: escudo, tipos de letra y fotos.
- `docs/`: la web montada. No se edita a mano.

## Cambiar la web

En https://app.pagescms.org, entrando con la cuenta de GitHub: noticias, agenda, fotos de la galería y páginas. Al guardar, la web se monta y se publica sola en un par de minutos (pestaña **Actions**).

- Lo que se guarda va a `src/datos/`. Los formularios se definen en `.pages.yml`.
- En `src/paginas/`, `[[campo]]` es un texto del formulario y `<lista>` repite lo de dentro por cada elemento. Los botones y enlaces se cambian ahí.
- Las fotos nuevas se reducen solas y se les quita la ubicación.
- En tu ordenador, se monta con `node construir.mjs`.

Este repositorio es público: aquí no van claves, PIN ni datos de hermanos.

Los textos de «Señas de identidad», «Sagrados Titulares», «Parroquia», «Cofradía todo el año» y «Sección de Instrumentos» son los de la web anterior (solo con las erratas corregidas): David Beneded Blázquez, CC BY-NC 3.0 ES. El autor se cita al final de cada página.
