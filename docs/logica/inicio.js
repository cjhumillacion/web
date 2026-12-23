import { Pagina } from '../motor.js?v=e126b9c1';
import { NOTICIAS, AGENDA } from '../datos.js?v=e126b9c1';
import { ficha } from '../noticias.js?v=e126b9c1';

export default class extends Pagina {
  constructor() {
    super();
    this.state = {};
  }
  // Domingo de Ramos = Pascua (algoritmo de Gauss/Meeus) menos 7 días
  ramos(anio) {
    const a = anio % 19, b = Math.floor(anio / 100), c = anio % 100;
    const d = Math.floor(b / 4), e = b % 4;
    const g = Math.floor((8 * b + 13) / 25);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const n = h + l - 7 * m + 114;
    return new Date(anio, Math.floor(n / 31) - 1, (n % 31) + 1 - 7);
  }
  renderVals() {
    const ahora = new Date();
    const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    // Si el de este año ya pasó, se cuenta hasta el del siguiente
    let fecha = this.ramos(hoy.getFullYear());
    if (fecha < hoy) fecha = this.ramos(hoy.getFullYear() + 1);
    const dias = Math.round((fecha - hoy) / 86400000);
    // Los tres actos siguientes: los que ya han pasado se quitan solos
    const clave = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}-${String(hoy.getDate()).padStart(2, '0')}`;
    const actos = AGENDA.filter((a) => a.fecha >= clave).slice(0, 3).map((a) => ({
      dia: String(Number(a.fecha.slice(8))),
      mes: new Date(a.fecha + 'T12:00').toLocaleDateString('es-ES', { month: 'long' }),
      titulo: a.titulo,
      lugar: [a.hora || a.nota, a.lugar].filter(Boolean).join('. '),
      tipo: { culto: 'Culto', procesion: 'Procesión', acto: 'Acto' }[a.tipo]
    }));
    return {
      dias,
      textoDias: dias === 1 ? 'día' : 'días',
      fechaRamos: fecha.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }),
      actos, sinActos: !actos.length,
      noticias: NOTICIAS.slice(0, 3).map((n) => ficha(n, './'))
    };
  }
}
