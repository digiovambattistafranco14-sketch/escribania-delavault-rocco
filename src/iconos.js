// Phosphor Icons (light)
const archivos = import.meta.glob([
  '/node_modules/@phosphor-icons/core/assets/light/{airplane-tilt,arrow-right,caret-down,check,clock,house-line,instagram-logo,list,map-pin,phone,plus,scroll,seal-check,user-switch,whatsapp-logo,x}-light.svg',
], { query: '?raw', import: 'default', eager: true });

const ICONOS = Object.fromEntries(
  Object.entries(archivos).map(([ruta, svg]) => [ruta.split('/').pop().replace('-light.svg', ''), svg]),
);

export function ponerIconos() {
  document.querySelectorAll('[data-icono]').forEach((el) => {
    el.innerHTML = ICONOS[el.dataset.icono] || '';
    el.setAttribute('aria-hidden', 'true');
  });
}
