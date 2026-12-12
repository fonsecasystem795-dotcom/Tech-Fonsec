(function createParticles() {
})();

// ── NAVBAR SCROLL OPTIMIZADO MÁXIMO ────────────────────────────
const navbar = document.getElementById('navbar');
let lastScrollY = window.scrollY;
let ticking = false;
let scrollTimeout;

// Optimización extrema de scroll
window.addEventListener('scroll', () => {
  lastScrollY = window.scrollY;
  if (!ticking) {
    window.requestAnimationFrame(() => {
      navbar.classList.toggle('scrolled', lastScrollY > 50);
      ticking = false;
    });
    ticking = true;
  }
  
  // Throttle adicional para reducir carga
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    ticking = false;
  }, 100);
}, { passive: true, capture: false });

// ── HAMBURGER ────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  spans[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity   = open ? '0' : '';
  spans[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform=''; s.style.opacity=''; });
  });
});

// ── TYPEWRITER CON EFECTOS DE COLORES RGB HD ─────────────
const twEl    = document.getElementById('typewriter');
const phrases = [
  '⚡ Reparación de Hardware',
  '🎮 Cambios De Jostick: Xbox, PlayStation',
  '💻 Laptops y PCs: Diagnóstico Premium',
  '🖨️ Impresoras Epson & Brother: Mantenimiento Profundo',
  '📺 Televisores: Pantallas, LEDs, Tarjetas y Fuentes',
  '📱 Celulares: Diagnóstico Profundo de Placa',
  '🦠 Eliminamos Virus y Malware',
  '🔥 PROMO: Office 2027 + Windows Solo $75.000',
  '🔧 Te Damos Garantía',
  '🚀 Tu Tecnología al Máximo Rendimiento',
  '🏆 +500 Equipos Reparados con Éxito',
  '🙌 Optimizaciones De Computadores',
  '🔧 SOMOS FONSEC SYSTEM TECH',
];
const colors = ['#00d4ff', '#7c3aed', '#10b981', '#f59e0b', '#ec4899', '#06b6d4'];
let pi = 0, ci = 0, deleting = false;
function typeWrite() {
  const cur = phrases[pi];
  twEl.textContent = deleting ? cur.slice(0, ci - 1) : cur.slice(0, ci + 1);
  
  // Efecto de color dinámico RGB HD
  twEl.style.color = colors[pi];
  twEl.style.textShadow = `0 0 15px ${colors[pi]}60, 0 0 30px ${colors[pi]}40, 0 0 45px ${colors[pi]}20`;
  twEl.style.fontWeight = '700';
  
  deleting ? ci-- : ci++;
  if (!deleting && ci === cur.length) { deleting = true; setTimeout(typeWrite, 2000); return; }
  if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; }
  setTimeout(typeWrite, deleting ? 80 : 100);
}
if (twEl) {
  twEl.style.transition = 'color 0.2s ease, text-shadow 0.2s ease, font-weight 0.2s ease';
  twEl.style.fontFamily = 'var(--font-head)';
  typeWrite();
}

// ── COUNTER ANIMATION ────────────────────────────────
function countUp(el, target, duration) {
  let start = 0;
  const step = target / (duration / 16);
  const t = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target; clearInterval(t); }
    else el.textContent = Math.floor(start);
  }, 16);
}

// Trigger counters when hero stats come into view
const statTargets = { statEquipos: 500, statClientes: 100, statEstrellas: 5 };

// Fallback inmediato: si el navegador móvil no dispara IntersectionObserver
// a tiempo, los datos nunca deben quedarse en 0.
function ensureStatsVisible() {
  Object.entries(statTargets).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el && (!el.textContent || el.textContent.trim() === '0')) el.textContent = value;
  });
}
setTimeout(ensureStatsVisible, 1200);
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const id = el.id;
    if (statTargets[id] !== undefined) {
      countUp(el, statTargets[id], id === 'statEstrellas' ? 1000 : 2000);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

Object.keys(statTargets).forEach(id => {
  const el = document.getElementById(id);
  if (el) counterObs.observe(el);
});

// ── SCROLL REVEAL MÁXIMO OPTIMIZADO ────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.05, rootMargin: '0px 0px -10px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Las reseñas deben quedar visibles también en móviles/táctiles.
// Si una animación fue deshabilitada o el observer llegó tarde, no las ocultamos.
setTimeout(() => {
  document.querySelectorAll('#reviewsGrid .review-card, #reviewsGrid .review-card.reveal').forEach(card => {
    card.classList.add('visible');
  });
}, 900);

// ── 3D TILT — desactivado para mejor rendimiento en CPU débil ────
// El efecto tilt 3D consume mucho CPU en cada mousemove. Se mantiene el hover normal del CSS.
// document.querySelectorAll('[data-tilt]') → sin tilt

// ── MOUSE SHINE — desactivado para rendimiento en CPU débil ─────
// El radial-gradient dinámico en cada mousemove era costoso en Intel Celeron.

// ── WINDOWS CARD FLASH ───────────────────────────────
document.querySelectorAll('.win-card').forEach(card => {
  card.addEventListener('click', () => {
    card.style.boxShadow = '0 0 30px rgba(0,120,212,0.85)';
    setTimeout(() => card.style.boxShadow = '', 500);
  });
});

// ── STAR RATING ──────────────────────────────────────
const stars           = document.querySelectorAll('.star-btn');
const ratingLabel     = document.getElementById('ratingLabel');
const ratingComWrap   = document.getElementById('ratingCommentWrap');
const submitRatingBtn = document.getElementById('submitRating');
const ratingComInput  = document.getElementById('ratingComment');
const reviewsGrid     = document.getElementById('reviewsGrid');

const starLabels = ['','Muy malo 😞','Regular 😐','Bien 🙂','Muy bien 😊','¡Excelente! ⭐🔥'];
let selectedRating = 0;

// Reseñas enviadas desde este navegador se conservan para que no desaparezcan
// al recargar la página. Las reseñas base del HTML siempre permanecen visibles.
const REVIEWS_STORAGE_KEY = 'fonsec_reviews_v2';
function escapeReviewText(value) {
  return String(value).replace(/[&<>\"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '\"':'&quot;', "'":'&#039;'
  }[ch]));
}
function renderSavedReviews() {
  if (!reviewsGrid) return;
  try {
    const saved = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY) || '[]');
    saved.reverse().forEach(r => {
      const card = document.createElement('div');
      card.className = 'review-card visible';
      const stars = '★'.repeat(Math.max(1, Math.min(5, Number(r.rating) || 5))) + '☆'.repeat(5 - Math.max(1, Math.min(5, Number(r.rating) || 5)));
      card.innerHTML = `<div class="review-stars">${stars}</div><p class="review-text">"${escapeReviewText(r.comment)}"</p><div class="review-author"><div class="review-avatar">⭐</div><div><span class="review-name">Cliente Fonsec</span><span class="review-service">Calificación: ${Math.max(1, Math.min(5, Number(r.rating) || 5))}/5</span></div></div>`;
      reviewsGrid.insertBefore(card, reviewsGrid.firstChild);
    });
  } catch (_) {}
}
renderSavedReviews();

