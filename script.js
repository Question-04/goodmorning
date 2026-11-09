const burst = document.getElementById("burst");
const musicToggle = document.getElementById("musicToggle");
const sparkles = document.getElementById("sparkles");
const floaters = document.getElementById("floaters");
const reasonBox = document.getElementById("reasonBox");
const reasonText = document.getElementById("reasonText");
const mapProgress = document.getElementById("mapProgress");
const toMoments = document.getElementById("toMoments");
const momentImg = document.getElementById("momentImg");
const momentCaption = document.getElementById("momentCaption");
const momentDots = document.getElementById("momentDots");
const momentPrev = document.getElementById("momentPrev");
const momentNext = document.getElementById("momentNext");
const envelopeBtn = document.getElementById("envelopeBtn");
const loveLetter = document.getElementById("loveLetter");
const finale = document.getElementById("finale");
const nickRain = document.getElementById("nickRain");
const restartBtn = document.getElementById("restartBtn");
const flirtyBox = document.getElementById("flirtyBox");
const flirtyToast = document.getElementById("flirtyToast");
const confirmRestartBtn = document.getElementById("confirmRestartBtn");
const nickRotate = document.getElementById("nickRotate");

let audioCtx = null;
let ambientNodes = [];
let musicOn = false;
const openedHearts = new Set();
const litStars = new Set();
let momentIndex = 0;

const nicknames = ["my kuchupuchu", "my Rasmalai", "my pyara sa bachaa"];

const moments = [
  {
    src: "moments/01-close.jpg",
    caption: "This closeness… my favourite place with you. 💗",
  },
  {
    src: "moments/02-hands.jpg",
    caption: "Your hand in mine. That’s home, my kuchupuchu. 🤍",
  },
  {
    src: "moments/03-cafe.jpg",
    caption: "Us being silly and happy — I love this version of us. 🤭",
  },
  {
    src: "moments/04-hearts.jpg",
    caption: "My Rasmalai right next to me. Always choose this. 💙",
  },
  {
    src: "moments/05-green.jpg",
    caption: "Your smile next to mine… my pyara sa bachaa. 🌷",
  },
];

const flirtyLines = [
  "Hehe caught you pressing again… matlab pasand aa gaya na, my kuchupuchu? 🫣💙",
  "Aww so you liked feeling loved again, ahaaa? 🤭💗 My pyara sa bachaa… one more round? ✨",
  "Ufff bilkul… my Rasmalai wants another walk through my heart. Ready? 💗💙",
];

const rainNames = ["kuchupuchu", "Rasmalai", "pyara sa bachaa", "💙", "💗", "✨"];

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((screen) => {
    const match = screen.id === `screen-${id}`;
    screen.hidden = !match;
    screen.classList.toggle("is-active", match);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go]").forEach((btn) => {
  btn.addEventListener("click", () => {
    celebrate(btn);
    showScreen(btn.dataset.go);
  });
});

/* Nickname rotation on welcome */
let nickIndex = 0;
window.setInterval(() => {
  if (!nickRotate) return;
  nickIndex = (nickIndex + 1) % nicknames.length;
  nickRotate.textContent = nicknames[nickIndex];
}, 2200);

/* Love map */
document.querySelectorAll(".map-heart").forEach((heart) => {
  heart.addEventListener("click", () => {
    if (openedHearts.has(heart)) {
      reasonText.textContent = heart.dataset.reason;
      reasonBox.hidden = false;
      return;
    }
    openedHearts.add(heart);
    heart.classList.add("is-open");
    reasonText.textContent = heart.dataset.reason;
    reasonBox.hidden = false;
    const count = Math.min(openedHearts.size, 4);
    mapProgress.textContent = `${count} / 4 opened`;
    celebrate(heart, ["💗", "💙", "✨"]);
    if (openedHearts.size >= 4) toMoments.hidden = false;
  });
});

/* Moments carousel */
function renderMoment(index) {
  momentIndex = (index + moments.length) % moments.length;
  const moment = moments[momentIndex];
  momentImg.src = moment.src;
  momentImg.alt = moment.caption;
  momentCaption.textContent = moment.caption;
  [...momentDots.children].forEach((dot, i) => {
    dot.classList.toggle("is-active", i === momentIndex);
  });
}

moments.forEach((_, i) => {
  const dot = document.createElement("span");
  if (i === 0) dot.classList.add("is-active");
  momentDots.appendChild(dot);
});
renderMoment(0);

momentPrev.addEventListener("click", () => {
  renderMoment(momentIndex - 1);
  celebrate(momentPrev, ["💗", "✨"]);
});

momentNext.addEventListener("click", () => {
  renderMoment(momentIndex + 1);
  celebrate(momentNext, ["💙", "✨"]);
});

let touchStartX = 0;
const momentFrame = document.getElementById("momentFrame");
momentFrame.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);
momentFrame.addEventListener(
  "touchend",
  (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) renderMoment(momentIndex + 1);
    else renderMoment(momentIndex - 1);
  },
  { passive: true }
);

