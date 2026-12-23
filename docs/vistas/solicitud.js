// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Solicitud de ingreso</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 36em; color: #F5F1E8; text-wrap: balance">Los campos son obligatorios salvo los marcados como opcionales.</p>
<a href="../hazte-hermano/" style="color: #E0C35A; font-size: 15px">Volver a Hazte hermano</a>
</div>
`,
(v, on, esc) => `

<section id="solicitud" style="max-width: 760px; margin: 0 auto; padding: clamp(56px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 32px">
<p style="margin: 0; padding: 14px 18px; border-left: 3px solid #C9A227; background: #FFFFFF; font-weight: 500">Esta web está en pruebas. No escribas datos reales: el formulario todavía no envía ni guarda nada.</p>
<form style="display: flex; flex-direction: column; gap: 40px">
<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Datos del nuevo hermano</legend>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px 24px; align-items: end">${v.personales.map((f) => `<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><label for="${esc(f.id)}" style="font-size: 14px; font-weight: 500; line-height: 1.45">${esc(f.label)}</label><input id="${esc(f.id)}" type="${esc(f.type)}" autocomplete="${esc(f.auto)}"${f.req ? ' required' : ''} data-on="${on('input', f.revisar)}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 0 14px; border: 1px solid #8A7440; border-radius: 4px; background: #FFFFFF; font: 400 16px Montserrat, Arial, sans-serif; color: #111111"></div>`).join('')}</div>
</fieldset>

<x-si>${v.menor ? `
<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Padre, madre o tutor</legend>
<p style="margin: 0; font-size: 15px; color: #6B6252">Es menor de edad. Si los padres están separados, hacen falta los datos y la firma de ambos.</p>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px 24px; align-items: end">${v.tutores.map((f) => `<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><label for="${esc(f.id)}" style="font-size: 14px; font-weight: 500; line-height: 1.45">${esc(f.label)}</label><input id="${esc(f.id)}" type="text"${f.req ? ' required' : ''} data-on="${on('input', f.revisar)}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 0 14px; border: 1px solid #8A7440; border-radius: 4px; background: #FFFFFF; font: 400 16px Montserrat, Arial, sans-serif; color: #111111"></div>`).join('')}</div>
</fieldset>
` : ''}</x-si>

<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Tu relación con la cofradía</legend>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px 24px; align-items: end">${v.relacion.map((f) => `<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><label for="${esc(f.id)}" style="font-size: 14px; font-weight: 500; line-height: 1.45">${esc(f.label)}</label><input id="${esc(f.id)}" type="text"${f.req ? ' required' : ''} style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 0 14px; border: 1px solid #8A7440; border-radius: 4px; background: #FFFFFF; font: 400 16px Montserrat, Arial, sans-serif; color: #111111"></div>`).join('')}</div>
<fieldset style="border: 0; margin: 0; padding: 0"><legend style="font-size: 14px; font-weight: 500; line-height: 1.45; padding: 0">¿Quieres ser hermano de hábito?</legend><div style="display: flex; gap: 28px"><label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="radio" name="habito" value="si" required style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536">Sí</label><label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="radio" name="habito" value="no" style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536">No</label></div></fieldset>
<fieldset style="border: 0; margin: 0; padding: 0"><legend style="font-size: 14px; font-weight: 500; line-height: 1.45; padding: 0">¿Quieres tocar en la Sección de Instrumentos?</legend><div style="display: flex; flex-direction: column">${v.opciones.map((o) => `<label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="radio" name="instrumento" value="${esc(o.id)}"${o.marcada ? ' checked' : ''} data-on="${on('change', o.elegir)}" style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536">${esc(o.texto)}</label>`).join('')}</div></fieldset>
</fieldset>

<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Domiciliación de la cuota</legend>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 20px 24px; align-items: end">${v.banco.map((f) => `<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><label for="${esc(f.id)}" style="font-size: 14px; font-weight: 500; line-height: 1.45">${esc(f.label)}</label><input id="${esc(f.id)}" type="text"${f.req ? ' required' : ''} data-on="${on('input', f.revisar)}" style="box-sizing: border-box; width: 100%; min-height: 46px; padding: 0 14px; border: 1px solid #8A7440; border-radius: 4px; background: #FFFFFF; font: 400 16px Montserrat, Arial, sans-serif; color: #111111"></div>`).join('')}</div>
<p style="margin: 0; font-size: 14px; color: #6B6252">Secretaría te enviará el importe por correo y no se cobra nada hasta que firmes la domiciliación (SEPA). Puedes pedir la devolución a tu banco durante las ocho semanas siguientes al cargo.</p>
</fieldset>

<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Documentos</legend>
${v.documentos.map((d) => `<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0"><label for="${esc(d.id)}" style="font-size: 14px; font-weight: 500; line-height: 1.45">${esc(d.label)}</label><input id="${esc(d.id)}" type="file" accept="image/*,.pdf"${d.req ? ' required' : ''} style="box-sizing: border-box; width: 100%; padding: 12px; border: 1px dashed #8A7440; border-radius: 4px; background: #FFFFFF; font: 400 14px Montserrat, Arial, sans-serif; color: #111111"></div>`).join('')}
<label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="checkbox"${v.jura ? ' checked' : ''} data-on="${on('change', v.cambiarJura)}" style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536"><span>No tengo la partida: declaro bajo juramento o promesa que el nuevo hermano está bautizado en la parroquia indicada.</span></label>
</fieldset>

<fieldset style="border: 0; border-top: 1px solid #C9A227; margin: 0; padding: 24px 0 0; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<legend style="font-family: 'Cormorant Garamond', Georgia, serif; font-weight: 600; font-size: 28px; line-height: 1.2; padding: 0 14px 0 0">Consentimientos</legend>
<label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="checkbox" required style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536"><span>He leído la <a href="../aviso-legal/">información de protección de datos</a> y autorizo el tratamiento de mis datos para gestionar mi pertenencia a la cofradía.</span></label>
<label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="checkbox" style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536"><span>Autorizo la publicación de imágenes mías en las actividades de la cofradía. Opcional.</span></label>
<label style="display: flex; align-items: flex-start; gap: 12px; padding: 10px 0; font-size: 15px; line-height: 1.6; cursor: pointer"><input type="checkbox" style="flex: none; width: 20px; height: 20px; margin: 2px 0 0; accent-color: #7A6536"><span>Quiero recibir avisos de la cofradía en mi móvil. Opcional.</span></label>
</fieldset>

<div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<button type="button" data-on="${on('click', v.enviar)}" style="min-height: 50px; padding: 0 28px; background: #C9A227; color: #111111; border: 0; border-radius: 4px; font: 500 16px Montserrat, Arial, sans-serif; cursor: pointer">Enviar a secretaría</button>
<p role="status" style="margin: 0; color: #6B6252">${esc(v.mensaje)}</p>
</div>
</form>
</section>
`
];