// ── RESEÑAS BARAJADAS ────────────────────────────────
// Pool grande de reseñas: cada carga muestra un grupo distinto al azar
// y no repite las que el visitante ya vio (se guarda en localStorage).
const REVIEW_POOL = [
  {s:'★★★★★', t:'"Gerente de una papelería: llevé la impresora de la oficina que no imprimía y marcaba error de cabezal. Fonsec diagnosticó que los inyectores estaban tapados, los destapó con ultrasonido y quedó funcionando perfecto. Ya llevo varios meses imprimiendo sin ninguna falla. Servicio técnico confiable para empresas."', a:'MC', n:'Mauricio Castaño', v:'🖨️ Impresora Epson'},
  {s:'★★★★★', t:'"Dueña de una tienda: la pantalla de mi televisor se veía rojiza de un lado. Pensé que había que cambiarla completa, pero Fonsec identificó que era la tira de LEDs y la reemplazó por una fracción del precio de una nueva. Quedó excelente. Honestidad en el diagnóstico."', a:'RC', n:'Rosa del Carmen', v:'📺 Televisor'},
  {s:'★★★★★', t:'"Administrativa de oficina: el cargador de mi celular dejó de funcionar. Fonsec revisó el equipo y determinó que el problema era el puerto de carga, no la placa como yo pensaba. Lo reparó el mismo día y me explicó cómo cuidarlo para que no vuelva a fallar. Servicio rápido y profesional."', a:'DO', n:'Daniela Orozco', v:'📱 Celular Samsung'},
  {s:'★★★★☆', t:'"Fonsec reparó mi Xbox que no encendía; el problema era la fuente de poder. El trabajo quedó bien y tiene garantía, aunque tuve que esperar un día porque había otros equipos en revisión. El precio fue justo. Recomendado."', a:'KR', n:'Kevin Restrepo', v:'🎮 Xbox'},
  {s:'★★★★★', t:'"Independiente: le hice formateo completo a mi PC con Fonsec. Me instaló Windows, los drivers, Office y eliminó todos los programas innecesarios. Ahora el equipo enciende en segundos y funciona mucho más rápido. Gran mejora de rendimiento."', a:'FG', n:'Fabián Giraldo', v:'🖥️ Formateo PC'},
  {s:'★★★★★', t:'"Contador: llevé mi laptop a revisión porque se apagaba con frecuencia. Resultó que el disipador estaba dañado. Fonsec lo reemplazó, aplicó pasta térmica nueva y me la devolvió trabajando en temperaturas normales. Trabajo muy profesional y detallado."', a:'HV', n:'Héctor Valderrama', v:'💻 Laptop HP'},
  {s:'★★★★★', t:'"Odontóloga: mi iPhone se apagaba solo con el 30% de batería. Fonsec diagnosticó que la batería estaba degradada, me instaló una nueva y ahora dura todo el día completo. El precio fue mejor que en el centro. Servicio serio."', a:'PB', n:'Paola Benítez', v:'📱 iPhone'},
  {s:'★★★★½', t:'"Dueña de negocio: compré el paquete de Office para mi empresa con Fonsec. Me lo activó el mismo día y me enseñó lo básico de Excel. La atención fue buena, aunque el local estaba algo lleno en ese momento. Productividad mejorada."', a:'SQ', n:'Sandra Quintero', v:'💻 Office 2027'},
  {s:'★★★★★', t:'"Gerente de almacén: mi impresora Brother imprimía líneas negras por todas partes. Fonsec le hizo mantenimiento general, limpieza de rodillos y calibración de cabezales. Quedó como nueva y además me enseñó a mantenerla. Servicio confiable."', a:'EB', n:'Elena Bustos', v:'🖨️ Impresora Brother'},
  {s:'★★★★★', t:'"Estudiante: mi PlayStation 4 no leía discos. Fonsec identificó que la unidad láser estaba dañada, la reparó y ahora funciona sin problemas. Me dio confianza que me mostrara el proceso en video. Técnico transparente."', a:'CZ', n:'Camilo Zuluaga', v:'🎮 PlayStation'},
  {s:'★★★★★', t:'"Padre de familia: el monitor de mi hijo mostraba una línea vertical. Fonsec revisó el equipo y, en lugar de cobrar un cambio de pantalla costoso, verificó primero el cable: era eso. Me ahorró una diferencia importante. Honestidad destacada."', a:'OP', n:'Orlando Peñaloza', v:'🖥️ Monitor'},
  {s:'★★★★☆', t:'"Mi celular sufrió una falla después de mojarse con la lluvia. Fonsec hizo limpieza de placa, cambió el conector de batería y el equipo volvió a funcionar. Recomiendo protegerlo mejor de ahora en adelante. Buen trabajo."', a:'TR', n:'Tatiana Rojas', v:'📱 Celular'},
  {s:'★★★★★', t:'"Dueño de papelería: tengo dos impresoras Epson que fallaban cada semana. Les hice el mantenimiento preventivo con Fonsec y desde entonces no he tenido ni una falla. Vale cada peso invertido. Servicio técnico eficiente para mi negocio."', a:'RD', n:'Rubén Dávila', v:'🖨️ Impresoras Epson'},
  {s:'★★★★★', t:'"Abogada: mi notebook Acer estaba muy lenta. Fonsec le hizo limpieza profunda, le instaló un SSD nuevo y la formateó. Ahora abre los programas al instante. Se nota muchísimo la diferencia. Mejoró mi productividad."', a:'LC', n:'Leidy Cárdenas', v:'💻 Laptop Acer'},
  {s:'★★★★★', t:'"Dueño de restaurante: el televisor de la sala tenía el audio desincronizado y la imagen se congelaba. Fonsec determinó que era un problema en la tarjeta principal y lo reparó. Quedó funcionando correctamente por un precio justo. Técnico confiable."', a:'ES', n:'Eduardo Salazar', v:'📺 Televisor LG'},
  {s:'★★★★☆', t:'"Llevé mi Motorola que no cargaba. Era el circuito de carga. Fonsec lo reparó bien, aunque la entrega me demoró un día más de lo estimado inicialmente. El trabajo quedó bien hecho. Servicio técnico responsable."', a:'MC', n:'Marisol Cano', v:'📱 Motorola'},
  {s:'★★★★★', t:'"Profesor universitario: hice formateo con Fonsec y me activó Windows legal. Todo el proceso fue claro, me explicó cada paso y el equipo quedó funcionando muy rápido. Ya no se traba como antes. Excelente para mi trabajo académico."', a:'AR', n:'Andrés Felipe Ruiz', v:'🖥️ Formateo'},
  {s:'★★★★★', t:'"Estudiante de ingeniería: el puerto HDMI de mi Nintendo Switch se dañó y pensaba en comprar otra consola. Fonsec la soldó y quedó funcionando como nueva. Me mostró todo el proceso en video. Trabajo serio y honesto. Buen nivel técnico."', a:'VO', n:'Valeria Ospina', v:'🎮 Nintendo Switch'},
  {s:'★★★★★', t:'"Comerciante: el cargador y el micrófono de mi Redmi dejaron de funcionar. Fonsec revisó el equipo y encontró que era el flex del micrófono. Lo reemplazó y todo volvió a funcionar correctamente. Servicio rápido y efectivo."', a:'JM', n:'Jorge Iván Mena', v:'📱 Redmi'},
  {s:'★★★★★', t:'"Diseñador gráfico: mi PC gamer se apagaba solo mientras jugaba. Era el cooler dañado y la pasta térmica reseca. Fonsec lo limpió, cambió el cooler y ahora aguanta sesiones largas sin sobrecalentarse. Me salvó mi equipo de trabajo."', a:'SF', n:'Sebastián Forero', v:'🖥️ PC Gamer'},
  {s:'★★★★½', t:'"Fonsec cambió la pantalla de mi Huawei y de paso revisó la batería, que ya no duraba. El trabajo fue bueno y el precio razonable. Solo tuve que esperar un momento porque había otros clientes. Servicio ordenado."', a:'NP', n:'Natalia Pineda', v:'📱 Huawei'},
  {s:'★★★★★', t:'"Llevé una impresora que ni siquiera encendía. Resultó que el problema era la tarjeta madre. Fonsec la revisó y la reparó. Nadie más me había podido ayudar con ese equipo. Competencia técnica destacada."', a:'CA', n:'Claudia Amarís', v:'🖨️ Impresora'},
  {s:'★★★★★', t:'"Dueño de cafetería: mi televisor TCL no daba imagen pero sí sonido. Era la retroiluminación; Fonsec cambió los LEDs y la imagen quedó espectacular. Pagó una fracción de lo que cuesta uno nuevo. Economía justa y buen trabajo."', a:'RV', n:'Ramiro Velásquez', v:'📺 TV TCL'},
  {s:'★★★★★', t:'"Arquitecto: hice diagnóstico a mi laptop porque se apagaba constantemente. Fonsec me explicó que el sensor de temperatura estaba dañado y que el resto del equipo estaba bien. No me vendió piezas innecesarias. Transparencia en el servicio."', a:'WT', n:'Wilson Tuirán', v:'💻 Laptop'},
  {s:'★★★★☆', t:'"Mi PlayStation 5 no encendía. Fonsec revisó el equipo y encontró que era la fuente de poder. La reparó y me dio garantía. Tuve que volver un segundo día porque la pieza había que solicitarla. Servicio técnico responsable."', a:'DC', n:'David Cardona', v:'🎮 PlayStation 5'},
  {s:'★★★★★', t:'"Madre de familia: compré la licencia de Office para el computador de mi hija para la universidad. Fonsec me la activó rápido y me ayudó a instalar todo. El servicio fue ágil, claro y sin complicaciones. Facilitó las tareas de mi hija."', a:'MA', n:'Milena Atehortúa', v:'💻 Office 2027'},
  {s:'★★★★★', t:'"Estudiante de medicina: mi celular se apagaba y recalentaba con facilidad. Fonsec le hizo una limpieza general y encontró el procesador lleno de polvo. Después de la limpieza el equipo volvió a funcionar con normalidad. Buen diagnóstico."', a:'NR', n:'Nicolás Rendón', v:'📱 Celular'},
  {s:'★★★★★', t:'"Empresaria: llevé mi PC que estaba lleno de virus y funcionaba muy lento. Fonsec lo formateó, le instaló un SSD y dejó todo optimizado. Ahora el equipo responde mucho mejor. Servicio eficiente para negocios."', a:'AP', n:'Angélica Pardo', v:'🖥️ PC'},
  {s:'★★★★★', t:'"Contador público: el teclado de mi laptop tenía teclas pegadas y no respondía bien. Fonsec lo desarmó, lo limpió a fondo y quedó funcionando perfecto. Me sorprendió el nivel de detalle del trabajo. Servicio técnico preciso."', a:'OL', n:'Óscar Darío Londoño', v:'💻 Laptop Dell'},
  {s:'★★★★☆', t:'"Mi impresora marcaba un error genérico sin explicación clara. Resultó ser el firmware; Fonsec lo actualizó y el problema se resolvió. Todo bien, aunque el diagnóstico tardó porque era un caso poco común. Técnico paciente."', a:'ER', n:'Eduardo Ramírez', v:'🖨️ Impresora Epson'},
  {s:'★★★★★', t:'"Dueña de droguería: mi televisor Hisense se quedaba en pantalla negra. Era la tarjeta principal; Fonsec la revisó y la reparó sin necesidad de cambiarla completa. Me ahorró una reparación mucho más costosa. Economía inteligente."', a:'MS', n:'Mónica del Socorro', v:'📺 TV Hisense'},
  {s:'★★★★★', t:'"Fonsec me cambió la pantalla de mi Xiaomi y de paso revisó la batería, que ya no duraba. El equipo quedó funcionando correctamente y con garantía. La atención por WhatsApp fue muy rápida. Servicio ágil y profesional."', a:'KM', n:'Katherine Montoya', v:'📱 Xiaomi'},
  {s:'★★★★★', t:'"Llevé mi notebook Toshiba que no encendía. El problema era la tarjeta madre; Fonsec la reparó y el equipo volvió a funcionar. Pensé que era pérdida total, pero me lo salvaron. Técnico capacitado."', a:'AP', n:'Alvaro Peña', v:'💻 Laptop Toshiba'},
  {s:'★★★★★', t:'"Se dañó un lado de mi audífono. Fonsec lo abrió, soldó la conexión y quedó funcionando otra vez. Me cobraron menos de lo que costaban unos nuevos. Servicio muy bueno y honesto. Economía destacada."', a:'IC', n:'Ingrid Castellanos', v:'🎧 Audífonos'},
  {s:'★★★★☆', t:'"Mi PC tenía el sistema operativo dañado. Fonsec lo formateó e instaló todo de nuevo. El resultado fue muy bueno, aunque tuve que esperar un par de días porque el caso era más complejo. Valió la pena. Trabajo responsable."', a:'JC', n:'Johnatan Ceballos', v:'🖥️ PC'},
  {s:'★★★★★', t:'"Mi Motorola se apagaba con facilidad. Fonsec revisó el equipo, encontró un problema de batería y le instaló una nueva. El trabajo fue rápido y el precio justo. Servicio técnico rápido y claro."', a:'JA', n:'Jaime Andrés Ossa', v:'📱 Motorola'},
  {s:'★★★★★', t:'"Dueña de imprenta: la impresora de mi negocio no tomaba el papel. Era el rodillo de agarre; Fonsec lo reemplazó y quedó funcionando perfecto. Me explicó claramente cuál era el problema. Técnico que explica bien."', a:'DM', n:'Doris Molina', v:'🖨️ Impresora'},
  {s:'★★★★★', t:'"Mi laptop gamer se sobrecalentaba mucho. Fonsec le hizo mantenimiento completo: cambio de pasta térmica y limpieza de ventiladores. Ahora soporta sesiones largas de juego sin problema. Buena optimización."', a:'FC', n:'Fabián Cano', v:'💻 Laptop Gamer'},
  {s:'★★★★★', t:'"El televisor de mi mamá no tenía sonido. Era un problema en la tarjeta de audio; Fonsec lo reparó y ahora funciona correctamente. Me explicó todo el proceso por WhatsApp antes de llevarlo. Servicio comunicativo."', a:'LA', n:'Luisa Fernanda Arias', v:'📺 Televisor'},
  {s:'★★★★☆', t:'"La pantalla táctil de mi celular respondía de forma irregular. Fonsec cambió el digitalizador y el equipo quedó bien. Todo correcto, solo que la pieza tuvo que pedirse y demoró un día. Servicio técnico ordenado."', a:'YC', n:'Yenifer Colorado', v:'📱 Celular'},
  {s:'★★★★★', t:'"Compré las licencias de Windows y Office juntas con Fonsec. Me las activó el mismo día e instaló todo en el PC nuevo. El servicio fue completo y rápido. Instalación profesional de software."', a:'OP', n:'Ómar Pinedo', v:'💻 Windows + Office'},
  {s:'★★★★★', t:'"Secretaria: el PC de mi oficina tenía virus y funcionaba muy lento. Fonsec lo formateó, instaló un antivirus adecuado y dejó el sistema estable. Ahora el trabajo de la oficina fluye sin interrupciones. Mejoró mi productividad."', a:'CV', n:'Carolina Vélez', v:'🖥️ PC Oficina'},
  {s:'★★★★★', t:'"Llevé mi iPad porque el puerto de carga estaba dañado. Fonsec lo reparó y quedó funcionando correctamente. Me sorprendió que supiera trabajar con tablets, no solo con celulares. Versatilidad técnica destacada."', a:'PR', n:'Paula Restrepo', v:'📱 iPad'},
  {s:'★★★★½', t:'"Mi Xbox One se reiniciaba sola. Fonsec le hizo mantenimiento completo y encontró que el ventilador estaba dañado. Lo reemplazó y el equipo quedó estable. Buena atención en general. Trabajo técnico competente."', a:'AC', n:'Andrés Camilo Zuluaga', v:'🎮 Xbox One'},
  {s:'★★★★★', t:'"Mi impresora no detectaba la red WiFi. Fonsec hizo el reset de red y la configuración desde cero. Ahora imprime directo desde el celular sin problema. Me ahorró comprar otra. Solución inteligente."', a:'WG', n:'Wilson García', v:'🖨️ Impresora'},
  {s:'★★★★★', t:'"La batería de mi notebook HP duraba solo veinte minutos. Fonsec le instaló una batería nueva y optimizó el sistema. Ahora dura toda la jornada de trabajo. Mejoró significativamente mi movilidad."', a:'MQ', n:'Marcela Quintero', v:'💻 Laptop HP'},
  {s:'★★★★★', t:'"Llevé un televisor que parpadeaba la imagen. Era la fuente de poder; Fonsec la reparó y quedó funcionando bien. El costo de la reparación fue mucho menor que comprar uno nuevo. Economía justa."', a:'AD', n:'Arturo Domínguez', v:'📺 Televisor'},
  {s:'★★★★★', t:'"Hice mantenimiento a mi PC gamer con Fonsec antes de empezar el año. Limpieza profunda, pasta térmica nueva y optimización del sistema. Ahora corre los juegos nuevos sin problemas. Preparación profesional."', a:'JO', n:'Juan Esteban Ochoa', v:'🖥️ Mantenimiento PC'},
  {s:'★★★★★', t:'"Mi celular perdía señal de internet constantemente. Fonsec revisó el equipo y encontró que el chip de señal estaba dañado. Lo reemplazó y la conexión quedó estable. Diagnóstico preciso y solución rápida."', a:'DR', n:'Diana Marcela Ruiz', v:'📱 Celular'}
];

