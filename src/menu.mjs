// El menú de arriba, con sus desplegables, y los grupos de páginas que comparten índice. Solo se usa al montar.
const PDF = ['/documentos/estatutos-y-reglamento.pdf', 'Estatutos y Reglamento (PDF)'];

// Páginas de lectura de cada grupo: salen en el índice lateral y al final de cada una
export const GRUPOS = [
  ['Señas de identidad', [['identidad', 'Señas de identidad y misión'], ['asociacion-publica-de-fieles', 'Asociación pública de fieles'], ['antecedentes-fundacionales', 'Antecedentes fundacionales'], ['historia', 'Historia de la Cofradía'], ['habito', 'El hábito penitencial y la medalla'], ['atributos', 'Los atributos procesionales']]],
  ['Sagrados Titulares', [['culto-a-las-imagenes', 'El culto a las imágenes titulares'], ['jesus-de-la-humillacion', 'Jesús de la Humillación'], ['maria-santisima-de-la-amargura', 'María Santísima de la Amargura'], ['san-felipe-y-santiago-el-menor', 'San Felipe y Santiago el Menor'], ['otras-imagenes', 'Nuestras otras imágenes'], ['camareras-y-mayordomos', 'Camareras y Mayordomos']]],
  ['Parroquia de San Felipe', [['parroquia', 'Nuestra comunidad parroquial'], ['siglos-de-tradicion-arte-y-fe', 'Siglos de tradición, arte y fe'], ['fachada-y-exterior', 'La fachada y el exterior'], ['altar-retablo-mayor', 'El altar-retablo mayor'], ['nave-central-y-apostolado', 'La nave central y el apostolado'], ['santisimo-ecce-homo', 'El Santísimo Ecce Homo'], ['capillas-y-altares-menores', 'Las capillas y altares menores']]],
  ['Cofradía todo el año', [['todo-el-ano', 'La actividad durante todo el año'], ['fiesta-titular', 'Fiesta titular de la Cofradía'], ['corazon-del-ano-cofrade', 'Semana Santa, corazón del año cofrade'], ['procesion-del-via-crucis', 'Procesión del Vía Crucis'], ['procesion-de-la-amargura', 'Procesión de la Amargura'], ['procesion-del-santo-entierro', 'Procesión del Santo Entierro'], ['obra-social', 'La Obra Social']]],
  ['Sección de Instrumentos', [['instrumentos', 'La Sección de Instrumentos'], ['instrumentos-tradicionales', 'Los instrumentos tradicionales'], ['marchas-procesionales', 'Las marchas procesionales']]],
];
const paginas = (n, ...ids) => GRUPOS[n][1].filter(([id]) => !ids.length || ids.includes(id)).map(([id, t]) => [`/${id}/`, t]);

const MENU = [
  ['La Cofradía', '/cofradia/', [['/cofradia/', 'La Cofradía'], ...paginas(0), ['/junta-de-gobierno/', 'Junta de Gobierno'], PDF]],
  ['Titulares', '/titulares/', [['/titulares/', 'Sagrados Titulares'], ...paginas(1)]],
  ['Parroquia', '/parroquia/', paginas(2)],
  ['Semana Santa', '/semana-santa/', [['/semana-santa/', 'Días, horas y recorridos'], ...paginas(3, 'corazon-del-ano-cofrade', 'procesion-del-via-crucis', 'procesion-de-la-amargura', 'procesion-del-santo-entierro')]],
  ['Todo el año', '/todo-el-ano/', [...paginas(3, 'todo-el-ano', 'fiesta-titular', 'obra-social'), ['/agenda/', 'Agenda de actos']]],
  ['Secciones', '/secciones/', [['/secciones/', 'Las cinco secciones'], ...paginas(4), ['/hermanas-de-mantilla/', 'Hermanas de Mantilla'], ['/seccion-infantil/', 'Sección Infantil'], ['/velas/', 'Velas'], ['/atributos/', 'Atributos']]],
  ['Actualidad', '/actualidad/', [['/actualidad/', 'Noticias'], ['/agenda/', 'Agenda de actos'], ['/galeria/', 'Galería de fotos'], ['https://whatsapp.com/channel/0029VbEMh5yLSmbfnW1yOe3A', 'Canal de WhatsApp']]],
  ['Contacto', '/contacto/'],
];

// yo: dirección de la página que se está montando, para marcarla
const enlace = (yo) => ([u, t]) => `<a href="${u}"${u === yo ? ' aria-current="page"' : ''}${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const flecha = '<svg aria-hidden="true" width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="#C9A227" stroke-width="1.5"><path d="M1 1l4 4 4-4"></path></svg>';

export const menuAncho = (yo, inicio) => `<nav class="menu-ancho" aria-label="Principal">${inicio ? '' : '<a class="escudo-menu" href="/" aria-label="Inicio" title="Inicio"><img src="/escudo.png" alt=""></a>'}${MENU.map(([t, u, sub]) => `<div class="grupo${sub?.some(([s]) => s === yo) || u === yo ? ' aqui' : ''}"><a href="${u}">${t}${sub ? flecha : ''}</a>${sub ? `<div class="panel${sub.length > 7 ? ' doble' : ''}">${sub.map(enlace(yo)).join('')}</div>` : ''}</div>`).join('')}</nav>`;

export const menuMovil = (yo, inicio) => `<nav id="menu-movil" hidden class="solo-movil" aria-label="Menú móvil">${inicio ? '' : '<a href="/">Inicio</a>'}${MENU.map(([t, u, sub]) => (sub ? `<details name="menu"${sub.some(([s]) => s === yo) ? ' class="aqui"' : ''}><summary>${t}${flecha}</summary><div>${sub.map(enlace(yo)).join('')}</div></details>` : `<a href="${u}">${t}</a>`)).join('')}<a href="/hazte-hermano/" class="alta">Hazte hermano</a></nav>`;
