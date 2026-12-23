// Generado por construir.mjs: no editar
export default [
(v, on, esc) => `<div style="position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 20px; padding: clamp(24px, 3cqw, 40px) 24px clamp(48px, 6cqw, 80px)">
<img src="../escudo.png" alt="Escudo de la cofradía" style="height: 96px; width: auto">
<h1 style="font-size: clamp(38px, 5cqw, 60px); line-height: 1.08">Galería</h1>
<div style="width: 72px; height: 1px; background: #C9A227"></div>
<p style="margin: 0; font-size: 17px; max-width: 34em; color: #F5F1E8; text-wrap: balance">La cofradía, año a año.</p>
</div>
`,
(v, on, esc) => `

<section style="max-width: 1120px; margin: 0 auto; padding: clamp(48px, 7cqw, 88px) 24px; display: flex; flex-direction: column; gap: 48px">
<div role="group" aria-label="Filtrar fotos" style="display: flex; flex-wrap: wrap; gap: 8px">${v.filtros.map((f) => `<button data-on="${on('click', f.elegir)}" aria-pressed="${esc(f.activo)}" style="${esc(f.estilo)}">${esc(f.texto)}</button>`).join('')}</div>
<div style="display: flex; flex-direction: column; gap: 20px"><h2 style="font-size: 42px; line-height: 1.12; font-variant-numeric: lining-nums">2026</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 24px 16px">
<x-si>${v.via ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Vía Crucis. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.amargura ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">La Amargura. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.entierro ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Santo Entierro. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.actos ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Ensayo Solidario. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.via ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Vía Crucis. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.actos ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Fiesta Titular. Foto: [autor]</figcaption></figure>` : ''}</x-si>
</div></div>
<div style="display: flex; flex-direction: column; gap: 20px"><h2 style="font-size: 42px; line-height: 1.12; font-variant-numeric: lining-nums">2025</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 24px 16px">
<x-si>${v.actos ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">25 años de la Amargura. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.amargura ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">La Amargura. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.actos ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Procesión extraordinaria. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.via ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Vía Crucis. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.entierro ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Santo Entierro. Foto: [autor]</figcaption></figure>` : ''}</x-si>
<x-si>${v.actos ? `<figure style="margin: 0"><div data-picture-slot style="width: 100%; aspect-ratio: 1 / 1; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: #E9E1CF; color: #6B6252; font-size: 13px">Foto</div><figcaption style="margin-top: 8px; font-size: 14px; color: #6B6252">Ensayo Solidario. Foto: [autor]</figcaption></figure>` : ''}</x-si>
</div></div>
</section>
`
];
