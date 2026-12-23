import { Pagina } from '../motor.js?v=bc636989';

export default class extends Pagina {
  constructor() {
    super();
    this.state = { mensaje: 'Te contestaremos por correo lo antes posible.' };
  }
  renderVals() {
    return {
      mensaje: this.state.mensaje,
      enviar: (e) => {
        if (!e.currentTarget.closest('form').reportValidity()) return;
        this.setState({ mensaje: 'Todo correcto. Web en pruebas: no se ha enviado nada. Escribe a secretaria@jesusdelahumillacion.org.' });
      },
    };
  }
}
