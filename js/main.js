// Panelsecc · interacción: menú, WhatsApp, comparador antes/después y galería

// Menú hamburguesa (celulares)
const navToggle = document.querySelector('.nav-toggle'), menu = document.getElementById('nav-menu');
function setMenuOpen(abierto) {
  menu.classList.toggle('is-open', abierto);
  document.body.classList.toggle('menu-open', abierto);
  navToggle.setAttribute('aria-expanded', abierto);
  navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}
navToggle.addEventListener('click', () => setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', e => e.key === 'Escape' && setMenuOpen(false));
matchMedia('(min-width: 901px)').addEventListener('change', e => e.matches && setMenuOpen(false));

// Número de WhatsApp (a confirmar con el formulario)
const WA = '542266464267';
const waLink = m => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(m);
document.querySelectorAll('.wa').forEach(a => { a.href = waLink(a.dataset.msg); a.target = '_blank'; a.rel = 'noopener'; });

const form = document.getElementById('form'), enviar = document.getElementById('enviar');
const armar = () => {
  const d = Object.fromEntries(new FormData(form));
  const m = `Hola Panelsecc, quiero un presupuesto.\nNombre: ${d.nombre || '-'}\nCiudad: ${d.ciudad || '-'}\nAmbiente: ${d.ambiente}\nProducto: ${d.producto}` +
            (d.medidas ? `\nMedidas: ${d.medidas}` : '') + (d.mensaje ? `\n${d.mensaje}` : '');
  enviar.href = waLink(m);
};
form.addEventListener('input', armar); form.addEventListener('submit', e => e.preventDefault()); armar();

// Comparador antes / después
const c = document.getElementById('comparar'), antes = c.querySelector('.antes'), linea = c.querySelector('.linea');
const mover = p => { p = Math.max(0, Math.min(100, p)); antes.style.clipPath = `inset(0 ${100 - p}% 0 0)`; linea.style.left = p + '%'; c.setAttribute('aria-valuenow', Math.round(p)); };
const desdeEvento = e => { const r = c.getBoundingClientRect(); mover((e.clientX - r.left) / r.width * 100); };
let arrastrando = false;
c.addEventListener('pointerdown', e => { arrastrando = true; c.setPointerCapture(e.pointerId); desdeEvento(e); });
c.addEventListener('pointermove', e => arrastrando && desdeEvento(e));
c.addEventListener('pointerup', () => arrastrando = false);
c.addEventListener('keydown', e => { const v = +c.getAttribute('aria-valuenow'); if (e.key === 'ArrowLeft') mover(v - 5); if (e.key === 'ArrowRight') mover(v + 5); });

// Galería
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img');
document.querySelectorAll('#galeria button').forEach(b => b.addEventListener('click', () => { const i = b.querySelector('img'); lbImg.src = i.src; lbImg.alt = i.alt; lb.classList.add('on'); }));
lb.addEventListener('click', () => lb.classList.remove('on'));
document.addEventListener('keydown', e => e.key === 'Escape' && lb.classList.remove('on'));

// Slider de fotos del local
{
  const pista = document.getElementById('slider-pista');
  const fotos = [...pista.children];
  const puntos = document.querySelector('.slider__puntos');
  let actual = 0;
  const ir = i => { i = (i + fotos.length) % fotos.length; pista.scrollTo({ left: fotos[i].offsetLeft, behavior: 'smooth' }); };
  fotos.forEach((f, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', 'Foto ' + (i + 1));
    b.addEventListener('click', () => ir(i));
    puntos.appendChild(b);
  });
  const marcar = () => {
    actual = Math.round(pista.scrollLeft / pista.clientWidth);
    [...puntos.children].forEach((b, i) => b.setAttribute('aria-selected', i === actual));
  };
  pista.addEventListener('scroll', () => requestAnimationFrame(marcar));
  document.querySelector('.slider__btn--prev').addEventListener('click', () => ir(actual - 1));
  document.querySelector('.slider__btn--next').addEventListener('click', () => ir(actual + 1));
  pista.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') ir(actual - 1); if (e.key === 'ArrowRight') ir(actual + 1); });
  marcar();
}
