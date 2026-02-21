// ── RAZONES ──────────────────────────────────────────────────────────
// Edita este array para personalizar las razones
const razones = [
  { texto: "Porque tu sonrisa es lo primero que pienso cuando me despierto.", emoji: "☀️" },
  { texto: "Porque me haces reír incluso en los días más difíciles.",          emoji: "😄" },
  { texto: "Porque hay algo en tu mirada que me hace sentir en casa.",        emoji: "🏠" },
  { texto: "Porque eres más fuerte de lo que tu crees.",                 emoji: "💪" },
  { texto: "Porque me enseña algo nuevo cada vez que hablamos.",              emoji: "✨" },
  { texto: "Porque tu forma de ver el mundo me hace verlo diferente.",        emoji: "🌍" },
  { texto: "Porque contigo el tiempo pasa más lento y más bonito.",          emoji: "⏳" },
  { texto: "Porque eres honesta, incluso cuando es difícil serlo.",             emoji: "🤍" },
  { texto: "Porque me cuidas sin que yo tenga que pedírselo.",                 emoji: "🫶" },
  { texto: "Porque eres única, irrepetible, imposible de olvidar.",             emoji: "💎" },
  { texto: "Porque tu voz es mi lugar favorito.",                             emoji: "🎵" },
  { texto: "Porque me haces querer ser mejor versión de mí mismo.",            emoji: "🌱" },
  { texto: "Porque incluso en silencio, estar contigo se siente perfecto.",  emoji: "🌙" },
  { texto: "Porque tienes una forma muy tuya de hacer todo especial.",         emoji: "🌟" },
  { texto: "Porque tu risa es contagiosa y no puedo evitar sonreír.",         emoji: "😊" },
  { texto: "Porque confías en mí, y eso vale más de lo que imagina.",          emoji: "🔒" },
  { texto: "Porque cada conversación contigo es mi parte favorita del día.", emoji: "💬" },
  { texto: "Porque me eligiste a mí, y eso es el mejor regalo que tengo.",      emoji: "🎁" },
  { texto: "Porque simplemente eres Phaython, y eso ya es razón suficiente.",   emoji: "🌹" },
];

// ── ESTADO ───────────────────────────────────────────────────────────
let orden    = [];
let indice   = 0;
let iniciado = false;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── ELEMENTOS ─────────────────────────────────────────────────────────
const btn          = document.getElementById('btnReveal');
const display      = document.getElementById('display');
const reasonText   = document.getElementById('reasonText');
const reasonEmoji  = document.getElementById('reasonEmoji');
const reasonNumber = document.getElementById('reasonNumber');
const progressFill = document.getElementById('progressFill');
const seenCount    = document.getElementById('seenCount');
const finalScreen  = document.getElementById('finalScreen');

// ── MOSTRAR RAZÓN ─────────────────────────────────────────────────────
btn.addEventListener('click', () => {
  if (!iniciado) {
    orden    = shuffle(razones);
    iniciado = true;
  }

  // Reiniciar si ya se vieron todas
  if (indice >= razones.length) {
    indice = 0;
    orden  = shuffle(razones);
    finalScreen.classList.remove('show');
    reasonText.classList.remove('hidden');
    reasonEmoji.classList.remove('hidden');
    btn.textContent      = 'Descubrir razón';
    seenCount.textContent = `${razones.length} razones esperando`;
  }

  const razon = orden[indice];
  indice++;

  // Ocultar con transición
  reasonText.classList.add('hidden');
  reasonEmoji.classList.add('hidden');

  setTimeout(() => {
    reasonText.textContent   = `"${razon.texto}"`;
    reasonEmoji.textContent  = razon.emoji;
    reasonNumber.textContent = `— razón ${indice} / ${razones.length} —`;

    reasonText.classList.remove('hidden');
    reasonEmoji.classList.remove('hidden');

    // Progreso
    progressFill.style.width = ((indice / razones.length) * 100) + '%';

    // Contador
    const restantes = razones.length - indice;
    if (restantes === 0) {
      seenCount.textContent = '¡Las conociste todas! 🌹';
      btn.textContent       = 'Volver a empezar';
      setTimeout(() => {
        reasonText.classList.add('hidden');
        reasonEmoji.classList.add('hidden');
        finalScreen.classList.add('show');
      }, 2000);
    } else {
      seenCount.textContent = `${restantes} razón${restantes !== 1 ? 'es' : ''} más por descubrir`;
    }

    // Flash en display
    display.classList.remove('flash');
    void display.offsetWidth;
    display.classList.add('flash');

  }, 250);

  // Animación del botón
  btn.classList.remove('spinning');
  void btn.offsetWidth;
  btn.classList.add('spinning');

  // Explosión de corazones
  spawnHearts(btn);
});

// ── EXPLOSIÓN DE CORAZONES ────────────────────────────────────────────
function spawnHearts(origin) {
  const rect   = origin.getBoundingClientRect();
  const cx     = rect.left + rect.width  / 2;
  const cy     = rect.top  + rect.height / 2;
  const emojis = ['♥', '❤', '🌹', '✿', '♡', '✦'];

  for (let i = 0; i < 12; i++) {
    const h     = document.createElement('div');
    h.className = 'heart-burst';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const angle = (Math.PI * 2 / 12) * i + (Math.random() - 0.5) * 0.5;
    const dist  = 60 + Math.random() * 80;

    h.style.cssText = `
      left: ${cx}px;
      top:  ${cy}px;
      --bx: ${Math.cos(angle) * dist}px;
      --by: ${Math.sin(angle) * dist}px;
      --br: ${(Math.random() - 0.5) * 360}deg;
      font-size:          ${14 + Math.random() * 16}px;
      animation-duration: ${0.6 + Math.random() * 0.5}s;
      color: hsl(${350 + Math.random() * 20}deg, 80%, ${55 + Math.random() * 20}%);
    `;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1200);
  }
}

// ── PARTÍCULAS DE FONDO ───────────────────────────────────────────────
const particlesEl = document.getElementById('particles');
const colors = [
  'rgba(192,57,43,0.4)',
  'rgba(201,168,76,0.3)',
  'rgba(255,100,100,0.3)',
];

function spawnParticle() {
  const p     = document.createElement('div');
  p.className = 'particle';
  const size  = 2 + Math.random() * 4;
  p.style.cssText = `
    left:               ${Math.random() * 100}vw;
    width:              ${size}px;
    height:             ${size}px;
    background:         ${colors[Math.floor(Math.random() * colors.length)]};
    animation-duration: ${8 + Math.random() * 10}s;
    animation-delay:    ${Math.random() * 5}s;
  `;
  particlesEl.appendChild(p);
  setTimeout(() => p.remove(), 20000);
}

for (let i = 0; i < 15; i++) setTimeout(spawnParticle, i * 300);
setInterval(spawnParticle, 1500);