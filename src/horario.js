import { ABRE, CIERRA, FERIADOS, ZONA } from './datos.js';

// Fecha y hora de La Plata, sin importar dónde esté quien visita el sitio.
export function ahoraEnLaPlata(fecha = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23',
    }).formatToParts(fecha).map((x) => [x.type, x.value]),
  );
  return { dia: new Date(Date.UTC(+p.year, +p.month - 1, +p.day, 12)), hora: +p.hour };
}

export function esHabil(dia) {
  const semana = dia.getUTCDay();
  return semana > 0 && semana < 6 && !FERIADOS.includes(dia.toISOString().slice(5, 10));
}

export function iniciarHorario() {
  const el = document.querySelector('#estado');
  const { dia, hora } = ahoraEnLaPlata();
  if (esHabil(dia) && hora >= ABRE && hora < CIERRA) {
    el.textContent = 'Abierto ahora';
    el.dataset.abierto = 'si';
  } else {
    el.textContent = 'Cerrado ahora. Sábados, domingos y feriados no atiende';
  }
}
