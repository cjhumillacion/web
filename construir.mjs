// Monta la web: une cabecera + página + pie y deja el resultado en docs/, que es lo que publica GitHub Pages.
// Uso: node construir.mjs   (no necesita instalar nada; en GitHub lo hace solo .github/montar.sh)
import { readFileSync as leer, writeFileSync as escribir, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { esc } from './src/motor.js';
import { imagen, rellenar, portada, tira, articulo } from './src/contenido.mjs';
import { ficha, parrafos } from './src/noticias.js';
import { menuAncho, menuMovil } from './src/menu.mjs';
import { createHash } from 'node:crypto';

// Lee las fichas que se rellenan en el editor (src/datos). Una ficha mal rellenada se salta y se avisa: no tumba la web.
function fichas(carpeta, tipos) {
  const dir = `src/datos/${carpeta}/`;
  return (existsSync(dir) ? readdirSync(dir) : []).filter((f) => f.endsWith('.json')).flatMap((f) => {
    try {
      const d = JSON.parse(leer(dir + f, 'utf8')), texto = (k) => String(d[k] ?? '').trim();
      if (d.visible === false) return [];
      if (!texto('titulo') || !/^\d{4}-\d{2}-\d{2}$/.test(texto('fecha')) || !tipos.includes(d.tipo)) throw new Error('falta el título, la fecha o el tipo');
      // La clave da nombre a la página: solo letras sin acento, números y guiones
      const clave = f.slice(0, -5).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const hora = texto('hora').replace(/^(\d):/, '0$1:');
      return [{ clave, ...Object.fromEntries(['titulo', 'fecha', 'tipo', 'resumen', 'texto', 'foto', 'fotografo', 'encuadre', 'lugar', 'nota'].map((k) => [k, texto(k)])), hora: /^\d{2}:\d{2}$/.test(hora) ? hora : '' }];
    } catch (e) {
      console.log(`::warning file=${dir}${f}::No sale en la web: ${e.message}`);
      return [];
    }
  });
}
const orden = (a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora) || a.clave.localeCompare(b.clave);
const NOTICIAS = fichas('noticias', ['cultos', 'cofradia', 'obra']).sort((a, b) => orden(b, a));
const AGENDA = fichas('agenda', ['culto', 'procesion', 'acto']).sort(orden);

// Fotos de la galería: primero las que no tienen número (las recién subidas) y luego por orden
const dirGaleria = 'src/datos/galeria/';
const GALERIA = (existsSync(dirGaleria) ? readdirSync(dirGaleria) : []).filter((f) => f.endsWith('.json')).flatMap((f) => {
  try {
    const d = JSON.parse(leer(dirGaleria + f, 'utf8')), im = d.visible === false ? null : imagen(d.foto);
    return im ? [{ archivo: f, orden: d.orden === '' ? -1 : Number(d.orden ?? -1) || 0, grande: im.grande, mini: im.mini, forma: im.forma, autor: String(d.autor ?? '').trim(), acto: d.acto, texto: String(d.texto ?? '').trim(), portada: d.portada === true }] : [];
  } catch (e) {
    console.log(`::warning file=${dirGaleria}${f}::No sale en la galería: ${e.message}`);
    return [];
  }
}).sort((a, b) => a.orden - b.orden || b.archivo.localeCompare(a.archivo));
const AUTORES = new Map(GALERIA.map((f) => [f.grande, { autor: f.autor, texto: esc(f.texto) }]));
escribir('src/datos.js', `// Generado por construir.mjs a partir de src/datos: no editar\nexport const NOTICIAS = ${JSON.stringify(NOTICIAS.map(({ texto, lugar, nota, hora, ...n }) => n))};\nexport const AGENDA = ${JSON.stringify(AGENDA.map(({ resumen, texto, foto, fotografo, encuadre, ...a }) => a))};\nexport const FOTOS = ${JSON.stringify(GALERIA.map(({ archivo, orden, portada: _, ...f }) => f))};\n`);

const PRUEBAS = true; // al estrenar: false (quita la franja dorada y deja que Google muestre la web)

const PAGINAS = {
  'inicio': ['Cofradía Jesús de la Humillación', 'Cofradía de Semana Santa de Zaragoza, fundada en 1991, con sede en la parroquia de San Felipe.'],
  'cofradia': ['La Cofradía', 'Quiénes somos y cómo se organiza la cofradía.'],
  'identidad': ['Señas de identidad y misión', 'Qué es una cofradía y qué significa formar parte de ella.'],
  'asociacion-publica-de-fieles': ['Asociación pública de fieles', 'La cofradía como asociación pública de fieles de la Iglesia.'],
  'antecedentes-fundacionales': ['Antecedentes fundacionales', 'La Real Cofradía del Rosario y la Sección de Jóvenes, origen de la cofradía.'],
  'historia': ['Historia de la Cofradía', 'La historia de la cofradía, año por año, desde su fundación.'],
  'habito': ['El hábito penitencial y la medalla', 'El hábito, la medalla y el escudo de la cofradía.'],
  'junta-de-gobierno': ['Junta de Gobierno', 'Quiénes forman la Junta de Gobierno.'],
  'titulares': ['Sagrados Titulares', 'Las imágenes titulares de la cofradía.'],
  'jesus-de-la-humillacion': ['Jesús de la Humillación', 'La imagen de Jesús de la Humillación.'],
  'maria-santisima-de-la-amargura': ['María Santísima de la Amargura', 'La imagen de María Santísima de la Amargura.'],
  'culto-a-las-imagenes': ['El culto a las sagradas imágenes', 'El sentido del culto a las imágenes en la cofradía.'],
  'san-felipe-y-santiago-el-menor': ['Los apóstoles San Felipe y Santiago el Menor', 'Los apóstoles patronos de la cofradía.'],
  'otras-imagenes': ['Nuestras otras imágenes', 'Las imágenes que acompañaron a la cofradía en sus primeros años.'],
  'camareras-y-mayordomos': ['El grupo de Camareras y Mayordomos', 'Quiénes cuidan y visten a las imágenes titulares.'],
  'parroquia': ['Parroquia de San Felipe', 'La parroquia de San Felipe y Santiago el Menor, sede de la cofradía.'],
  'siglos-de-tradicion-arte-y-fe': ['Siglos de tradición, arte y fe', 'La historia de la parroquia y de su templo.'],
  'fachada-y-exterior': ['La fachada y el exterior', 'La portada, la torre y el exterior de San Felipe.'],
  'altar-retablo-mayor': ['El altar-retablo mayor', 'El retablo mayor, el presbiterio y el coro de San Felipe.'],
  'nave-central-y-apostolado': ['La nave central y el apostolado', 'La nave y los apóstoles de José Ramírez de Arellano.'],
  'santisimo-ecce-homo': ['El Santísimo Ecce Homo', 'La imagen hallada en 1681 y su devoción.'],
  'capillas-y-altares-menores': ['Las capillas y altares menores', 'Las capillas y los retablos de San Felipe.'],
  'semana-santa': ['Semana Santa', 'Las procesiones de la cofradía en la Semana Santa de Zaragoza.'],
  'todo-el-ano': ['Todo el año', 'Los cultos y actos de la cofradía durante el año.'],
  'fiesta-titular': ['Fiesta titular de la Cofradía', 'La Fiesta Titular y la acogida de los nuevos hermanos.'],
  'corazon-del-ano-cofrade': ['Semana Santa, corazón del año cofrade', 'El sentido de la Semana Santa, día a día.'],
  'procesion-del-via-crucis': ['Procesión del Vía Crucis', 'La procesión del Domingo de Ramos.'],
  'procesion-de-la-amargura': ['Procesión de la Amargura', 'La procesión del Miércoles Santo.'],
  'procesion-del-santo-entierro': ['Procesión del Santo Entierro', 'La procesión del Viernes Santo.'],
  'obra-social': ['Obra Social', 'La Obra Social de la cofradía y cómo ayudar.'],
  'secciones': ['Secciones', 'Las cinco secciones de la cofradía.'],
  'instrumentos': ['Sección de Instrumentos', 'La Sección de Instrumentos y cómo entrar a tocar.'],
  'instrumentos-tradicionales': ['Los instrumentos tradicionales', 'El tambor, el timbal, el bombo y la corneta en la Semana Santa de Zaragoza.'],
  'marchas-procesionales': ['Las marchas procesionales', 'Las marchas que toca la Sección de Instrumentos y su historia.'],
  'hermanas-de-mantilla': ['Hermanas de Mantilla', 'La sección de Hermanas de Mantilla.'],
  'seccion-infantil': ['Sección Infantil', 'La sección de los más pequeños.'],
  'velas': ['Velas', 'La sección de Velas.'],
  'atributos': ['Los atributos procesionales', 'Las insignias y enseres que lleva la cofradía en procesión.'],
  'agenda': ['Agenda', 'Los próximos cultos, procesiones y actos públicos.'],
  'actualidad': ['Actualidad', 'Las noticias de la cofradía.'],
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

const SALIDA = 'docs/', src = (f) => leer('src/' + f, 'utf8');
rmSync(SALIDA, { recursive: true, force: true });
cpSync('src/publico', SALIDA, { recursive: true });
for (const f of ['estilos.css', 'motor.js', 'comun.js', 'efectos.js', 'noticias.js', 'datos.js']) cpSync('src/' + f, SALIDA + f);
if (existsSync('src/logica')) cpSync('src/logica', SALIDA + 'logica', { recursive: true });
escribir(SALIDA + '.nojekyll', '');
mkdirSync(SALIDA + 'vistas');

// ruta: carpeta donde queda la página. noticia: solo en las páginas de cada noticia
async function pagina(id, ruta, titulo, descripcion, noticia) {
  const inicio = id === 'inicio', base = '../'.repeat(ruta.split('/').length - 1) || './';
  // Los enlaces se escriben como /pagina/ y aquí pasan a relativos: valen en /web y en el dominio final
  const relativos = (t) => t.replace(/(href|src|srcset)="\/(?!\/)/g, `$1="${base}`).replace(/(srcset="[^"]*?, )\/(?!\/)/g, `$1${base}`);
  // Un enlace sin dirección no se enseña. Los PDF y las webs de fuera se abren siempre en otra pestaña
  const enlaces = (t) => t.replace(/<a href="#"[^>]*>[\s\S]*?<\/a>/g, '').replace(/<a (?![^>]*target=)([^>]*href="(?:https?:\/\/|[^"]*\.pdf")[^>]*)>/g, '<a $1 target="_blank" rel="noopener">');
  const datos = (que) => (existsSync(`src/datos/paginas/${que}.json`) ? JSON.parse(src(`datos/paginas/${que}.json`)) : {});
  let contenido = relativos(rellenar(src(`paginas/${id}.html`), datos(id), AUTORES).replace('<tira></tira>', () => tira(GALERIA.filter((f) => f.portada)))
    .replace('<articulo></articulo>', () => articulo(id, datos(id), AUTORES))), guion = '';
  if (noticia) contenido = new Function(`return ${compilar(contenido)}`)()({ n: ficha(noticia, base) }, null, esc).replace('<!--TEXTO-->', () => relativos(parrafos(noticia.texto || noticia.resumen)));
  if (existsSync(`src/logica/${id}.js`)) {
    const { default: Clase } = await import(`./src/logica/${id}.js`);
    const partes = contenido.split('</header>').map(compilar);
    const valores = new Clase().renderVals();
    let n = 0;
    const on = (evento) => `${evento}:${n++}`;
    contenido = partes.map((c) => `<x-vista>${new Function(`return ${c}`)()(valores, on, esc)}</x-vista>`).join('</header>');
    escribir(`${SALIDA}vistas/${id}.js`, `// Generado por construir.mjs: no editar\nexport default [\n${partes.join(',\n')}\n];\n`);
    guion = `<script type="module">import { arrancar } from '${base}motor.js?v=@@VERSION@@'; import Clase from '${base}logica/${id}.js?v=@@VERSION@@'; import vistas from '${base}vistas/${id}.js?v=@@VERSION@@'; arrancar(Clase, vistas);</script>\n`;
  }
  const nombre = inicio ? titulo : `${titulo} · Cofradía Jesús de la Humillación`;
  const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(nombre)}</title>
<meta name="description" content="${esc(descripcion)}">
${PRUEBAS ? '<meta name="robots" content="noindex, nofollow">\n' : ''}<link rel="icon" href="${base}escudo.png">
<link rel="stylesheet" href="${base}estilos.css?v=@@VERSION@@">
</head>
<body>
${PRUEBAS ? '<div class="pruebas">Web en pruebas. Los textos y las fotos no son definitivos.</div>\n' : ''}${relativos(src(inicio ? 'cabecera-inicio.html' : 'cabecera.html').replace('<portada></portada>', () => portada(datos('inicio'), AUTORES)).replace('<menu-ancho></menu-ancho>', () => menuAncho(`/${ruta}`, inicio)).replace('<menu-movil></menu-movil>', () => menuMovil(`/${ruta}`, inicio)))}
${contenido}
${relativos(rellenar(src('pie.html'), datos('pie'), AUTORES))}
${relativos(rellenar(src('dudas.html'), datos('dudas'), AUTORES))}
<div id="aviso" role="status" hidden></div>
<script src="${base}comun.js?v=@@VERSION@@" defer></script>
<script src="${base}efectos.js?v=@@VERSION@@" defer></script>
${guion}</body>
</html>
`;
  const dir = SALIDA + ruta;
  mkdirSync(dir, { recursive: true });
  escribir(dir + 'index.html', enlaces(html));
}
for (const [id, [titulo, descripcion]] of Object.entries(PAGINAS)) await pagina(id, id === 'inicio' ? '' : id + '/', titulo, descripcion);
for (const n of NOTICIAS) await pagina('noticia', `noticia/${n.clave}/`, n.titulo, n.resumen, n);
// Número de versión en estilos y programas: cambia solo cuando cambian ellos. Sin él, el navegador
// guarda los viejos unos minutos y la página nueva se ve descolocada.
const todos = readdirSync(SALIDA, { recursive: true }).map((f) => SALIDA + f).sort();
const programas = todos.filter((f) => /\.(css|js)$/.test(f));
const version = createHash('sha1').update(programas.map((f) => leer(f, 'utf8')).join('')).digest('hex').slice(0, 8);
for (const f of programas.filter((f) => f.endsWith('.js'))) escribir(f, leer(f, 'utf8').replace(/(from '\.[^']+\.js)'/g, `$1?v=${version}'`));
for (const f of todos.filter((f) => f.endsWith('.html'))) escribir(f, leer(f, 'utf8').replaceAll('@@VERSION@@', version));
console.log(`${Object.keys(PAGINAS).length} páginas y ${NOTICIAS.length} noticias en ${SALIDA}`);
