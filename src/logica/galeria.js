import { Pagina } from '../motor.js';
import { FOTOS } from '../fotos.js';

export default class extends Pagina {
  constructor() {
    super();
    this.state = { filtro: 'todo' };
  }
  renderVals() {
    const { filtro } = this.state;
    const NOMBRES = { via: 'Vía Crucis', amargura: 'La Amargura', entierro: 'Santo Entierro', actos: 'Otros actos' };
    const visibles = FOTOS.filter((f) => filtro === 'todo' || f.acto === filtro);
    // Un grupo por año, del más reciente al más antiguo
    const anios = [...new Set(visibles.map((f) => f.anio))].sort((a, b) => b - a);
    return {
      grupos: anios.map((anio) => ({
        anio,
        fotos: visibles.filter((f) => f.anio === anio).map((f) => ({
          ...f, caja: `margin: 0; flex: ${f.forma} 1 clamp(130px, ${Math.round(f.forma * 25)}cqw, ${Math.round(f.forma * 270)}px); min-width: 0`,
          nombre: NOMBRES[f.acto], mini: `../fotos/${f.id}-700.webp`, grande: `../fotos/${f.id}-1500.webp`
        }))
      })),
      filtros: [['todo', 'Todo'], ['via', 'Vía Crucis'], ['amargura', 'La Amargura'], ['entierro', 'Santo Entierro'], ['actos', 'Actos']].map(([id, texto]) => ({
        texto, activo: filtro === id, elegir: () => this.setState({ filtro: id }),
        estilo: 'min-height: 44px; padding: 0 16px; border-radius: 4px; font: 500 14px Montserrat, Arial, sans-serif; cursor: pointer; color: #111111; ' + (filtro === id ? 'background: #FFFFFF; border: 1px solid #111111' : 'background: none; border: 1px solid #DDD2B8')
      })),
    };
  }
}
