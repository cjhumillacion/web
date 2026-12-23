import { Pagina } from '../motor.js';

export default class extends Pagina {
  constructor() {
    super();
    this.state = { filtro: 'todo' };
  }
  renderVals() {
    const { filtro } = this.state;
    const ver = (t) => filtro === 'todo' || filtro === t;
    return {
      via: ver('via'), amargura: ver('amargura'), entierro: ver('entierro'), actos: ver('actos'),
      filtros: [['todo', 'Todo'], ['via', 'Vía Crucis'], ['amargura', 'La Amargura'], ['entierro', 'Santo Entierro'], ['actos', 'Actos']].map(([id, texto]) => ({
        texto, activo: filtro === id, elegir: () => this.setState({ filtro: id }),
        estilo: 'min-height: 44px; padding: 0 16px; border-radius: 4px; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; color: #111111; ' + (filtro === id ? 'background: #FFFFFF; border: 1px solid #111111' : 'background: none; border: 1px solid #DDD2B8')
      })),
    };
  }
}
