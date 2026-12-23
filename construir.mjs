// Monta la web: une cabecera + página + pie y deja el resultado en docs/, que es lo que publica GitHub Pages.
// Uso: node construir.mjs   (no necesita instalar nada)
import { readFileSync as leer, writeFileSync as escribir, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { esc } from './src/motor.js';
import { FOTOS, OTRAS } from './src/fotos.js';

const PRUEBAS = true; // al estrenar: false (quita la franja dorada y deja que Google muestre la web)

const PAGINAS = {
  'inicio': ['Cofradía Jesús de la Humillación', 'Cofradía de Semana Santa de Zaragoza, fundada en 1991, con sede en la parroquia de San Felipe.'],
  'cofradia': ['La Cofradía', 'Quiénes somos y cómo se organiza la cofradía.'],
  'historia': ['Historia', 'La historia de la cofradía desde su fundación.'],
  'habito': ['Hábito y emblema', 'El hábito, la medalla y el emblema de la cofradía.'],
  'junta-de-gobierno': ['Junta de Gobierno', 'Quiénes forman la Junta de Gobierno.'],
  'titulares': ['Sagrados Titulares', 'Las imágenes titulares de la cofradía.'],
  'jesus-de-la-humillacion': ['Jesús de la Humillación', 'La imagen de Jesús de la Humillación.'],
  'maria-santisima-de-la-amargura': ['María Santísima de la Amargura', 'La imagen de María Santísima de la Amargura.'],
  'parroquia': ['Parroquia de San Felipe', 'La parroquia de San Felipe y Santiago el Menor, sede de la cofradía.'],
  'semana-santa': ['Semana Santa', 'Las procesiones de la cofradía en la Semana Santa de Zaragoza.'],
  'todo-el-ano': ['Todo el año', 'Los cultos y actos de la cofradía durante el año.'],
  'obra-social': ['Obra Social', 'La Obra Social de la cofradía y cómo ayudar.'],
  'secciones': ['Secciones', 'Las cinco secciones de la cofradía.'],
  'instrumentos': ['Sección de Instrumentos', 'La Sección de Instrumentos y cómo entrar a tocar.'],
  'hermanas-de-mantilla': ['Hermanas de Mantilla', 'La sección de Hermanas de Mantilla.'],
  'seccion-infantil': ['Sección Infantil', 'La sección de los más pequeños.'],
  'velas': ['Velas', 'La sección de Velas.'],
  'atributos': ['Atributos', 'La sección de Atributos.'],
  'agenda': ['Agenda', 'Los próximos cultos, procesiones y actos públicos.'],
  'actualidad': ['Actualidad', 'Las noticias de la cofradía.'],
  'noticia': ['Noticia', 'Noticia de la cofradía.'],
  'galeria': ['Galería', 'Fotografías de las procesiones y los actos.'],
  'contacto': ['Contacto', 'Dónde está la oficina, su horario y cómo escribirnos.'],
  'aviso-legal': ['Aviso legal', 'Aviso legal, protección de datos y cookies.'],
  'hazte-hermano': ['Hazte hermano', 'Cómo entrar en la cofradía y solicitud de ingreso.'],
  'solicitud': ['Solicitud de ingreso', 'Formulario para entrar en la cofradía.'],
  'mi-cofradia': ['Mi Cofradía', 'El espacio privado de los hermanos.'],
};

// Convierte las plantillas ({{dato}}, <sc-for>, <sc-if>) en una función que devuelve el HTML
function compilar(html) {
  const locales = []; // variables de los <sc-for> abiertos
  const ver = (expr) => (locales.includes(expr.split('.')[0]) ? expr : `v.${expr}`);
  const literal = (t) => t.replace(/[\\`]|\$\{/g, '\\$&');
  let codigo = '';
  for (const trozo of html.split(/(<\/?sc-(?:for|if)[^>]*>)/)) {
    let m;
    if ((m = trozo.match(/^<sc-for list="\{\{(.+?)\}\}" as="(\w+)"/))) { codigo += `\${${ver(m[1])}.map((${m[2]}) => \``; locales.push(m[2]); }
    else if (trozo === '</sc-for>') { codigo += "`).join('')}"; locales.pop(); }
    // La etiqueta <x-si> queda siempre, vacía o llena, para que lo de alrededor no cambie de sitio
    else if ((m = trozo.match(/^<sc-if value="\{\{(.+?)\}\}"/))) codigo += `<x-si>\${${ver(m[1])} ? \``;
    else if (trozo === '</sc-if>') codigo += "` : ''}</x-si>";
    else codigo += trozo.split(/( on[A-Z]\w+="\{\{.+?\}\}"| (?:checked|disabled|required)="\{\{.+?\}\}"|\{\{.+?\}\})/).map((p) => {
      let q;
      if ((q = p.match(/^ on(\w+)="\{\{(.+?)\}\}"$/))) return ` data-on="\${on('${q[1].toLowerCase()}', ${ver(q[2])})}"`;
      if ((q = p.match(/^ (checked|disabled|required)="\{\{(.+?)\}\}"$/))) return `\${${ver(q[2])} ? ' ${q[1]}' : ''}`;
      if ((q = p.match(/^\{\{(.+?)\}\}$/))) return `\${esc(${ver(q[1])})}`;
      return literal(p);
    }).join('');
  }
  return `(v, on, esc) => \`${codigo}\``;
}

// <foto id="…" ratio="4 / 3" pos="50% 30%" redonda></foto>: pone la imagen con el nombre de su autor encima
function fotos(html) {
  return html.replace(/<foto id="([^"]+)" ratio="([^"]+)" pos="([^"]+)"( redonda)?><\/foto>/g, (_, id, ratio, pos, redonda) => {
    const f = [...FOTOS, ...OTRAS].find((x) => x.id === id);
    if (!f) throw new Error('No existe la foto ' + id);
    return `<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: ${ratio}${redonda ? '; border-radius: 8px' : ''}"><img src="/fotos/${id}-700.webp" srcset="/fotos/${id}-700.webp 700w, /fotos/${id}-1500.webp 1500w" sizes="(max-width: 700px) 100vw, 560px" alt="${esc(f.texto)}" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${pos}"><span class="credito">Foto: ${esc(f.autor)}</span></div>`;
  });
}

