import { Pagina } from '../motor.js?v=e126b9c1';

export default class extends Pagina {
  constructor() {
    super();
    this.state = { menor: false, instrumento: 'no', jura: false, mensaje: '¿Dudas? Escribe a secretaria@jesusdelahumillacion.org.' };
  }
  // La letra del DNI es el resto de dividir el número entre 23.
  // En el NIE, X, Y y Z cuentan como 0, 1 y 2.
  dniValido(texto) {
    const t = texto.toUpperCase().replace(/[\s-]/g, '');
    if (!/^[XYZ\d]\d{7}[A-Z]$/.test(t)) return false;
    const num = t.slice(0, 8).replace(/^[XYZ]/, (l) => 'XYZ'.indexOf(l));
    return 'TRWAGMYFPDXBNJZSQVHLCKE'[num % 23] === t[8];
  }
  // IBAN: se pasan los 4 primeros al final, letras a números (A=10) y el resto entre 97 debe ser 1
  ibanValido(texto) {
    const t = texto.toUpperCase().replace(/\s/g, '');
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(t)) return false;
    if (t.startsWith('ES') && t.length !== 24) return false;
    let resto = 0;
    for (const c of t.slice(4) + t.slice(0, 4)) {
      const v = parseInt(c, 36);
      resto = (resto * (v > 9 ? 100 : 10) + v) % 97;
    }
    return resto === 1;
  }
  renderVals() {
    const nada = () => {};
    const campo = (id, label, extra) => ({ id, label, type: 'text', auto: 'off', req: true, revisar: nada, ...extra });
    // El aviso lo muestra el navegador al enviar
    const conDni = (e) => e.target.setCustomValidity(!e.target.value || this.dniValido(e.target.value) ? '' : 'Revisa el DNI o NIE: la letra no corresponde.');
    const conIban = (e) => e.target.setCustomValidity(!e.target.value || this.ibanValido(e.target.value) ? '' : 'Revisa el IBAN: hay algún número mal.');
    const conFecha = (e) => {
      const n = new Date(e.target.value), limite = new Date();
      limite.setFullYear(limite.getFullYear() - 18);
      this.setState({ menor: n > limite });
    };
    return {
      menor: this.state.menor,
      jura: this.state.jura,
      cambiarJura: () => this.setState({ jura: !this.state.jura }),
      personales: [
        campo('nombre', 'Nombre'),
        campo('apellidos', 'Apellidos'),
        campo('dni', 'DNI o NIE', { revisar: conDni }),
        campo('nacimiento', 'Fecha de nacimiento', { type: 'date', revisar: conFecha }),
        campo('domicilio', 'Domicilio'),
        campo('cp', 'Código postal'),
        campo('localidad', 'Localidad'),
        campo('provincia', 'Provincia'),
        campo('movil', 'Teléfono móvil', { type: 'tel' }),
        campo('fijo', 'Teléfono fijo (opcional)', { type: 'tel', req: false }),
        campo('correo', 'Correo electrónico', { type: 'email' }),
        campo('profesion', 'Profesión (opcional)', { req: false }),
        campo('nacionalidad', 'Nacionalidad'),
        campo('lugar', 'Lugar de nacimiento'),
        campo('padre', 'Nombre del padre'),
        campo('madre', 'Nombre de la madre')
      ],
      tutores: [
        campo('t1', 'Nombre y apellidos'),
        campo('t1dni', 'DNI o NIE', { revisar: conDni }),
        campo('t2', 'Segundo progenitor (opcional)', { req: false }),
        campo('t2dni', 'DNI o NIE (opcional)', { req: false, revisar: conDni })
      ],
      relacion: [
        campo('parroquia', 'Parroquia de bautismo'),
        campo('locbaut', 'Localidad y provincia de la parroquia'),
        campo('presentado', 'Hermano que te presenta (opcional)', { req: false }),
        campo('otra', 'Otras cofradías de Zaragoza (opcional)', { req: false })
      ],
      opciones: [
        ['no', 'No'],
        ['propio', 'Sí, con mi propio instrumento'],
        ['alquiler', 'Sí, con un instrumento alquilado a la cofradía']
      ].map(([id, texto]) => ({ id, texto, marcada: this.state.instrumento === id, elegir: () => this.setState({ instrumento: id }) })),
      banco: [
        campo('titular', 'Titular de la cuenta'),
        campo('titulardni', 'DNI o NIE del titular', { revisar: conDni }),
        campo('iban', 'IBAN', { revisar: conIban }),
        campo('titulardir', 'Dirección del titular, si es distinta (opcional)', { req: false })
      ],
      documentos: [
        campo('docdni', 'DNI del nuevo hermano'),
        campo('docpago', 'DNI de quien paga, si es otra persona (opcional)', { req: false }),
        campo('docbaut', this.state.jura ? 'Partida de bautismo (opcional)' : 'Partida de bautismo', { req: !this.state.jura })
      ],
      mensaje: this.state.mensaje,
      enviar: (e) => {
        if (!e.currentTarget.closest('form').reportValidity()) return;
        this.setState({ mensaje: 'Todo correcto. Web en pruebas: no se ha enviado ni guardado nada.' });
      }
    };
  }
}
