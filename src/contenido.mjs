// Junta las plantillas de src/paginas con lo que se rellena en el editor (src/datos). Solo se usa al montar.
import { readFileSync, existsSync } from 'node:fs';
import { esc } from './motor.js';
import { parrafos } from './noticias.js';

const PUB = 'src/publico';
const avisar = (t) => console.log(`::warning::${t}`);

// Ancho y alto de un JPG, PNG o WebP leyendo su cabecera
function medidas(b) {
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString('latin1', 8, 12) === 'WEBP') {
    const t = b.toString('latin1', 12, 16);
    if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
    return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  }
  for (let i = 2; i < b.length - 9;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    if (m === 0xff || m === 0x01 || (m >= 0xd0 && m <= 0xd9)) { i += m === 0xff ? 1 : 2; continue; }
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error('no es una foto JPG, PNG o WebP');
}

// De cada foto: la grande, la pequeña (si existe) y su forma. null si no hay foto o el archivo no está.
const vistas = new Map();
export function imagen(ruta) {
  ruta = String(ruta ?? '').trim();
  if (!ruta) return null;
  if (vistas.has(ruta)) return vistas.get(ruta);
  const raiz = ruta.replace(/(-(700|1500))?\.\w+$/, ''), hay = (r) => existsSync(PUB + r);
  const grande = hay(`${raiz}-1500.webp`) ? `${raiz}-1500.webp` : ruta;
  let info = null;
  try {
    const [ancho, alto] = medidas(readFileSync(PUB + grande));
    info = { grande: encodeURI(grande), mini: encodeURI(hay(`${raiz}-700.webp`) ? `${raiz}-700.webp` : grande), ancho, forma: Number((ancho / alto).toFixed(3)) };
  } catch (e) {
    avisar(`No se puede usar la foto ${ruta}: ${e.message}`);
  }
  vistas.set(ruta, info);
  return info;
}