/* Envelope */
envelopeBtn.addEventListener("click", () => {
  celebrate(envelopeBtn, ["💌", "💙", "💗"]);
  envelopeBtn.hidden = true;
  loveLetter.hidden = false;
});

/* Finale hearts */
document.querySelectorAll(".star-heart").forEach((star, index) => {
  star.addEventListener("click", () => {
    if (star.classList.contains("is-lit")) return;
    star.classList.add("is-lit");
    litStars.add(index);
    celebrate(star, ["✨", "💗", "💙"]);
    if (litStars.size >= 5) {
      finale.hidden = false;
      nickRain.innerHTML = rainNames.map((n) => `<span>${n}</span>`).join("");
      celebrate(finale, ["💙", "💗", "✨", "🌷", "🤍"]);
    }
  });
});

/* Restart */
restartBtn.addEventListener("click", () => {
  const line = flirtyLines[Math.floor(Math.random() * flirtyLines.length)];
  flirtyToast.textContent = line;
  flirtyBox.hidden = false;
  restartBtn.hidden = true;
  celebrate(flirtyBox, ["🤭", "💗", "💙"]);
});

confirmRestartBtn.addEventListener("click", () => {
  openedHearts.clear();
  litStars.clear();
  momentIndex = 0;
  renderMoment(0);
  mapProgress.textContent = "0 / 4 opened";
  reasonBox.hidden = true;
  reasonText.textContent = "";
  toMoments.hidden = true;
  document.querySelectorAll(".map-heart").forEach((h) => h.classList.remove("is-open"));
  document.querySelectorAll(".star-heart").forEach((s) => s.classList.remove("is-lit"));
  envelopeBtn.hidden = false;
  loveLetter.hidden = true;
  finale.hidden = true;
  flirtyBox.hidden = true;
  flirtyToast.textContent = "";
  nickRain.innerHTML = "";
  restartBtn.hidden = false;
  celebrate(confirmRestartBtn, ["💗", "💙", "✨"]);
  showScreen("welcome");
});

/* Music */
function stopAmbient() {
  ambientNodes.forEach((node) => {
    try {
      node.stop();
    } catch (err) {
      /* noop */
    }
  });
  ambientNodes = [];
  musicOn = false;
  musicToggle.querySelector(".music-icon").textContent = "🔇";
  musicToggle.setAttribute("aria-pressed", "false");
}

function startAmbient() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  ambientNodes.forEach((node) => {
    try {
      node.stop();
    } catch (err) {
      /* noop */
    }
  });
  ambientNodes = [];
  const master = audioCtx.createGain();
  master.gain.value = 0.03;
  master.connect(audioCtx.destination);
  [261.63, 329.63, 392.0, 523.25].forEach((freq, index) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.value = 0.18 - index * 0.03;
    osc.connect(gain).connect(master);
    osc.start();
    ambientNodes.push(osc);
  });
  musicOn = true;
  musicToggle.querySelector(".music-icon").textContent = "🔊";
  musicToggle.setAttribute("aria-pressed", "true");
}

musicToggle.addEventListener("click", () => {
  try {
    if (musicOn) stopAmbient();
    else startAmbient();
  } catch (err) {
    stopAmbient();
  }
});

function decorate() {
  sparkles.innerHTML = "";
  floaters.innerHTML = "";
  const count = window.innerWidth < 700 ? 10 : 18;
  for (let i = 0; i < count; i += 1) {
    const star = document.createElement("span");
    star.className = "sparkle";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 70}%`;
    star.style.animationDelay = `${Math.random() * 3}s`;
    sparkles.appendChild(star);
  }
  const glyphs = ["🌷", "💗", "💙", "🤍", "🌸", "✨"];
  for (let i = 0; i < 7; i += 1) {
    const f = document.createElement("span");
    f.className = "floater";
    f.textContent = glyphs[i % glyphs.length];
    f.style.left = `${8 + Math.random() * 84}%`;
    f.style.top = `${15 + Math.random() * 55}%`;
    f.style.animationDelay = `${Math.random() * 4}s`;
    floaters.appendChild(f);
  }
}

function celebrate(el, extras = ["💗", "💙", "✨"]) {
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 8; i += 1) {
    const bit = document.createElement("span");
    bit.className = "burst-bit";
    bit.textContent = extras[i % extras.length];
    bit.style.left = `${cx}px`;
    bit.style.top = `${cy}px`;
    const angle = (Math.PI * 2 * i) / 8;
    bit.style.setProperty("--dx", `${Math.cos(angle) * (40 + Math.random() * 50)}px`);
    bit.style.setProperty("--dy", `${Math.sin(angle) * (40 + Math.random() * 50) - 30}px`);
    burst.appendChild(bit);
    window.setTimeout(() => bit.remove(), 1600);
  }
}

decorate();
window.addEventListener("resize", decorate);