// <tira ids="…"></tira>: fila de fotos enteras que se desliza hacia los lados
function tiras(html) {
  return html.replace(/<tira ids="([^"]+)"><\/tira>/g, (_, ids) => `<div class="tira" tabindex="0" role="group" aria-label="Fotos. Desliza para ver más">${ids.split(' ').map((id) => {
    const f = FOTOS.find((x) => x.id === id);
    if (!f) throw new Error('No existe la foto ' + id);
    return `<figure><a href="/fotos/${id}-1500.webp"><img src="/fotos/${id}-700.webp" alt="${esc(f.texto)}" loading="lazy" style="aspect-ratio: ${f.forma}"></a><figcaption>Foto: ${esc(f.autor)}</figcaption></figure>`;
  }).join('')}</div>`);
}

const SALIDA = 'docs/', src = (f) => leer('src/' + f, 'utf8');
rmSync(SALIDA, { recursive: true, force: true });
cpSync('src/publico', SALIDA, { recursive: true });
for (const f of ['estilos.css', 'motor.js', 'comun.js', 'efectos.js', 'fotos.js']) cpSync('src/' + f, SALIDA + f);
if (existsSync('src/logica')) cpSync('src/logica', SALIDA + 'logica', { recursive: true });
escribir(SALIDA + '.nojekyll', '');
mkdirSync(SALIDA + 'vistas');

for (const [id, [titulo, descripcion]] of Object.entries(PAGINAS)) {
  const inicio = id === 'inicio', base = inicio ? './' : '../';
  // Los enlaces se escriben como /pagina/ y aquí pasan a relativos: valen en /web y en el dominio final
  const relativos = (t) => t.replace(/(href|src|srcset)="\/(?!\/)/g, `$1="${base}`).replace(/, \/fotos\//g, `, ${base}fotos/`);
  let contenido = relativos(tiras(fotos(src(`paginas/${id}.html`)))), guion = '';
  if (existsSync(`src/logica/${id}.js`)) {
    const { default: Clase } = await import(`./src/logica/${id}.js`);
    const partes = contenido.split('</header>').map(compilar);
    const valores = new Clase().renderVals();
    let n = 0;
    const on = (evento) => `${evento}:${n++}`;
    contenido = partes.map((c) => `<x-vista>${new Function(`return ${c}`)()(valores, on, esc)}</x-vista>`).join('</header>');
    escribir(`${SALIDA}vistas/${id}.js`, `// Generado por construir.mjs: no editar\nexport default [\n${partes.join(',\n')}\n];\n`);
    guion = `<script type="module">import { arrancar } from '${base}motor.js'; import Clase from '${base}logica/${id}.js'; import vistas from '${base}vistas/${id}.js'; arrancar(Clase, vistas);</script>\n`;
  }
  const nombre = inicio ? titulo : `${titulo} · Cofradía Jesús de la Humillación`;
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${nombre}</title>
<meta name="description" content="${descripcion}">
${PRUEBAS ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="icon" href="${base}escudo.png">
<link rel="stylesheet" href="${base}estilos.css">
</head>
<body>
${PRUEBAS ? '<div class="pruebas">Web en pruebas. Los textos y las fotos no son definitivos.</div>\n' : ''}${relativos(src(inicio ? 'cabecera-inicio.html' : 'cabecera.html'))}
${contenido}
${relativos(src('pie.html'))}
<div id="aviso" role="status" hidden></div>
<script src="${base}comun.js" defer></script>
<script src="${base}efectos.js" defer></script>
${guion}</body>
</html>
`;
  const dir = SALIDA + (inicio ? '' : id + '/');
  mkdirSync(dir, { recursive: true });
  escribir(dir + 'index.html', html);
}
console.log(Object.keys(PAGINAS).length + ' páginas en ' + SALIDA);
