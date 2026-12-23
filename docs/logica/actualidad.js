import { Pagina } from '../motor.js?v=05591642';
import { NOTICIAS } from '../datos.js?v=05591642';
import { ficha } from '../noticias.js?v=05591642';

export default class extends Pagina {
  suave = true;
  constructor() {
    super();
    this.state = { filtro: 'todo' };
  }
  renderVals() {
    const { filtro } = this.state;
    const ver = (t) => filtro === 'todo' || filtro === t;
    return {
      noticias: NOTICIAS.filter((n) => ver(n.tipo)).map((n) => ficha(n, '../')),
      filtros: [['todo', 'Todo'], ['cultos', 'Cultos'], ['cofradia', 'Cofradía'], ['obra', 'Obra Social']].map(([id, texto]) => ({
        texto, activo: filtro === id, elegir: () => this.setState({ filtro: id }),
        estilo: 'min-height: 44px; padding: 0 16px; border-radius: 4px; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; color: #111111; ' + (filtro === id ? 'background: #FFFFFF; border: 1px solid #111111' : 'background: none; border: 1px solid #DDD2B8')
      })),
    };
  }
}
