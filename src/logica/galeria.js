import { Pagina } from '../motor.js';
import { FOTOS } from '../fotos.js';

export default class extends Pagina {
  suave = true;
  constructor() {
    super();
    this.state = { filtro: 'todo' };
  }
  renderVals() {
    const { filtro } = this.state;
    const visibles = FOTOS.filter((f) => filtro === 'todo' || f.acto === filtro);
    return {
      fotos: visibles.map((f) => ({
        ...f, mini: `../fotos/${f.id}-700.webp`, grande: `../fotos/${f.id}-1500.webp`,
        caja: `margin: 0; flex: ${f.forma} 1 clamp(130px, ${Math.round(f.forma * 25)}cqw, ${Math.round(f.forma * 270)}px); min-width: 0`
      })),
      filtros: [['todo', 'Todo'], ['via', 'Vía Crucis'], ['amargura', 'La Amargura'], ['entierro', 'Santo Entierro'], ['actos', 'Actos']].map(([id, texto]) => ({
        texto, activo: filtro === id, elegir: () => this.setState({ filtro: id }),
        estilo: 'min-height: 44px; padding: 0 16px; border-radius: 4px; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; color: #111111; ' + (filtro === id ? 'background: #FFFFFF; border: 1px solid #111111' : 'background: none; border: 1px solid #DDD2B8')
      })),
    };
  }
}