const REVIEW_DECK_KEY = 'fonsec_review_deck_v1';
const REVIEW_SHOW_COUNT = 12;

function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function renderBaseReviews() {
  if (!reviewsGrid || !REVIEW_POOL.length) return;
  let seen = [];
  try { seen = JSON.parse(localStorage.getItem(REVIEW_DECK_KEY) || '[]'); } catch (_) { seen = []; }
  let unseen = REVIEW_POOL.map((_, i) => i).filter(i => seen.indexOf(i) === -1);
  if (unseen.length < REVIEW_SHOW_COUNT) {
    unseen = REVIEW_POOL.map((_, i) => i);
    seen = [];
  }
  const picked = shuffleArray(unseen).slice(0, REVIEW_SHOW_COUNT);
  try { localStorage.setItem(REVIEW_DECK_KEY, JSON.stringify(seen.concat(picked))); } catch (_) {}

  const frag = document.createDocumentFragment();
  picked.forEach(idx => {
    const r = REVIEW_POOL[idx];
    const card = document.createElement('div');
    card.className = 'review-card reveal';
    card.innerHTML = `<div class="review-stars">${r.s}</div><p class="review-text">${r.t}</p><div class="review-author"><div class="review-avatar">${r.a}</div><div><span class="review-name">${r.n}</span><span class="review-service">${r.v}</span></div></div>`;
    frag.appendChild(card);
    revealObs.observe(card);
  });
  reviewsGrid.appendChild(frag);
}
renderBaseReviews();

stars.forEach(star => {
  star.addEventListener('mouseenter', () => {
    const v = +star.dataset.value;
    stars.forEach(s => s.classList.toggle('hovered', +s.dataset.value <= v));
    if (ratingLabel) ratingLabel.textContent = starLabels[v];
  });
  star.addEventListener('mouseleave', () => {
    stars.forEach(s => s.classList.remove('hovered'));
    if (ratingLabel) ratingLabel.textContent = selectedRating > 0 ? starLabels[selectedRating] : 'Sin calificar';
  });
  star.addEventListener('click', () => {
    selectedRating = +star.dataset.value;
    stars.forEach(s => s.classList.toggle('active', +s.dataset.value <= selectedRating));
    if (ratingLabel)   ratingLabel.textContent = starLabels[selectedRating];
    if (ratingComWrap) ratingComWrap.style.display = 'flex';
    star.style.transform = 'scale(1.5)';
    setTimeout(() => star.style.transform = '', 300);
    starBurst(star);
  });
});

function starBurst(el) {
  const rect = el.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement('div');
    const angle = (i / 8) * 360;
    spark.style.cssText = `
      position:fixed; width:6px; height:6px; background:#f59e0b; border-radius:50%;
      left:${rect.left + rect.width/2}px; top:${rect.top + rect.height/2}px;
      pointer-events:none; z-index:99999;
      transform:translate(-50%,-50%); box-shadow:0 0 6px #f59e0b;
    `;
    document.body.appendChild(spark);
    const rad = (angle * Math.PI) / 180;
    const d   = 40 + Math.random() * 30;
    spark.animate([
      { transform:'translate(-50%,-50%) scale(1)', opacity:1 },
      { transform:`translate(calc(-50% + ${Math.cos(rad)*d}px), calc(-50% + ${Math.sin(rad)*d}px)) scale(0)`, opacity:0 }
    ],{ duration:600, easing:'ease-out' }).onfinish = () => spark.remove();
  }
}

if (submitRatingBtn) {
  submitRatingBtn.addEventListener('click', () => {
    if (!selectedRating) return;
    const comment = (ratingComInput && ratingComInput.value.trim()) || '¡Excelente servicio, muy profesional!';
    const safeComment = escapeReviewText(comment);
    const starStr = '★'.repeat(selectedRating) + '☆'.repeat(5 - selectedRating);

    try {
      const saved = JSON.parse(localStorage.getItem(REVIEWS_STORAGE_KEY) || '[]');
      saved.push({ rating: selectedRating, comment, createdAt: Date.now() });
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(saved.slice(-30)));
    } catch (_) {}
    const avatars = ['👨','👩','🧑','👦','👧','🧔','👩‍💻','👨‍💼'];
    const names   = ['Cliente Satisfecho','Usuario Nuevo','Visitante','Cliente Fonsec','Vecino de Soledad'];
    const card    = document.createElement('div');
    card.className = 'review-card new-review';
    card.innerHTML = `
      <div class="review-stars" style="color:#f59e0b">${starStr}</div>
      <p class="review-text">"${safeComment}"</p>
      <div class="review-author">
        <div class="review-avatar">${avatars[Math.floor(Math.random()*avatars.length)]}</div>
        <div>
          <span class="review-name">${names[Math.floor(Math.random()*names.length)]}</span>
          <span class="review-service">Calificación: ${selectedRating}/5</span>
        </div>
      </div>`;
    if (reviewsGrid) reviewsGrid.insertBefore(card, reviewsGrid.firstChild);
    stars.forEach(s => s.classList.remove('active'));
    selectedRating = 0;
    if (ratingLabel)   ratingLabel.textContent = '¡Gracias por tu reseña! 🙏';
    if (ratingComWrap) ratingComWrap.style.display = 'none';
    if (ratingComInput) ratingComInput.value = '';
    launchConfetti();
  });
}

// ── CONFETTI ─────────────────────────────────────────
function launchConfetti() {
  const colors = ['#00d4ff','#7c3aed','#10b981','#f59e0b','#ef4444','#a855f7'];
  for (let i = 0; i < 90; i++) {
    const c = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size  = Math.random() * 10 + 5;
    c.style.cssText = `
      position:fixed; width:${size}px; height:${size}px; background:${color};
      left:${Math.random()*100}vw; top:-20px;
      border-radius:${Math.random()>.5?'50%':'2px'};
      pointer-events:none; z-index:99999;
    `;
    document.body.appendChild(c);
    c.animate([
      { transform:'translateY(0) rotate(0deg)', opacity:1 },
      { transform:`translateY(100vh) translateX(${(Math.random()-.5)*200}px) rotate(${Math.random()*720}deg)`, opacity:0 }
    ],{ duration: Math.random()*2000+1000, easing:'ease-in' }).onfinish = () => c.remove();
  }
}

