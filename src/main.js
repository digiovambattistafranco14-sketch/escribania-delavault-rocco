import '@fontsource/rosarivo/latin-400.css';
import '@fontsource-variable/dm-sans/opsz.css';

import Lenis from 'lenis';
import { ponerIconos } from './iconos.js';
import { iniciarAgenda } from './agenda.js';
import { iniciarHorario } from './horario.js';

ponerIconos();
iniciarHorario();
const agenda = iniciarAgenda();

const cabecera = document.querySelector('#cabecera');
const botonMenu = document.querySelector('.cabecera__menu');

// Scroll suave. Se apaga si la persona pidió menos movimiento en su sistema.
const lenis = matchMedia('(prefers-reduced-motion: reduce)').matches
  ? null
  : new Lenis({ lerp: 0.1, autoRaf: true });

function abrirMenu(abre) {
  cabecera.toggleAttribute('data-abierta', abre);
  botonMenu.setAttribute('aria-expanded', String(abre));
}
botonMenu.addEventListener('click', () => abrirMenu(!cabecera.hasAttribute('data-abierta')));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrirMenu(false); });
document.addEventListener('pointerdown', (e) => { if (!cabecera.contains(e.target)) abrirMenu(false); });

// La cabecera se esconde al bajar y vuelve apenas se sube.
// Queda a la vista arriba de todo, con el menú abierto y al saltar a una sección.
let limite = scrollY; // punto más alto (visible) o más bajo (oculta) desde el último cambio
let salto = true;     // el próximo scroll es un salto directo: no cuenta como gesto
function mostrarCabecera(muestra) {
  cabecera.toggleAttribute('data-oculta', !muestra);
  limite = scrollY;
}
// Arriba de todo es transparente, sobre la foto de la portada.
const marcarArriba = () => cabecera.toggleAttribute('data-arriba', scrollY < 10);
marcarArriba();
addEventListener('scroll', () => {
  const y = scrollY;
  marcarArriba();
  const saltando = salto || (lenis?.isScrolling === 'smooth' && lenis.userData.ancla);
  salto = false;
  const enUso = cabecera.hasAttribute('data-abierta') || cabecera.querySelector(':focus-visible');
  if (saltando || enUso || y <= cabecera.offsetHeight) return mostrarCabecera(true);
  if (cabecera.hasAttribute('data-oculta')) {
    limite = Math.max(limite, y);
    if (limite - y > 10) mostrarCabecera(true);
  } else {
    limite = Math.min(limite, y);
    if (y - limite > 40) mostrarCabecera(false);
  }
}, { passive: true });
// Con teclado aparece al instante, antes de que el foco llegue al menú: si no, el navegador mueve la página.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || !cabecera.hasAttribute('data-oculta')) return;
  cabecera.style.transition = 'none';
  mostrarCabecera(true);
  cabecera.getBoundingClientRect();
  cabecera.style.transition = '';
}, true);

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains('saltar')) return;
  const destino = document.querySelector(a.getAttribute('href'));
  if (!destino) return;
  e.preventDefault();
  if (a.dataset.tramite) agenda.elegirTramite(a.dataset.tramite);
  abrirMenu(false);
  // El alto de la cabecera ya se descuenta con scroll-padding-top en el CSS.
  const inicio = destino.id === 'inicio';
  mostrarCabecera(true);
  salto = !lenis;
  if (lenis) lenis.scrollTo(inicio ? 0 : destino, { duration: 1.1, userData: { ancla: true } });
  else if (inicio) scrollTo(0, 0);
  else destino.scrollIntoView();
  history.replaceState(null, '', a.getAttribute('href'));
});

// El botón flotante no tapa el formulario.
const flotante = document.querySelector('#flotante');
new IntersectionObserver(([e]) => flotante.toggleAttribute('data-oculto', e.isIntersecting), { rootMargin: '0px 0px -20% 0px' })
  .observe(document.querySelector('#formulario'));