const ALTURA = { arriba: 0, 'casi-arriba': 25, centro: 50, 'casi-abajo': 75, abajo: 100 };
const posicion = (f) => `50% ${ALTURA[f?.encuadre] ?? 50}%`;
const credito = (nombre, clase = '') => (nombre ? `<span class="credito${clase}">Foto: ${texto(nombre)}</span>` : '');
// Las llaves dobles tienen significado en las plantillas: se desactivan si alguien las escribe en un texto
const texto = (t) => esc(t).trim().replace(/\{\{/g, '&#123;&#123;').replace(/\r/g, '').replace(/\n\s*\n/g, '<br><br>').replace(/\n/g, '<br>');

function foto(f, ratio, redonda, vacio, autores) {
  const im = imagen(f?.foto);
  if (!im) return vacio;
  return `<div style="position: relative; overflow: hidden; width: 100%; aspect-ratio: ${ratio}${redonda ? '; border-radius: 8px' : ''}"><img src="${im.mini}" srcset="${im.mini} 700w, ${im.grande} ${Math.max(im.ancho, 701)}w" sizes="(max-width: 700px) 100vw, 560px" alt="${autores.get(im.grande)?.texto ?? ''}" loading="lazy" style="display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${posicion(f)}">${credito(f.autor || autores.get(im.grande)?.autor)}</div>`;
}

// [[campo]] → su texto. <lista de="x"> repite lo de dentro por cada elemento; ahí [[.campo]] es del elemento y [[.]] el elemento entero.
export function rellenar(html, datos, autores) {
  const poner = (trozo, d, punto) => trozo
    .replace(new RegExp(`<foto de="${punto}(\\w+)" ratio="([^"]+)"( redonda)?>([\\s\\S]*?)</foto>`, 'g'), (_, k, r, red, vacio) => foto(d?.[k], r, red, vacio, autores))
    .replace(new RegExp(`"\\[\\[${punto}(\\w+)\\]\\]"`, 'g'), (_, k) => `"${texto(d?.[k]) || '#'}"`)
    .replace(new RegExp(`\\[\\[${punto}(\\w+)\\]\\]`, 'g'), (_, k) => texto(d?.[k]));
  const listas = html.replace(/<lista de="(\w+)">([\s\S]*?)<\/lista>/g, (_, k, trozo) => [datos[k] ?? []].flat().filter((x) => x && (typeof x !== 'string' || x.trim())).map((x) => (typeof x === 'object'
    ? poner(trozo, x, '\\.')
    : trozo.replace('[[.]]', () => (/^\s*\*/.test(x) ? `<strong>${texto(x.replace(/^\s*\*\s*/, ''))}</strong>` : texto(x))))).join('\n'));
  return poner(listas, datos, '').replace(/<largo de="(\w+)"><\/largo>/g, (_, k) => parrafos(String(datos[k] ?? '')));
}

// ── Páginas de lectura: índice, apartados con su foto, notas y autor ──
const GRUPOS = [
  ['Señas de identidad', [['identidad', 'Señas de identidad y misión'], ['asociacion-publica-de-fieles', 'Asociación pública de fieles'], ['antecedentes-fundacionales', 'Antecedentes fundacionales'], ['historia', 'Historia de la Cofradía'], ['habito', 'El hábito penitencial y la medalla'], ['atributos', 'Los atributos procesionales']]],
  ['Sagrados Titulares', [['culto-a-las-imagenes', 'El culto a las imágenes titulares'], ['jesus-de-la-humillacion', 'Jesús de la Humillación'], ['maria-santisima-de-la-amargura', 'María Santísima de la Amargura'], ['san-felipe-y-santiago-el-menor', 'San Felipe y Santiago el Menor'], ['otras-imagenes', 'Nuestras otras imágenes'], ['camareras-y-mayordomos', 'Camareras y Mayordomos']]],
  ['Cofradía todo el año', [['fiesta-titular', 'Fiesta titular de la Cofradía'], ['corazon-del-ano-cofrade', 'Semana Santa, corazón del año cofrade'], ['procesion-del-via-crucis', 'Procesión del Vía Crucis'], ['procesion-de-la-amargura', 'Procesión de la Amargura'], ['procesion-del-santo-entierro', 'Procesión del Santo Entierro'], ['obra-social', 'La Obra Social'], ['todo-el-ano', 'Cofradía todo el año']]],
  ['Parroquia de San Felipe', [['parroquia', 'Nuestra comunidad parroquial'], ['siglos-de-tradicion-arte-y-fe', 'Siglos de tradición, arte y fe'], ['fachada-y-exterior', 'La fachada y el exterior'], ['altar-retablo-mayor', 'El altar-retablo mayor'], ['nave-central-y-apostolado', 'La nave central y el apostolado'], ['santisimo-ecce-homo', 'El Santísimo Ecce Homo'], ['capillas-y-altares-menores', 'Las capillas y altares menores']]],
];

export function articulo(id, d, autores) {
  const lista = (d.apartados ?? []).filter((a) => a && (a.titulo || a.texto)).map((a) => ({ ...a, anio: String(a.anio ?? '').trim() }));
  const hayNotas = Boolean(String(d.notas ?? '').trim()), anios = lista.some((a) => a.anio);
  // La foto sale entera, sin recortar: las verticales al lado del texto y las apaisadas a lo ancho
  const figura = (f) => {
    const im = imagen(f?.foto);
    if (!im) return '';
    const de = autores.get(im.grande), autor = f.autor || de?.autor;
    return `<figure class="${im.forma < 1 ? 'alta' : 'ancha'}"><a href="${im.grande}"><img src="${im.mini}" srcset="${im.mini} 700w, ${im.grande} ${Math.max(im.ancho, 701)}w" sizes="(max-width: 700px) 100vw, ${im.forma < 1 ? 320 : 720}px" alt="${de?.texto ?? ''}" loading="lazy" style="aspect-ratio: ${im.forma}"></a><figcaption>${autor ? `Foto: ${texto(autor)}` : ''}</figcaption></figure>`;
  };
  const clave = (a, i) => (a.anio ? `a${a.anio}` : `apartado-${i + 1}`);
  const conIndice = lista.filter((a) => a.anio || a.titulo).length > 1;
  const indice = lista.map((a, i) => (a.anio || a.titulo) && `<li><a href="#${clave(a, i)}"${a.anio ? ` title="${texto(a.titulo)}"` : ''}>${texto(a.anio || a.titulo)}</a></li>`).filter(Boolean).join('') + (hayNotas ? '<li><a href="#notas">Notas de referencia</a></li>' : '');
  const apartado = (a, i) => `<section class="bloque${a.anio || a.titulo ? '' : ' sigue'}" id="${clave(a, i)}">${a.anio ? `<div class="anio">${texto(a.anio)}</div>` : ''}${a.titulo ? `<h2>${texto(a.titulo)}</h2>` : ''}${figura(a.foto)}${parrafos(String(a.texto ?? ''), hayNotas)}</section>`;
  // Una nota puede tener varios párrafos: los que no empiezan por [número] siguen a la anterior
  const notas = hayNotas ? `<section class="bloque notas" id="notas"><h2>Notas de referencia</h2>${parrafos(d.notas).replace(/<p style="margin: 0">\[(\d+)\]/g, '<p style="margin: 0" id="nota-$1">[$1]')}</section>` : '';
  const licencia = 'https://creativecommons.org/licenses/by-nc/3.0/es/';
  const creditos = parrafos(String(d.creditos ?? '')).replace(/Licencia Creative Commons Reconocimiento-NoComercial 3\.0 España/, (t) => `<a href="${licencia}" target="_blank" rel="noopener license">${t}</a>`);
  const [grupo, paginas] = GRUPOS.find(([, p]) => p.some(([s]) => s === id));
  return `<div class="articulo${anios ? ' anios' : ''}${conIndice ? '' : ' sin-indice'}">
${conIndice ? `<nav class="indice" aria-label="En esta página"><div class="titulo">En esta página</div><ol>${indice}</ol></nav>` : ''}
<div class="prosa">
${conIndice ? `<details class="indice-movil"><summary>En esta página</summary><ol>${indice}</ol></details>` : ''}
<section class="bloque entrada">${figura(d.foto)}${parrafos(String(d.texto ?? ''), hayNotas)}</section>
${lista.map(apartado).join('\n')}
${notas}
${creditos && `<section class="bloque creditos">${creditos}</section>`}
</div>
</div>
${['parroquia', 'todo-el-ano'].includes(id) ? '' : `<section class="mas"><div><h2>${grupo}</h2><div class="tarjetas">${paginas.filter(([s]) => s !== id).map(([s, t]) => `<a href="/${s}/">${t}</a>`).join('')}${grupo === 'Señas de identidad' ? '<a href="/documentos/estatutos-y-reglamento.pdf">Estatutos y Reglamento (PDF)</a>' : ''}</div></div></section>`}`;
}

// Foto de fondo de la portada: una para el ordenador y otra, si se quiere, para el móvil
export function portada({ portada: a, portada_movil: b }, autores) {
  const ia = imagen(a?.foto) ?? imagen(b?.foto), ib = imagen(b?.foto) ?? ia;
  if (!ia) return '';
  const fa = imagen(a?.foto) ? a : b, fb = imagen(b?.foto) ? b : a;
  const quien = (f, im) => f.autor || autores.get(im.grande)?.autor;
  return `<picture class="fondo" style="--ancho: ${posicion(fa)}; --movil: ${posicion(fb)}"><source media="(max-width: 760px)" srcset="${ib.grande}"><img src="${ia.grande}" alt="" fetchpriority="high"></picture>
${credito(quien(fa, ia), ' solo-ordenador')}${credito(quien(fb, ib), ' solo-telefono')}`;
}

export function tira(fotos) {
  if (!fotos.length) return '';
  return `<div class="tira" tabindex="0" role="group" aria-label="Fotos. Desliza para ver más">${fotos.map((f) => `<figure><a href="${f.grande}"><img src="${f.mini}" alt="${texto(f.texto)}" loading="lazy" style="aspect-ratio: ${f.forma}"></a><figcaption>Foto: ${texto(f.autor)}</figcaption></figure>`).join('')}</div>`;
}