// ── COTIZAR FORM ─────────────────────────────────────
const cotizarForm = document.getElementById('cotizarForm');
const formSuccess = document.getElementById('formSuccess');
if (cotizarForm) {
  cotizarForm.addEventListener('submit', e => {
    e.preventDefault();
    const nombre    = document.getElementById('nombre').value.trim();
    const telefono  = document.getElementById('telefono').value.trim();
    const equipo    = document.getElementById('equipo').value;
    const descripcion = document.getElementById('descripcion').value.trim();
    if (!nombre || !telefono || !equipo || !descripcion) return;
    const btn = cotizarForm.querySelector('.btn-submit');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    btn.disabled  = true;
    const labels  = { pc:'🖥️ PC de Escritorio', laptop:'💻 Laptop', xbox:'🎮 Xbox', playstation:'🎮 PlayStation', celular:'📱 Celular', impresora:'🖨️ Impresora', televisor:'📺 Televisor / Pantalla', otro:'🔧 Otro' };
    setTimeout(() => {
      const msg = `Hola Fonsec Necesito de tu ayuda con un equipo\n\n📋 *COTIZACIÓN*\n👤 Nombre: ${nombre}\n📞 Teléfono: ${telefono}\n🖥️ Equipo: ${labels[equipo]||equipo}\n📝 Descripción: ${descripcion}`;
      window.open(`https://wa.me/573043469821?text=${encodeURIComponent(msg)}`, '_blank');
      cotizarForm.style.display = 'none';
      if (formSuccess) formSuccess.style.display = 'block';
      launchConfetti();
    }, 1400);
  });
}

// ── SMOOTH SCROLL SIMPLIFICADO ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 78;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
    
    // Smooth scroll básico sin efectos adicionales
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  });
});

// ── RIPPLE ON BUTTONS ────────────────────────────────
document.querySelectorAll('.btn, .card-btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const r    = this.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const rip  = document.createElement('span');
    rip.style.cssText = `
      position:absolute; width:${size}px; height:${size}px;
      background:rgba(255,255,255,0.25); border-radius:50%;
      left:${e.clientX-r.left-size/2}px; top:${e.clientY-r.top-size/2}px;
      transform:scale(0); pointer-events:none;
    `;
    this.appendChild(rip);
    rip.animate([{transform:'scale(0)',opacity:1},{transform:'scale(2)',opacity:0}],
      {duration:480,easing:'ease-out'}).onfinish = () => rip.remove();
  });
});

// ── ACTIVE NAV ON SCROLL OPTIMIZADO MÁXIMO ─────────────────────
const allSections = document.querySelectorAll('section[id]');
let lastScrollYNav = window.pageYOffset;
let tickingNav = false;
let navScrollTimeout;

// Optimización extrema para navegación activa
window.addEventListener('scroll', () => {
  lastScrollYNav = window.pageYOffset;
  if (!tickingNav) {
    window.requestAnimationFrame(() => {
      const sy = lastScrollYNav;
      allSections.forEach(sec => {
        const top = sec.offsetTop - 110;
        const lnk = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (lnk) lnk.style.color = (sy >= top && sy < top + sec.offsetHeight) ? '#00d4ff' : '';
      });
      tickingNav = false;
    });
    tickingNav = true;
  }
  
  // Throttle extremo para reducir carga
  clearTimeout(navScrollTimeout);
  navScrollTimeout = setTimeout(() => {
    tickingNav = false;
  }, 150);
}, { passive: true, capture: false });

// ── CONSOLE EASTER EGG ───────────────────────────────
console.log('%c⚡ FONSEC SYSTEM TECH', 'color:#00d4ff;font-family:monospace;font-size:22px;font-weight:bold;');
console.log('%cServicio Técnico Profesional | WhatsApp: +57 304 346 9821','color:#10b981;font-size:13px;');

