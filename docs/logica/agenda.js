import { Pagina } from '../motor.js';

export default class extends Pagina {
  suave = true;
  constructor() {
    super();
    this.state = { mes: 0, dia: null, filtro: 'todos', vista: 'mes', actos: this.cargar() };
  }
  // Solo actos públicos. Ensayos, horarios y Capítulo se ven en Mi Cofradía, con sesión iniciada.
  cargar() {
    const sf = 'Parroquia de San Felipe', sin = 'Hora y lugar por confirmar', hc = 'Hora por confirmar';
    return [
      ['2027-01-09', 'acto', 'Empiezan los ensayos', '', '', 'Sección de Instrumentos'],
      ['2027-01-17', 'culto', 'Misa mensual', '12:00', sf],
      ['2027-02-07', 'acto', 'Ensayo Solidario', '', 'Parque del Agua, paseo de la Noria', hc],
      ['2027-02-20', 'culto', 'Fiesta Titular', '', sf, hc],
      ['2027-02-21', 'culto', 'Misa mensual', '12:00', sf],
      ['2027-02-27', 'acto', 'Exaltación infantil', '', '', sin],
      ['2027-02-28', 'acto', 'Exaltación de adultos', '', '', sin],
      ['2027-03-21', 'procesion', 'Procesión del Vía Crucis', '19:00', 'Domingo de Ramos. Salida de San Felipe'],
      ['2027-03-24', 'procesion', 'Procesión de la Amargura', '21:30', 'Miércoles Santo. Salida de San Felipe'],
      ['2027-03-26', 'procesion', 'Procesión del Santo Entierro', '', 'Viernes Santo', hc]
    ].map(([f, tipo, titulo, ini, lugar, nota]) => ({ f, tipo, titulo, ini, lugar, hora: ini || nota }));
  }
  // Fichero .ics: lo abren Google Calendar, iPhone y Outlook. Sin hora, el acto ocupa el día entero.
  ics(actos) {
    const d = (f, h) => f.replace(/-/g, '') + 'T' + h.replace(':', '') + '00';
    const esc = (t) => t.replace(/([,;])/g, '\\$1');
    const zona = ['BEGIN:VTIMEZONE', 'TZID:Europe/Madrid',
      'BEGIN:STANDARD', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'END:STANDARD',
      'BEGIN:DAYLIGHT', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'END:DAYLIGHT', 'END:VTIMEZONE'];
    const sello = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
    const evs = actos.flatMap((a) => [
      'BEGIN:VEVENT', `UID:${a.f}-${a.tipo}@jesusdelahumillacion.com`, `DTSTAMP:${sello}`,
      a.ini ? `DTSTART;TZID=Europe/Madrid:${d(a.f, a.ini)}` : `DTSTART;VALUE=DATE:${a.f.replace(/-/g, '')}`,
      `SUMMARY:${esc(a.titulo)}`, ...(a.lugar ? [`LOCATION:${esc(a.lugar)}`] : []), 'END:VEVENT']);
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CJH//Agenda//ES', ...zona, ...evs, 'END:VCALENDAR', ''].join('\r\n');
  }
  bajar(actos, nombre) {
    const url = URL.createObjectURL(new Blob([this.ics(actos)], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  renderVals() {
    const { mes, dia, filtro, vista, actos } = this.state;
    const colores = {
      culto: 'background: #C9A227; color: #111111; border: 1px solid #C9A227',
      procesion: 'background: #111111; color: #FFFFFF; border: 1px solid #111111',
      acto: 'background: #FFFFFF; color: #111111; border: 2px solid #7A6536'
    };
    const MESES = [[2027, 0], [2027, 1], [2027, 2]];
    const mayus = (t) => t[0].toUpperCase() + t.slice(1);
    const nombreMes = ([a, m]) => mayus(new Date(a, m, 1).toLocaleDateString('es-ES', { month: 'long' })) + ' ' + a;
    const clave = ([a, m]) => `${a}-${String(m + 1).padStart(2, '0')}`;
    const visibles = actos.filter((a) => filtro === 'todos' || a.tipo === filtro);
    const fila = (a) => ({
      ...a,
      dia: String(Number(a.f.slice(8))),
      semana: new Date(a.f + 'T12:00').toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', ''),
      voz: 'Añadir a mi calendario: ' + a.titulo,
      bajar: () => this.bajar([a], `${a.f}.ics`)
    });
    const [anio, m] = MESES[mes], k = clave(MESES[mes]);
    // getDay() empieza en domingo; se desplaza para que la semana empiece en lunes
    const huecos = (new Date(anio, m, 1).getDay() + 6) % 7;
    const total = new Date(anio, m + 1, 0).getDate();
    const base = 'aspect-ratio: 1 / 1; min-height: 40px; padding: 0; border-radius: 6px; font: 500 15px Montserrat, Arial, sans-serif; ';
    const celdas = [];
    for (let i = 0; i < huecos; i++) celdas.push({ n: '', vacia: true, voz: '', elegida: false, elegir: () => {}, estilo: base + 'visibility: hidden; border: 0' });
    for (let n = 1; n <= total; n++) {
      const f = `${k}-${String(n).padStart(2, '0')}`, hay = visibles.filter((a) => a.f === f);
      celdas.push({
        n: String(n), vacia: !hay.length, elegida: dia === f,
        voz: hay.length ? `${n}: ${hay.map((a) => a.titulo).join(', ')}` : String(n),
        elegir: () => this.setState({ dia: dia === f ? null : f }),
        estilo: base + (hay.length ? colores[hay[0].tipo] + '; cursor: pointer' : 'background: none; border: 0; color: #6B6252; font-weight: 400') + (dia === f ? '; outline: 2px solid #7A6536; outline-offset: 2px' : '')
      });
    }
    let grupos;
    if (vista === 'lista') {
      grupos = MESES.map((x) => ({ titulo: nombreMes(x), esDia: false, actos: visibles.filter((a) => a.f.startsWith(clave(x))).map(fila) }));
    } else {
      const lista = visibles.filter((a) => (dia ? a.f === dia : a.f.startsWith(k)));
      const titulo = dia ? mayus(new Date(dia + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })) : 'Este mes';
      grupos = [{ titulo, esDia: !!dia, actos: lista.map(fila) }];
    }
    grupos = grupos.filter((g) => g.actos.length);
    const chip = 'display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; border-radius: 4px; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; color: #111111; ';
    const mover = (d) => () => this.setState({ mes: mes + d, dia: null });
    return {
      filtros: [['todos', 'Todo'], ['culto', 'Cultos'], ['procesion', 'Procesiones'], ['acto', 'Actos']].map(([id, texto]) => ({
        texto, activo: filtro === id,
        elegir: () => this.setState({ filtro: id, dia: null }),
        estilo: chip + (filtro === id ? 'background: #FFFFFF; border: 1px solid #111111' : 'background: none; border: 1px solid #DDD2B8'),
        muestra: colores[id] ? 'box-sizing: border-box; width: 14px; height: 14px; border-radius: 3px; ' + colores[id] : 'display: none'
      })),
      vistas: [['mes', 'Mes'], ['lista', 'Lista']].map(([id, texto]) => ({
        texto, activo: vista === id,
        elegir: () => this.setState({ vista: id, dia: null }),
        estilo: 'min-height: 44px; padding: 0 20px; border: 0; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; ' + (vista === id ? 'background: #111111; color: #FFFFFF' : 'background: none; color: #111111')
      })),
      enMes: vista === 'mes',
      tituloMes: nombreMes(MESES[mes]),
      esPrimero: mes === 0, esUltimo: mes === MESES.length - 1,
      opAnterior: mes === 0 ? 0.25 : 1, opSiguiente: mes === MESES.length - 1 ? 0.25 : 1,
      anterior: mover(-1), siguiente: mover(1),
      semana: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
      celdas, grupos,
      verMes: () => this.setState({ dia: null }),
      sinActos: !grupos.length, hayActos: grupos.length > 0,
      bajarTodos: () => this.bajar(grupos.flatMap((g) => g.actos), 'agenda-cofradia.ics')
    };
  }
}
