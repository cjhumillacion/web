import { Pagina } from '../motor.js?v=c089e442';

export default class extends Pagina {
  suave = true;
  constructor() {
    super();
    this.state = { dia: 0 };
  }
  renderVals() {
    const { dia } = this.state;
    const dias = [['Domingo de Ramos', 'Vía Crucis'], ['Miércoles Santo', 'La Amargura'], ['Viernes Santo', 'Santo Entierro']].map(([nombre, sub], i) => ({
      nombre, sub, activo: dia === i,
      elegir: () => this.setState({ dia: i }),
      estilo: 'text-align: left; padding: 18px 20px; border-radius: 8px; cursor: pointer; font-family: Montserrat, Arial, sans-serif; ' + (dia === i ? 'background: #111111; color: #FFFFFF; border: 1px solid #111111' : 'background: #FFFFFF; color: #111111; border: 1px solid #DDD2B8')
    }));
    return {
      dias, dia0: dia === 0, dia1: dia === 1, dia2: dia === 2,
    };
  }
}