/* ════════════════════════════════════════════════════
   SERVICE DETAIL MODAL
════════════════════════════════════════════════════ */
const SERVICE_DATA = {
  // PC & LAPTOPS
  'pc-preventivo': {
    icon: '🔧', title: 'Mantenimiento Preventivo',
    sub: 'Evita fallas futuras con una revisión completa de tu PC o laptop.',
    items: [
      '🧹 Limpieza interna profunda de polvo y residuos',
      '🌡️ Cambio de pasta térmica en CPU y GPU',
      '🔩 Revisión y ajuste de conexiones internas',
      '💨 Verificación del sistema de ventilación',
      '🔋 Revisión del estado de la batería (laptops)',
      '⚡ Prueba de voltajes y estabilidad del sistema',
    ]
  },
  'pc-correctivo': {
    icon: '🛠️', title: 'Mantenimiento Correctivo',
    sub: 'Identificamos y reparamos la falla que tiene tu equipo.',
    items: [
      '🔍 Diagnóstico completo de hardware y software',
      '🔄 Cambio de componentes dañados',
      '🌡️ Cambio de pasta térmica si es necesario',
      '🔧 Reparación de puertos y conectores',
      '✅ Prueba final de funcionamiento',
      '📋 Reporte detallado del trabajo realizado',
    ]
  },
  'pc-diagnostico': {
    icon: '🔍', title: 'Diagnóstico de Fallas',
    sub: 'Precio fijo $20.000 — Para todos los equipos sin excepción.',
    items: [
      '🖥️ Revisión completa de hardware (RAM, disco, CPU)',
      '💿 Análisis del sistema operativo y software',
      '🌡️ Medición de temperaturas y voltajes',
      '📊 Prueba de rendimiento general del equipo',
      '📋 Informe detallado con las fallas encontradas',
      '💰 Cotización del servicio de reparación sin compromiso',
    ]
  },
  'pc-discos': {
    icon: '💽', title: 'Revisión de Disco SSD / HDD',
    sub: 'Comprobamos la salud, velocidad y estado real de tu unidad de almacenamiento.',
    items: [
      '🩺 Lectura de salud y vida útil del SSD o HDD',
      '⚡ Prueba de velocidad y rendimiento',
      '🔍 Detección de sectores dañados y errores',
      '💾 Revisión de espacio, particiones y sistema',
      '📁 Orientación para respaldo y recuperación de datos',
      '🚀 Recomendación clara: reparar, optimizar o reemplazar',
    ]
  },
  'pc-windows': {
    icon: '💿', title: 'Instalación de Windows',
    sub: 'Instalamos Windows 7, 8, 10 u 11 según tu equipo y necesidad.',
    items: [
      '🪟 Windows 7, 8, 8.1, 10 y 11 disponibles',
      '💾 Instalación limpia y activada originalmente',
      '🔧 Instalación de todos los drivers necesarios',
      '📦 Paquete Office actualizado incluido (opcional)',
      '⚡ Configuración inicial optimizada',
      '🛡️ Instalación de antivirus recomendado',
    ]
  },
  'pc-recuperacion': {
    icon: '💾', title: 'Recuperación de Archivos',
    sub: 'Recuperamos tus fotos, documentos y datos importantes.',
    items: [
      '📸 Recuperación de fotos y videos',
      '📄 Recuperación de documentos y archivos',
      '💽 Análisis de disco duro dañado o formateado',
      '🔐 Recuperación de datos de USB y memorias SD',
      '☁️ Copia de seguridad en disco externo (adicional)',
      '✅ Entrega organizada de todos los archivos recuperados',
    ]
  },
  'pc-formateo': {
    icon: '🧹', title: 'Formateo Completo',
    sub: 'Tu PC como nuevo — limpio, rápido y sin problemas.',
    items: [
      '🗑️ Formateo completo del disco duro o SSD',
      '💿 Instalación limpia del sistema operativo',
      '🔧 Instalación de todos los drivers',
      '📦 Office y programas básicos instalados',
      '🛡️ Antivirus configurado',
      '⚡ PC optimizado para máximo rendimiento',
    ]
  },
  'pc-office': {
    icon: '📦', title: 'Paquete Office Original',
    sub: 'Suite de oficina completa y actualizada para tu PC.',
    items: [
      '📝 Microsoft Word actualizado',
      '📊 Microsoft Excel actualizado',
      '📊 Microsoft PowerPoint actualizado',
      '📧 Microsoft Outlook (opcional)',
      '✅ Activación original garantizada',
      '🔄 Actualizaciones automáticas incluidas',
    ]
  },
  'pc-office-promo': {
    icon: '🔥', title: '🔥 PROMO: Office 2027 + Windows',
    sub: 'Antes $122.000 → ¡AHORA SOLO $75.000! Licencia activada + pack completo + instalación incluida.',
    items: [
      '📦 Microsoft Office 2027 completo (Word, Excel, PowerPoint, OneNote)',
      '🪟 Licencia de Windows activada',
      '💾 Instalación y configuración incluidas',
      '🔄 Actualizaciones automáticas',
      '✅ Activación original garantizada',
      '⚡ Listo el mismo día en nuestro laboratorio',
    ]
  },
  'pc-virus': {
    icon: '🦠', title: 'Eliminación de Virus y Malware',
    sub: 'Limpiamos tu PC de virus, malware, spyware y amenazas.',
    items: [
      '🦠 Escaneo completo del sistema en busca de virus',
      '🛡️ Eliminación de malware, spyware y adware',
      '🔒 Instalación de antivirus profesional',
      '🧹 Limpieza de archivos infectados y temporales',
      '⚙️ Configuración de protección en tiempo real',
      '📊 Análisis de seguridad y recomendaciones',
    ]
  },
  'pc-optimizacion': {
    icon: '⚡', title: 'PC Optimizado al Máximo',
    sub: 'Hacemos que tu PC vuele aunque sea antiguo.',
    items: [
      '🚀 Desactivación de programas innecesarios al inicio',
      '🧹 Limpieza profunda de archivos temporales y basura',
      '💿 Desfragmentación y optimización del disco',
      '⚙️ Ajuste de configuraciones de rendimiento',
      '🛡️ Eliminación de virus, malware y spyware',
      '📊 Reporte de mejora en velocidad antes/después',
    ]
  },
  'pc-bateria': {
    icon: '🔋', title: 'Cambio de Batería de PC',
    sub: 'Batería nueva = vida extendida para tu computadora.',
    items: [
      '🔍 Diagnóstico del estado actual de la batería CMOS',
      '🔋 Batería de calidad garantizada para laptops y PC',
      '🔧 Reemplazo profesional sin dañar otros componentes',
      '⚡ Calibración de la nueva batería en BIOS',
      '📊 Prueba de duración y autonomía después del cambio',
      '✅ Garantía en la batería instalada',
    ]
  },
  'pc-fuente': {
    icon: '⚡', title: 'Arreglo de Fuentes ATX',
    sub: 'Fuentes de poder reparadas = energía estable y segura.',
    items: [
      '🔍 Diagnóstico completo de la fuente de alimentación',
      '🔧 Reemplazo de capacitores electrolíticos dañados',
      '⚡ Reparación de reguladores de voltaje (PWM)',
      '🌡️ Limpieza interna profunda de polvo y residuos',
      '💨 Cambio de pasta térmica en disipadores',
      '📊 Prueba de voltajes de rieles (+12V, +5V, +3.3V)',
      '🔌 Revisión y limpieza de conectores SATA, PCIe, ATX',
      '⚙️ Ajuste de ventiladores para mejor flujo de aire',
      '📋 Informe detallado del estado de la fuente',
      '✅ Garantía en el servicio de reparación',
    ]
  },
  // CONSOLAS
  'con-xbox1': {
    icon: '🕹️', title: 'Xbox One — Mantenimiento',
    sub: 'Servicio completo para tu Xbox One.',
    items: [
      '🧼 Limpieza interna profunda de polvo',
      '🌡️ Cambio de pasta térmica del procesador',
      '💨 Revisión y limpieza del sistema de ventilación',
      '🔧 Revisión de conectores y puertos HDMI',
      '💿 Diagnóstico de lector de discos',
      '✅ Prueba de funcionamiento con juego real',
    ]
  },
  'con-xbox360': {
    icon: '🕹️', title: 'Xbox 360 — Mantenimiento',
    sub: 'Reparamos y mantenemos tu Xbox 360.',
    items: [
      '🧼 Limpieza interna profunda',
      '🌡️ Cambio de pasta térmica',
      '🔴 Solución al error de los 3 aros rojos (RROD)',
      '💨 Revisión del ventilador',
      '💿 Revisión del lector de discos',
      '✅ Prueba completa de funcionamiento',
    ]
  },
  'con-ps': {
    icon: '🎮', title: 'PlayStation — Mantenimiento',
    sub: 'Servicio técnico completo para tu PlayStation.',
    items: [
      '🧼 Limpieza interna de polvo acumulado',
      '🌡️ Cambio de pasta térmica',
      '💨 Limpieza y revisión de ventiladores',
      '💿 Revisión del lector de discos Blu-ray',
      '🔧 Revisión de puertos USB y HDMI',
      '✅ Prueba con juego antes de entrega',
    ]
  },
  'con-joystick': {
    icon: '🔧', title: 'Cambio de Joystick / Control',
    sub: 'Reparamos o reemplazamos el joystick de tu control.',
    items: [
      '🕹️ Diagnóstico del control (stick drift, botones)',
      '🔧 Cambio de joystick analógico dañado',
      '🔘 Reparación de botones que no responden',
      '🔋 Revisión de la batería del control',
      '🧼 Limpieza interna del control',
      '✅ Prueba completa antes de entregar',
    ]
  },
  'con-diagnostico': {
    icon: '🔍', title: 'Diagnóstico de Consola',
    sub: 'Diagnóstico completo por solo $20.000.',
    items: [
      '🔌 Revisión de alimentación eléctrica',
      '📺 Prueba de salida de video HDMI',
      '💿 Verificación del lector de discos',
      '🌡️ Medición de temperatura interna',
      '🎮 Prueba de controles y puertos',
      '📋 Reporte con fallas encontradas y cotización',
    ]
  },
  'con-limpieza': {
    icon: '🧼', title: 'Limpieza Interna Profunda',
    sub: 'Tu consola silenciosa y fría como el primer día.',
    items: [
      '💨 Soplado y extracción de polvo acumulado',
      '🌡️ Cambio de pasta térmica obligatorio',
      '🔩 Desmontaje completo y limpieza de piezas',
      '💡 Revisión de luces indicadoras',
      '🧴 Limpieza de lentes del lector',
      '✅ Prueba de rendimiento térmico después',
    ]
  },
  // CELULARES
  'cel-pantalla': {
    icon: '📺', title: 'Cambio de Pantalla',
    sub: 'Pantalla nueva, táctil perfecto, colores vivos.',
    items: [
      '🔍 Diagnóstico previo completo del display',
      '📦 Pantalla de calidad garantizada',
      '🔧 Desmontaje y montaje profesional',
      '📱 Calibración del táctil después del cambio',
      '🛡️ Limpieza de cámara y altavoz',
      '✅ Garantía en la pantalla instalada',
    ]
  },
  'cel-pin': {
    icon: '🔌', title: 'Cambio de Pin de Carga',
    sub: 'Tu celular cargando perfectamente otra vez.',
    items: [
      '🔍 Diagnóstico del puerto de carga',
      '🔌 Cambio del conector USB-C / MicroUSB / Lightning',
      '🧹 Limpieza del puerto si hay suciedad',
      '⚡ Prueba de carga rápida si aplica',
      '🔋 Revisión del estado de la batería incluida',
      '✅ Prueba final con cargador original y genérico',
    ]
  },
  'cel-bateria': {
    icon: '🔋', title: 'Cambio de Batería',
    sub: 'Batería nueva = celular como nuevo.',
    items: [
      '🔍 Diagnóstico del estado actual de la batería',
      '🔋 Batería de calidad garantizada',
      '🔧 Cambio profesional sin dañar otros componentes',
      '⚡ Calibración de la nueva batería',
      '📊 Prueba de duración después del cambio',
      '✅ Garantía en la batería instalada',
    ]
  },
  'cel-diagnostico': {
    icon: '🔍', title: 'Diagnóstico de Celular',
    sub: 'Diagnóstico completo por solo $20.000.',
    items: [
      '📱 Revisión completa de hardware (pantalla, cámara, mic)',
      '🔋 Análisis del estado de la batería',
      '🔌 Revisión del puerto de carga',
      '🔊 Prueba de altavoces y micrófono',
      '📶 Verificación de antenas (WiFi, bluetooth, señal)',
      '📋 Informe detallado con cotización de reparación',
    ]
  },
  'cel-profundo': {
    icon: '🧠', title: 'Diagnóstico Profundo de Placa',
    sub: 'Revisión a nivel de componente electrónico de tu celular.',
    items: [
      '🔬 Análisis de placa base con microscopio',
      '⚡ Medición de voltajes y continuidad',
      '🔍 Detección de componentes quemados o cortocircuitados',
      '🧪 Prueba de carga, USB y circuito de potencia',
      '📋 Reporte detallado de la falla encontrada',
      '💰 Cotización exacta antes de cualquier reparación',
    ]
  },
  'cel-camara': {
    icon: '📷', title: 'Cambio de Cámara',
    sub: 'Cámara frontal o trasera nueva, con enfoque perfecto.',
    items: [
      '🔍 Diagnóstico de la cámara dañada',
      '📦 Módulo de cámara de calidad garantizada',
      '🔧 Cambio profesional sin dañar flex ni placa',
      '📸 Prueba de enfoque, video y fotos',
      '🧼 Limpieza de lente incluida',
      '✅ Garantía en el repuesto instalado',
    ]
  },
  'cel-fallas': {
    icon: '🩺', title: 'Reparación de Fallas Eléctricas',
    sub: 'No enciende, se apaga solo, calentamiento o fallas raras.',
    items: [
      '🔌 Revisión del circuito de carga y DC jack',
      '🔋 Análisis del circuito de batería y BMS',
      '🌡️ Solución de sobrecalentamiento',
      '⚡ Reparación de cortocircuitos en placa',
      '🔧 Revisión de botones de encendido y volumen',
      '✅ Prueba de funcionamiento completo',
    ]
  },
  'cel-otros': {
    icon: '🔧', title: 'Botones, Altavoces, Micrófono & Más',
    sub: 'El servicio que tu celular necesite, lo hacemos.',
    items: [
      '🔘 Reparación de botones físicos y flex',
      '🔊 Cambio de altavoces y auricular',
      '🎤 Revisión y cambio de micrófonos',
      '📶 Reparación de WiFi, Bluetooth y señal',
      '📶 Liberación de cuenta / FRP (según modelo)',
      '🧼 Limpieza general y mantenimiento',
    ]
  },
  // IMPRESORAS
  'imp-diagnostico': {
    icon: '🔍', title: 'Diagnóstico de Impresora',
    sub: 'Diagnóstico completo por solo $20.000 — Epson, Brother, HP, Canon.',
    items: [
      '🖨️ Revisión completa de mecánica y electrónica',
      '💧 Prueba de cabezal e inyectores',
      '📄 Impresión de prueba para evaluar calidad',
      '🔍 Detección de atascos, errores y códigos',
      '📋 Informe con fallas encontradas y cotización',
      '💰 Cotización del mantenimiento sin compromiso',
    ]
  },
  'imp-cabezal': {
    icon: '💧', title: 'Limpieza de Cabezal (Print Head)',
    sub: 'Cabezal limpio = impresión nítida y colores perfectos.',
    items: [
      '💧 Desmontaje y limpieza profunda del print head',
      '🚿 Destape de inyectores con solución ultrasónica',
      '🧪 Prueba de boquillas una por una',
      '🎨 Verificación de los 4 colores (CMYK)',
      '🧹 Limpieza de rieles, carro y sensores',
      '✅ Impresión de prueba final',
    ]
  },
  'imp-inyectores': {
    icon: '🚿', title: 'Inyectores Tapados / Desbloqueo',
    sub: 'Adiós a las líneas blancas y los colores faltantes.',
    items: [
      '🚿 Destape de inyectores tapados o secos',
      '💉 Limpieza con solución de limpieza profesional',
      '🧪 Tratamiento ultrasónico si es necesario',
      '📄 Prueba de impresión por color',
      '🔄 Calibración de cabezal incluida',
      '✅ Garantía en el destape realizado',
    ]
  },
  'imp-mantenimiento': {
    icon: '🔧', title: 'Mantenimiento Preventivo Profundo',
    sub: 'Tu impresora como nueva: limpia por dentro y por fuera.',
    items: [
      '🧼 Desarme parcial y limpieza profunda',
      '🌫️ Eliminación de polvo, tinta seca y residuos',
      '⚙️ Revisión de engranajes, correas y poleas',
      '🧴 Lubricación de partes móviles',
      '📄 Calibración y alineación de impresión',
      '✅ Prueba final completa',
    ]
  },
  'imp-tinta': {
    icon: '🎨', title: 'Limpieza de Manchas y Tinta',
    sub: 'Adiós a las manchas, rayas y empastes en tus impresiones.',
    items: [
      '🧴 Limpieza de rieles y carro de impresión',
      '💧 Eliminación de tinta seca acumulada',
      '🧽 Limpieza de rodillos y placas',
      '📄 Prueba de impresión sin manchas',
      '🔧 Ajuste de presión de impresión',
      '✅ Resultado: hojas limpias y uniformes',
    ]
  },
  'imp-hardware': {
    icon: '🛠️', title: 'Reparación de Hardware y Rodillos',
    sub: 'Reparamos la mecánica: rodillos, motores, sensores y más.',
    items: [
      '🔍 Diagnóstico de fallas mecánicas',
      '🛞 Cambio de rodillos de agarre y prensado',
      '⚙️ Reparación de motores y engranajes',
      '🔌 Revisión de sensores y fin de carrera',
      '🧲 Reparación de electroimanes (Brother)',
      '✅ Prueba de impresión y escaneo completo',
    ]
  },
  'imp-motherboard': {
    icon: '🧠', title: 'Reparación de Motherboard / Tarjeta Lógica',
    sub: 'Reparamos la placa lógica de tu impresora: el corazón del equipo.',
    items: [
      '🔍 Diagnóstico electrónico de la tarjeta lógica',
      '⚡ Medición de voltajes y señales en placa',
      '🔧 Reparación de componentes quemados o en corto',
      '💾 Recuperación de firmware y datos de calibración',
      '🧲 Revisión de electroimanes y drivers (Brother)',
      '✅ Prueba de impresión completa post-reparación',
    ]
  },
  'imp-software': {
    icon: '💿', title: 'Reset de Contadores y Firmware',
    sub: 'Reseteamos contadores de tinta y liberamos errores de firmware.',
    items: [
      '🔢 Reset de contadores de tinta (Epson/Brother)',
      '💾 Actualización de firmware cuando aplica',
      '🧹 Limpieza de datos corruptos de impresión',
      '🔧 Reparación de errores virtuales de la impresora',
      '📶 Reconfiguración de WiFi y red',
      '✅ Impresora funcionando sin avisos de error',
    ]
  },
  // TELEVISORAS
  'tv-diagnostico': {
    icon: '🔍', title: 'Diagnóstico de Televisor',
    sub: 'Sabemos exactamente qué tiene tu TV antes de cobrar.',
    items: [
      '⚡ Revisión de fuente de poder',
      '🖥️ Prueba de pantalla y retroiluminación',
      '💡 Test de tira de LEDs',
      '📡 Verificación de sintonizador y entradas',
      '🔊 Prueba de audio y parlantes',
      '📋 Cotización exacta del repuesto necesario',
    ]
  },
  'tv-pantalla': {
    icon: '🖥️', title: 'Cambio de Pantalla / Panel',
    sub: 'Pantalla nueva para tu televisor — imagen nítida otra vez.',
    items: [
      '🔍 Verificación de compatibilidad del panel',
      '🖥️ Panel LED / LCD / OLED según tu TV',
      '🔧 Cambio profesional con calificación de imagen',
      '🎨 Ajuste de colores y brillo',
      '📐 Verificación de convergencia y geometría',
      '✅ Garantía en el panel instalado',
    ]
  },
  'tv-leds': {
    icon: '💡', title: 'Cambio de Tira de LEDs',
    sub: '¿Imagen oscura, parpadeos o líneas? Es la tira de LEDs.',
    items: [
      '💡 Diagnóstico de retroiluminación LED',
      '🔧 Cambio de tira LED dañada (1 o 2 lados)',
      '🌈 LEDs RGB para modelos que lo requieren',
      '⚡ Prueba de brillo uniforme en toda la pantalla',
      '🧽 Limpieza de difusores y lentes',
      '✅ Pantalla brillando como el primer día',
    ]
  },
  'tv-tarjeta': {
    icon: '🧠', title: 'Revisión y Reparación de Tarjeta',
    sub: 'Reparamos tarjetas madre, T-CON, fuentes y placas de señal.',
    items: [
      '🧠 Revisión de tarjeta principal (mainboard)',
      '🔧 Reparación de T-CON y placa de señal',
      '💾 Recuperación de firmware y software',
      '⚡ Reparación de puertos HDMI, USB y audio',
      '🔥 Soldadura de precisión de componentes SMD',
      '✅ Prueba completa de todos los sistemas',
    ]
  },
  'tv-fuente': {
    icon: '⚡', title: 'Revisión de Fuente de Poder',
    sub: 'Fuente reparada = TV encendiendo y estable.',
    items: [
      '🔍 Diagnóstico completo de la fuente',
      '🔧 Reemplazo de capacitores y reguladores',
      '⚡ Reparación de circuitos de encendido (standby)',
      '🌡️ Verificación de voltajes de rieles',
      '💨 Limpieza de la placa de fuente',
      '✅ Prueba de estabilidad de energía',
    ]
  },
  'tv-soldadura': {
    icon: '🔥', title: 'Soldadura de Componentes (BGA)',
    sub: 'Soldadura profesional de chips y componentes de precisión.',
    items: [
      '🔥 Soldadura BGA de precisión con estación especializada',
      '🔧 Reballing de chips dañados',
      '⚙️ Reemplazo de procesadores de video',
      '💾 Recuperación de memoria flash',
      '🔬 Microscopio para inspección de soldaduras',
      '✅ Prueba exhaustiva post-soldadura',
    ]
  },
  'tv-software': {
    icon: '📡', title: 'Software, Firmware y Actualizaciones',
    sub: 'Resolvemos problemas de software sin cambiar hardware.',
    items: [
      '💾 Restauración de firmware de fábrica',
      '📡 Reconfiguración de canales y sintonizador',
      '🔧 Solución de pantalla azul, sin señal, congelamientos',
      '🧹 Eliminación de errores de software',
      '⚙️ Actualización de sistema cuando aplica',
      '✅ TV funcionando sin errores de software',
    ]
  },
};

