import { WHATSAPP } from './datos.js';
import { ahoraEnLaPlata, esHabil } from './horario.js';

const $ = (s) => document.querySelector(s);
const LARGA = new Intl.DateTimeFormat('es-AR', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
const mayuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

function proximosHabiles(desde, cantidad) {
  const dias = [];
  const d = new Date(desde);
  while (dias.length < cantidad) {
    d.setUTCDate(d.getUTCDate() + 1);
    if (esHabil(d)) dias.push(LARGA.format(d).replace(',', ''));
  }
  return dias;
}

export function iniciarAgenda() {
  const form = $('#formulario');
  const vista = $('#mensaje');
  const aviso = $('#aviso');

  form.dia.append(
    new Option('Cualquier día hábil', 'cualquier día hábil'),
    ...proximosHabiles(ahoraEnLaPlata().dia, 10).map((d) => new Option(mayuscula(d), `el ${d}`)),
  );

  // El mensaje se arma una sola vez, así la vista previa muestra exactamente lo que se envía.
  function partes() {
    const nombre = form.nombre.value.trim().replace(/\s+/g, ' ');
    const detalle = form.detalle.value.trim();
    const p = [
      'Hola, soy ', { v: nombre, falta: '(tu nombre)' }, '. Quiero agendar una reunión por ',
      { v: form.tramite.value, falta: '(el trámite)' }, '.\n\nMe queda bien ',
      { v: form.dia.value }, ' ', { v: form.franja.value }, '.',
    ];
    if (detalle) p.push('\n\n', { v: detalle });
    return p;
  }

  function pintar() {
    vista.replaceChildren(...partes().map((x) => {
      if (typeof x === 'string') return document.createTextNode(x);
      const m = document.createElement(x.v ? 'strong' : 'span');
      m.textContent = x.v || x.falta;
      return m;
    }));
  }

  function error(campo, mensaje) {
    $(`#error-${campo.id}`).textContent = mensaje;
    campo.setAttribute('aria-invalid', String(Boolean(mensaje)));
  }

  function validar() {
    const sinNombre = !form.nombre.value.trim();
    const sinTramite = !form.tramite.value;
    error(form.nombre, sinNombre ? 'Escribí tu nombre y apellido.' : '');
    error(form.tramite, sinTramite ? 'Elegí un trámite. Si tenés dudas, marcá "Otra consulta".' : '');
    if (sinNombre) form.nombre.focus();
    else if (sinTramite) form.tramite.focus();
    return !sinNombre && !sinTramite;
  }

  form.addEventListener('input', (e) => {
    if ((e.target === form.nombre || e.target === form.tramite) && e.target.value.trim()) error(e.target, '');
    pintar();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validar()) return;
    const mensaje = partes().map((x) => (typeof x === 'string' ? x : x.v)).join('');
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    // En el celular se abre la app directo: el navegador de Instagram suele bloquear las pestañas nuevas.
    if (matchMedia('(pointer: coarse)').matches) {
      location.href = url;
    } else {
      const ventana = window.open(url, '_blank');
      if (ventana) ventana.opener = null;
    }
    const a = Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener', textContent: 'abrilo desde acá' });
    aviso.replaceChildren('Tu mensaje está listo en WhatsApp. Si no se abrió, ', a, '.');
  });

  function elegirTramite(valor) {
    form.tramite.value = valor;
    error(form.tramite, '');
    pintar();
  }

  pintar();
  return { elegirTramite };
}