// Modal open/close
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');

function openModal(svcKey) {
  const data = SERVICE_DATA[svcKey] || {
    icon: '🔧', title: 'Servicio Fonsec System Tech',
    sub: 'Este servicio incluye diagnóstico profesional, reparación especializada y garantía en el trabajo realizado.',
    items: ['🔍 Diagnóstico detallado del equipo','🛠️ Reparación profesional','✅ Prueba de funcionamiento','📋 Garantía en el servicio'],
  };
  document.getElementById('modalIcon').textContent  = data.icon;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalSub').textContent   = data.sub;
  const list = document.getElementById('modalList');
  list.innerHTML = data.items.map(i => `<li>${i}</li>`).join('');
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.svc-item').forEach(el => {
  el.addEventListener('click', () => openModal(el.dataset.svc));
});
if (modalClose)   modalClose.addEventListener('click', closeModal);
if (modalOverlay) modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });


/* ════════════════════════════════════════════════════
   HORARIO EN TIEMPO REAL — RELOJ LIVE + ESTADO ABIERTO/CERRADO
   Zona horaria: Colombia (UTC-5)
════════════════════════════════════════════════════ */

(function initHorarioLive() {

  // ── Horarios de atención (hora local Colombia) ────
  // Cada entrada: { days: [0-6 Sun=0], open: [h,m], close: [h,m] }
  const SCHEDULES = [
    { id: 'lun-jue', days: [1,2,3,4], open: [14,30], close: [17,0]  },
    { id: 'viernes', days: [5],        open: [9,0],  close: [16,30] },
    { id: 'sabado',  days: [6],        open: [9,0],  close: [15,30] },
  ];

  const DAYS_ES = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const MONTHS_ES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

  // DOM refs
  const liveTimeEl   = document.getElementById('liveTime');
  const liveDateEl   = document.getElementById('liveDate');
  const bannerEl     = document.getElementById('horarioStatusBanner');
  const bannerDotEl  = document.getElementById('statusBannerDot');
  const bannerTextEl = document.getElementById('statusBannerText');
  const bannerNextEl = document.getElementById('statusBannerNext');

  // Per-card refs keyed by schedule id
  const cardRefs = {};
  SCHEDULES.forEach(s => {
    cardRefs[s.id] = {
      card:     document.querySelector(`[data-schedule="${s.id}"]`),
      live:     document.getElementById(`hc-live-${s.id}`),
      status:   document.getElementById(`hs-${s.id}`),
      progress: document.getElementById(`hpf-${s.id}`),
    };
  });

  // ── Helpers ──────────────────────────────────────
  function toMins(h, m) { return h * 60 + m; }

  function pad(n) { return String(n).padStart(2, '0'); }

  function formatAMPM(h, m) {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hh = h % 12 || 12;
    return `${hh}:${pad(m)} ${ampm}`;
  }

  // Get current Colombia time (UTC-5)
  function getNowColombia() {
    // toLocaleString with timeZone is universally supported
    const opts = { timeZone: 'America/Bogota', hour12: false,
                   year:'numeric', month:'2-digit', day:'2-digit',
                   hour:'2-digit', minute:'2-digit', second:'2-digit' };
    const parts = new Intl.DateTimeFormat('en-US', opts).formatToParts(new Date());
    const get = type => parseInt(parts.find(p => p.type === type).value, 10);
    return {
      year:   get('year'),
      month:  get('month') - 1,  // 0-indexed
      day:    get('day'),
      hour:   get('hour') === 24 ? 0 : get('hour'),
      minute: get('minute'),
      second: get('second'),
      dow:    new Date(get('year'), get('month') - 1, get('day')).getDay(),
    };
  }

  // Find which schedule is currently open, if any
  function getCurrentSchedule(now) {
    const nowMins = toMins(now.hour, now.minute);
    return SCHEDULES.find(s =>
      s.days.includes(now.dow) &&
      nowMins >= toMins(s.open[0], s.open[1]) &&
      nowMins <  toMins(s.close[0], s.close[1])
    ) || null;
  }

  // Find next opening
  function getNextOpening(now) {
    const nowMins  = toMins(now.hour, now.minute);
    let bestDelta  = Infinity;
    let bestSched  = null;
    let bestDayOff = 0;

    for (let d = 0; d <= 7; d++) {
      const checkDow = (now.dow + d) % 7;
      SCHEDULES.forEach(s => {
        if (!s.days.includes(checkDow)) return;
        const openMins = toMins(s.open[0], s.open[1]);
        const delta    = d === 0
          ? (nowMins < openMins ? openMins - nowMins : Infinity)
          : (1440 * d - nowMins + openMins);
        if (delta < bestDelta) {
          bestDelta  = delta;
          bestSched  = s;
          bestDayOff = d;
        }
      });
      if (bestDelta < Infinity && d > 0) break;
    }

    if (!bestSched) return null;
    const dayName = DAYS_ES[(now.dow + bestDayOff) % 7];
    const timeStr = formatAMPM(bestSched.open[0], bestSched.open[1]);
    return bestDayOff === 0
      ? `Abre hoy a las ${timeStr}`
      : `Próxima apertura: ${dayName} ${timeStr}`;
  }

  // ── Main tick ────────────────────────────────────
  function tick() {
    const now = getNowColombia();

    // ── Update live clock display ─────────────────
    if (liveTimeEl) {
      liveTimeEl.textContent = formatAMPM(now.hour, now.minute) + ':' + pad(now.second)
        .replace(':' + pad(now.second), ''); // keep it to HH:MM AM/PM
      // Actually show HH:MM:SS AM/PM for live feel
      const h12 = now.hour % 12 || 12;
      const ampm = now.hour >= 12 ? 'PM' : 'AM';
      liveTimeEl.textContent = `${pad(h12)}:${pad(now.minute)}:${pad(now.second)} ${ampm}`;
    }
    if (liveDateEl) {
      liveDateEl.textContent = `${DAYS_ES[now.dow]} · ${now.day} ${MONTHS_ES[now.month]}`;
    }

    // ── Determine open/closed for each card ───────
    const openSched = getCurrentSchedule(now);

    SCHEDULES.forEach(s => {
      const refs      = cardRefs[s.id];
      if (!refs.card) return;

      const isThisDay = s.days.includes(now.dow);
      const nowMins   = toMins(now.hour, now.minute);
      const openMins  = toMins(s.open[0],  s.open[1]);
      const closeMins = toMins(s.close[0], s.close[1]);
      const isOpen    = openSched && openSched.id === s.id;

      // Toggle card classes
      refs.card.classList.toggle('is-open-now',   isOpen);
      refs.card.classList.toggle('is-closed-now', isThisDay && !isOpen);

      // Live indicator badge (only visible when currently open)
      if (refs.live) {
        refs.live.classList.toggle('visible', isOpen);
      }

      // Status text
      if (refs.status) {
        const dot  = refs.status.querySelector('.status-dot');
        const text = refs.status.querySelector('.hs-text');
        if (isOpen) {
          const minsLeft = closeMins - nowMins;
          const hLeft    = Math.floor(minsLeft / 60);
          const mLeft    = minsLeft % 60;
          const timeLeft = hLeft > 0 ? `${hLeft}h ${mLeft}m` : `${mLeft}m`;
          if (text) text.textContent = `Abierto · Cierra en ${timeLeft}`;
          if (dot)  { dot.style.background = 'var(--green)'; dot.style.boxShadow = '0 0 7px var(--green)'; dot.style.animation = 'blink 1.5s infinite'; }
          refs.status.style.background    = 'rgba(16,185,129,0.12)';
          refs.status.style.borderColor   = 'rgba(16,185,129,0.4)';
          refs.status.style.color         = 'var(--green)';
        } else if (isThisDay && nowMins < openMins) {
          const minsUntil = openMins - nowMins;
          const hu = Math.floor(minsUntil / 60);
          const mu = minsUntil % 60;
          if (text) text.textContent = `Abre en ${hu > 0 ? hu + 'h ' : ''}${mu}m`;
          if (dot)  { dot.style.background = '#f59e0b'; dot.style.boxShadow = '0 0 7px #f59e0b'; dot.style.animation = 'blink 1.5s infinite'; }
          refs.status.style.background  = 'rgba(245,158,11,0.1)';
          refs.status.style.borderColor = 'rgba(245,158,11,0.35)';
          refs.status.style.color       = '#f59e0b';
        } else {
          if (text) text.textContent = 'Cerrado hoy';
          if (dot)  { dot.style.background = '#ef4444'; dot.style.boxShadow = 'none'; dot.style.animation = 'none'; }
          refs.status.style.background  = 'rgba(239,68,68,0.09)';
          refs.status.style.borderColor = 'rgba(239,68,68,0.28)';
          refs.status.style.color       = '#f87171';
        }
      }

      // Progress bar (how far through today's open window)
      if (refs.progress) {
        let pct = 0;
        if (isThisDay && openMins > 0) {
          const totalWindow = closeMins - openMins;
          if (nowMins >= openMins && nowMins <= closeMins) {
            pct = Math.min(100, ((nowMins - openMins) / totalWindow) * 100);
          } else if (nowMins > closeMins) {
            pct = 100;
          }
        }
        refs.progress.style.width = pct.toFixed(1) + '%';
      }
    });

    // ── Sunday card: always show closed ─────────────
    const domingoCard   = document.querySelector('.hc-domingo');
    const domingoStatus = domingoCard && domingoCard.querySelector('.horario-status');
    if (domingoStatus) {
      const isSunday = now.dow === 0;
      if (isSunday) {
        domingoCard.classList.add('is-closed-now');
      }
    }

    // ── Global banner ──────────────────────────────
    if (bannerEl && bannerTextEl) {
      if (openSched) {
        const nowMins   = toMins(now.hour, now.minute);
        const closeMins = toMins(openSched.close[0], openSched.close[1]);
        const mLeft     = closeMins - nowMins;
        const hL = Math.floor(mLeft / 60), mL = mLeft % 60;
        const schName = {
          'lun-jue': 'Lunes–Jueves',
          'viernes': 'Viernes',
          'sabado':  'Sábado',
        }[openSched.id];

        bannerEl.className = 'horario-status-banner is-open';
        bannerTextEl.textContent = `✅ Abierto ahora — ${schName}`;
        if (bannerNextEl) {
          bannerNextEl.textContent = `Cierra en ${hL > 0 ? hL + 'h ' : ''}${mL}m`;
        }
      } else {
        const nextMsg = getNextOpening(now);
        bannerEl.className = 'horario-status-banner is-closed';
        bannerTextEl.textContent = '🔴 Cerrado en este momento';
        if (bannerNextEl) {
          bannerNextEl.textContent = nextMsg || '';
        }
      }
    }
  }

  // Run immediately then every second
  tick();
  setInterval(tick, 1000);

})();


/* ════════════════════════════════════════════════════
   FULL SITE 4K VISUAL UPGRADE — JavaScript
   Animated letters · Floating icons · Precio FX · Tilts
════════════════════════════════════════════════════ */

(function init4KUpgrade() {

  /* ── 1. FLOATING BACKGROUND TECH ICONS ─────────────
     Subtle icons drifting upward behind all content   */
  (function createFloatingIcons() {
    const wrap = document.createElement('div');
    wrap.id = 'floating-icons';
    document.body.appendChild(wrap);

    const icons = ['⚡','💻','🎮','📱','🔧','🖥️','🛠️','💾','🔋','📺','🕹️','🔌','⚙️','🖱️','💿'];
     const count = 4;

    for (let i = 0; i < count; i++) {
      const el  = document.createElement('div');
      el.className = 'float-icon';
      el.textContent = icons[Math.floor(Math.random() * icons.length)];
      const size  = Math.random() * 1.4 + 0.8;
      const left  = Math.random() * 100;
      const dur   = Math.random() * 22 + 18;
      const delay = Math.random() * 25;
      el.style.cssText = `
        left:${left}%;
        font-size:${size}rem;
        animation-duration:${dur}s;
        animation-delay:-${delay}s;
      `;
      wrap.appendChild(el);
    }
  })();


  /* ── 2. SECTION TITLES — CSS-only fade-in (no split) ──
     splitLetters removido: rompía textos en móvil.
     La animación se hace 100% en CSS con .reveal        */


  /* ── 3. EMOJI AUTO-ANIMATE ON SCROLL ENTER ──────────
     Add bounce class to emojis when their section enters */
  const emojiObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const emojis = entry.target.querySelectorAll(
        '.horario-emoji, .service-emoji, .step-icon, .proximo-icon, .cta-icon, .success-icon'
      );
      emojis.forEach((em, i) => {
        setTimeout(() => {
          const classes = ['emoji-bounce','emoji-float','emoji-spin','emoji-pulse'];
          // assign based on position for variety
          const cls = classes[i % classes.length];
          if (!em.classList.contains('emoji-bounce') &&
              !em.classList.contains('emoji-float')  &&
              !em.classList.contains('emoji-spin')   &&
              !em.classList.contains('emoji-pulse')) {
            em.classList.add(cls);
          }
        }, i * 120);
      });
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.section, .horario-section, .process-section, .cta-section').forEach(sec => {
    emojiObs.observe(sec);
  });


  /* ── 4. PRECIO SECTION — PARTICLE BURST + FLOATING COINS ─
     Triggers once when the price card enters the viewport   */
  const precioCard = document.querySelector('.precio-hero-card');

  function launchPrecioParticles() {
    if (!precioCard) return;
    const colors = ['#00d4ff','#a855f7','#10b981','#f59e0b','#ffffff'];
    const rect = precioCard.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;

    for (let i = 0; i < 14; i++) {
      const p = document.createElement('div');
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size  = Math.random() * 6 + 3;
      const angle = (Math.random() * 360 * Math.PI) / 180;
      const dist  = Math.random() * 180 + 80;
      p.style.cssText = `
        position:fixed;
        width:${size}px; height:${size}px;
        background:${color};
        border-radius:50%;
        left:${cx}px; top:${cy}px;
        pointer-events:none; z-index:99999;
        transform:translate(-50%,-50%);
        box-shadow:0 0 ${size*2}px ${color};
      `;
      document.body.appendChild(p);
      p.animate([
        { transform:'translate(-50%,-50%) scale(1)', opacity:1 },
        { transform:`translate(calc(-50% + ${Math.cos(angle)*dist}px), calc(-50% + ${Math.sin(angle)*dist}px)) scale(0)`, opacity:0 }
      ], { duration: Math.random()*900+600, easing:'cubic-bezier(0,0.9,0.57,1)' })
      .onfinish = () => p.remove();
    }
  }

  // Floating coins inside price card
  function addPriceCoins() {
    if (!precioCard) return;
    const coinEmojis = ['💰','💵','✨','⭐','💎','🔥','⚡'];
    for (let i = 0; i < 3; i++) {
      const coin = document.createElement('div');
      coin.className = 'price-coin';
      coin.textContent = coinEmojis[Math.floor(Math.random() * coinEmojis.length)];
      const dur   = Math.random() * 4 + 4;
      const delay = Math.random() * 5;
      const left  = Math.random() * 80 + 10;
      coin.style.cssText = `
        left:${left}%;
        bottom:0;
        animation-duration:${dur}s;
        animation-delay:-${delay}s;
      `;
      precioCard.style.position = 'relative';
      precioCard.appendChild(coin);
    }
  }

  let precioBurst = false;
  const precioObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || precioBurst) return;
      precioBurst = true;
      addPriceCoins();
       setTimeout(launchPrecioParticles, 400);
    });
  }, { threshold: 0.5 });

  if (precioCard) precioObs.observe(precioCard);


  /* ── 5. EFECTOS DE HOVER LIGEROS ─────────────────────
     Se elimina el tilt 3D y los destellos automáticos:
     ambos ejecutaban trabajo en cada movimiento del mouse. */

  function spawnSparkles(parent, count) {
    const rect   = parent.getBoundingClientRect();
    const colors = ['#00d4ff','#a855f7','#f59e0b','#10b981','#ffffff'];
    for (let i = 0; i < count; i++) {
      const s = document.createElement('div');
      const c = colors[Math.floor(Math.random() * colors.length)];
      const sz = Math.random() * 5 + 2;
      s.style.cssText = `
        position:fixed;
        width:${sz}px; height:${sz}px;
        background:${c}; border-radius:50%;
        left:${rect.left + Math.random() * rect.width}px;
        top:${rect.top  + Math.random() * rect.height}px;
        pointer-events:none; z-index:99999;
        box-shadow:0 0 ${sz*2}px ${c};
      `;
      document.body.appendChild(s);
      s.animate([
        { transform:'translate(0,0) scale(1)', opacity:1 },
        { transform:`translate(${(Math.random()-.5)*60}px, ${-Math.random()*60-20}px) scale(0)`, opacity:0 }
      ], { duration: Math.random()*500+400, easing:'ease-out' })
      .onfinish = () => s.remove();
    }
  }


  /* ── 6. PRECIO NUMBER — CLICK BURST ────────────────── */
  const precioNum = document.querySelector('.precio-num');
  if (precioNum) {
    precioNum.style.cursor = 'pointer';
    precioNum.addEventListener('click', () => {
      launchPrecioParticles();
      precioNum.animate([
        { transform:'scale(1)' },
        { transform:'scale(1.2)' },
        { transform:'scale(0.95)' },
        { transform:'scale(1.05)' },
        { transform:'scale(1)' }
      ], { duration:500, easing:'cubic-bezier(0.34,1.56,0.64,1)' });
    });
  }


  /* ── 7. SCROLL PROGRESS BAR — REMOVIDO ───────────────
     Quitado por petición: la barrita de arriba molestaba  */


  /* ── 8. SECTION HEADERS — GLOW AURA ON ENTER ──────── */
  const headerObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const header = entry.target;
      header.style.transition = 'text-shadow 0.6s ease';
      const title = header.querySelector('.section-title');
      if (title) {
        title.style.filter = 'drop-shadow(0 0 30px rgba(0,212,255,0.4))';
        setTimeout(() => { title.style.filter = ''; }, 1200);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.section-header').forEach(h => headerObs.observe(h));


  /* ── 9. WORK CARDS — STAGGER ENTRANCE ─────────────── */
  document.querySelectorAll('.trabajo-card').forEach((card, i) => {
    card.style.transitionDelay = (i * 0.08) + 's';
  });


  /* ── 10. NAV LINKS — NEON RIPPLE ON HOVER ───────────── */
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
      this.style.textShadow = '0 0 12px rgba(0,212,255,0.6)';
    });
    link.addEventListener('mouseleave', function() {
      this.style.textShadow = '';
    });
  });


  /* ── 11. PROXIMO ITEMS — STAGGER ENTRANCE ─────────── */
  document.querySelectorAll('.proximo-item').forEach((item, i) => {
    item.style.animation = `fadeUp 0.6s ${i * 0.2}s ease both`;
  });


  /* ── 12. FOOTER — LOGO SPIN ON CLICK ───────────────── */
  const footerLogo = document.querySelector('.footer-logo');
  if (footerLogo) {
    footerLogo.addEventListener('click', () => {
      footerLogo.animate([
        { transform:'rotate(0deg) scale(1)' },
        { transform:'rotate(360deg) scale(1.2)' },
        { transform:'rotate(360deg) scale(1)' }
      ], { duration:700, easing:'cubic-bezier(0.34,1.56,0.64,1)' });
      spawnSparkles(footerLogo.parentElement, 10);
    });
  }

})(); // end init4KUpgrade


/* ════════════════════════════════════════════════════
   PERFORMANCE PATCH — 120fps Optimizations
   Runs AFTER all other scripts to override heavy defaults
════════════════════════════════════════════════════ */
(function perfPatch() {

  /* ── 1. REDUCE PARTICLE COUNT TO 30 (was 55) ─────── */
  const pBg = document.getElementById('particles-bg');
  if (pBg) {
    // Remove every other particle
    const all = Array.from(pBg.querySelectorAll('.particle'));
    all.forEach((p, i) => { if (i >= 4) p.remove(); });
  }

  /* ── 2. REDUCE FLOATING ICONS (decoración ligera) ──── */
  const fIcons = document.getElementById('floating-icons');
  if (fIcons) {
    const all = Array.from(fIcons.querySelectorAll('.float-icon'));
    all.forEach((el, i) => { if (i >= 4) el.remove(); });
  }

  /* ── 3. PAUSE ANIMATIONS WHEN TAB IS HIDDEN ─────────
     Saves GPU entirely when user switches tabs          */
  document.addEventListener('visibilitychange', () => {
    const paused = document.hidden ? 'paused' : 'running';
    document.querySelectorAll(
      '.particle, .float-icon, .hero-logo-ring, .hc-emoji-ring, .icon-ring'
    ).forEach(el => {
      el.style.animationPlayState = paused;
    });
  });

  /* ── 4. PAUSE RING ANIMATIONS WHEN OFF-SCREEN ────────
     IntersectionObserver stops GPU work outside viewport */
  const ringPauseObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const rings = entry.target.querySelectorAll(
        '.hero-logo-ring, .hc-emoji-ring, .icon-ring, .live-pulse-ring'
      );
      const state = entry.isIntersecting ? 'running' : 'paused';
      rings.forEach(r => { r.style.animationPlayState = state; });
    });
  }, { rootMargin: '100px' });

  document.querySelectorAll('.hero, .horario-section, .servicios').forEach(sec => {
    ringPauseObs.observe(sec);
  });

  /* ── 5. DEFER COIN ANIMATIONS (only if card visible) ─ */
  const coins = document.querySelectorAll('.price-coin');
  coins.forEach(c => { c.style.animationPlayState = 'paused'; });

  const coinObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const state = entry.isIntersecting ? 'running' : 'paused';
      entry.target.querySelectorAll('.price-coin').forEach(c => {
        c.style.animationPlayState = state;
      });
    });
  }, { threshold: 0.2 });

  const precioCard = document.querySelector('.precio-hero-card');
  if (precioCard) coinObs.observe(precioCard);

  /* ── 6. THROTTLE SCROLL EVENTS ──────────────────────
     Batch scroll handlers with rAF to prevent 60+ calls/sec */
  let scrollTicking = false;
  const origHandlers = [];

  // The active-nav scroll listener already uses passive — just wrap in rAF
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(() => { scrollTicking = false; });
      scrollTicking = true;
    }
  }, { passive: true });

  /* ── 7. LAZY-INIT SPARKLES (only on pointer devices) ─ */
  const isTouch = window.matchMedia('(hover: none)').matches;
  if (isTouch) {
    // IMPORTANTE: no clonar/reemplazar tarjetas en móvil.
    // Hacer cloneNode aquí desconectaba los IntersectionObserver y dejaba
    // los contadores en 0 y las reseñas con opacity:0.
    // En táctil simplemente no registramos efectos de hover pesados.
  }

  /* ── 8. USE CSS CONTAIN ON PARTICLE CONTAINER ─────── */
  if (pBg) {
    pBg.style.contain = 'strict';
    pBg.style.willChange = 'auto';
  }

  /* ── 9. REDUCE HORARIO GRID LINES ON LOW-END DEVICES ─ */
  const fps = (() => {
    // Quick device tier check via memory API (Chromium only)
    const mem = navigator.deviceMemory;
    return mem && mem <= 2 ? 'low' : 'high';
  })();

  if (fps === 'low') {
    const gridLines = document.querySelector('.horario-grid-lines');
    if (gridLines) gridLines.style.display = 'none';

    const bgAura = document.querySelector('.horario-bg-aura');
    if (bgAura) bgAura.style.display = 'none';

    // Reduce particles further
    if (pBg) {
      const ps = Array.from(pBg.querySelectorAll('.particle'));
       ps.forEach((p, i) => { if (i >= 5) p.remove(); });
    }
    if (fIcons) fIcons.style.display = 'none';
  }

  /* ── 10. FONT-DISPLAY SWAP FALLBACK ─────────────────
     If fonts haven't loaded, body already shows system font
     so page is usable immediately — no FOIT              */
  document.fonts.ready.then(() => {
    document.documentElement.classList.add('fonts-loaded');
  });

  /* ── 11. VIDEOS — cargar solo al acercarse y pausar fuera ── */
  const videoObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.preload = 'metadata';
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, { rootMargin: '220px 0px' });

  document.querySelectorAll('.trabajo-video').forEach(video => {
    videoObs.observe(video);
  });

})();
