const state = {
  blush: 0,
  weskerKisses: 0,
  rebeccaKisses: 0,
  timeLeft: 420,
  glassesOn: true,
  manualGlasses: false,
  weskerOutfit: "bath",
  rebeccaOutfit: "medic",
  boxerPrint: "hearts",
  customText: "ну моя",
  lipColor: "#e11d48",
  voicePitch: 0.72,
  voiceRate: 0.96,
  sfxEnabled: true,
  slowMo: false,
  photoPaused: false,
  finaleActive: false,
  activeTab: "wesker",
  visitedZones: new Set(),
  unlockedAch: new Set(),
  marks: { wesker: [], rebecca: [] },
  qIndex: 0
};

const WESKER_ZONES = [
  { name: "нос", x: 50, y: 24 },
  { name: "щечки", x: 43, y: 27 },
  { name: "лоб", x: 50, y: 17 },
  { name: "шея", x: 50, y: 36 },
  { name: "грудь", x: 44, y: 47 },
  { name: "пресс", x: 50, y: 60 },
  { name: "губы", x: 50, y: 30 },
  { name: "целовать руки", x: 24, y: 63 },
  { name: "плечо", x: 32, y: 42 },
  { name: "облизать пресс", x: 53, y: 63 },
  { name: "укусить мочку", x: 61, y: 25 },
  { name: "оставить засос", x: 55, y: 37 }
];

const REBECCA_ZONES = [
  { name: "нос", x: 50, y: 26 },
  { name: "щечки", x: 42, y: 29 },
  { name: "лоб", x: 50, y: 19 },
  { name: "шея", x: 50, y: 39 },
  { name: "губы", x: 50, y: 32 },
  { name: "руки", x: 75, y: 62 },
  { name: "плечо", x: 66, y: 44 }
];

const GIFTS = [
  { id: "wine", label: "🍷 Бокал вина", gain: 12, line: "Красное вино перед докладом об Уроборосе... весьма недурно." },
  { id: "teddy", label: "🧸 Плюшевый мишка", gain: 14, line: "Плюшевый мишка? Даже в особняке Спенсера не было столь абсурдной улики." },
  { id: "robe", label: "👘 Шёлковый халат", gain: 16, line: "Шёлк... любопытный выбор для эволюции человека." },
  { id: "perfume", label: "🧴 Парфюм", gain: 13, line: "Аромат тонкий. Почти отвлекает от расчётов." },
  { id: "choco", label: "🍫 Конфеты-сердца", gain: 15, line: "Сладости? Не думай, что это ослабит мою бдительность." },
  { id: "roses", label: "💐 Букет роз", gain: 15, line: "Розы... на удивление точный штрих к моменту." },
  { id: "espresso", label: "☕ Эспрессо", gain: 10, line: "Крепкий эспрессо. Идеально для семиминутного раунда." },
  { id: "spareGlasses", label: "🕶️ Запасные очки", gain: 11, line: "Запасная пара? У меня всегда есть резервный план." },
  { id: "film", label: "📷 Фотоплёнка из стола S.T.A.R.S.", gain: 35, secret: true, line: "Откуда у тебя эта плёнка из моего стола в Раккун-Сити?! Ребекка в баскетбольной форме... недопустимо!" }
];

const INTERROGATION = [
  {
    q: "Что ты на самом деле скрывал в особняке Спенсера в горах Арклей?",
    a1: { text: "Испытание Тирана и предательство S.T.A.R.S.", gain: 16, reply: "Спенсер полагал, что достоин стать богом. Я лишь ускорил естественный отбор." },
    a2: { text: "Что тебя выведет из себя даже один взгляд", gain: 22, reply: "Хм... дерзко. Даже командиру отряда «Альфа» приходится признать твою настойчивость." }
  },
  {
    q: "Почему в ящике стола в офисе S.T.A.R.S. лежала фотоплёнка Ребекки?",
    a1: { text: "Секретный архив «Восходящего новичка»", gain: 24, reply: "Этот стол в R.P.D. должен был оставаться в тайне! Откуда ты знаешь о плёнке?!" },
    a2: { text: "Ребекка — медик «Браво», а ты всё равно краснеешь", gain: 20, reply: "Вундеркинд биохимии из отряда «Браво»... и при этом ты умудряешься смущать меня." }
  },
  {
    q: "Что важнее Уробороса в Раккун-Сити прямо сейчас?",
    a1: { text: "Полное глобальное насыщение", gain: 14, reply: "Мир ждёт нового порядка. Но сейчас моё внимание приковано к тебе." },
    a2: { text: "Остаться здесь ещё на семь минут", gain: 25, reply: "Семь минут... пожалуй, я продлю этот отчёт." }
  }
];

const ACHIEVEMENTS = [
  { id: "firstKiss", name: "Первый контакт" },
  { id: "sevenMin", name: "Семь минут" },
  { id: "all7Zones", name: "Все 7 зон" },
  { id: "glasses60", name: "Взгляд на 60%" },
  { id: "boxers80", name: "Стиль «ну моя» (80%)" },
  { id: "rebeccaKiss", name: "Медик «Браво»" },
  { id: "filmSecret", name: "Тайна стола S.T.A.R.S." },
  { id: "interrogationPro", name: "Допрос R.P.D." },
  { id: "gazeMaster", name: "Зрительный контакт" },
  { id: "giftCollector", name: "Щедрый агент" },
  { id: "slowMoFan", name: "Замедленный кадр" },
  { id: "finale100", name: "Финал 100%" }
];

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type) {
  if (!state.sfxEnabled) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);

  if (type === "typewriter") {
    osc.type = "square";
    osc.frequency.setValueAtTime(520 + Math.random() * 140, now);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    osc.start(now);
    osc.stop(now + 0.04);
  } else if (type === "inventory") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.09);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.start(now);
    osc.stop(now + 0.11);
  } else if (type === "trophy") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.1);
    osc.frequency.setValueAtTime(783.99, now + 0.2);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.start(now);
    osc.stop(now + 0.46);
  }
}

function speak(text, gender = "male") {
  playSound("typewriter");
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ru-RU";
  if (gender === "male") {
    utter.pitch = state.voicePitch;
    utter.rate = state.voiceRate;
  } else {
    utter.pitch = 1.28;
    utter.rate = Math.min(1.35, state.voiceRate + 0.08);
  }
  window.speechSynthesis.speak(utter);
}

function spawnFx(emoji) {
  const layer = document.getElementById("fxLayer");
  for (let i = 0; i < 5; i++) {
    const el = document.createElement("div");
    el.className = "floating-fx";
    el.textContent = emoji;
    el.style.left = (22 + Math.random() * 56) + "%";
    el.style.top = (28 + Math.random() * 44) + "%";
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1150);
  }
}

function unlockAch(id) {
  if (state.unlockedAch.has(id)) return;
  state.unlockedAch.add(id);
  playSound("trophy");
  renderAchievements();
}

function addMark(target, zoneObj) {
  const symbol = zoneObj.name.includes("засос") ? "🟣" : zoneObj.name.includes("укусить") ? "🦷" : "💋";
  state.marks[target].push({
    symbol,
    color: state.lipColor,
    x: zoneObj.x + (Math.random() * 5 - 2.5),
    y: zoneObj.y + (Math.random() * 5 - 2.5)
  });
  if (state.marks[target].length > 16) state.marks[target].shift();
}

function setDialogue(speaker, line, gender = "male") {
  document.getElementById("speakerName").textContent = speaker;
  document.getElementById("dialogueLine").textContent = line;
  speak(line, gender);
}

function drawBackground() {
  const svg = document.getElementById("stageBgSvg");
  if (state.weskerOutfit === "bath") {
    svg.innerHTML = `
      <defs>
        <linearGradient id="bathWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1e293b"/>
          <stop offset="60%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#1e1b2e"/>
        </linearGradient>
        <pattern id="tiles" width="60" height="40" patternUnits="userSpaceOnUse">
          <rect width="60" height="40" fill="none" stroke="rgba(148,163,184,0.12)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1100" height="460" fill="url(#bathWall)"/>
      <rect width="1100" height="460" fill="url(#tiles)"/>
      <rect x="260" y="32" width="580" height="240" rx="18" fill="#162033" stroke="#475569" stroke-width="4"/>
      <path d="M310 220 L410 70 M355 220 L455 70 M680 220 L770 85" stroke="rgba(255,255,255,0.09)" stroke-width="10" stroke-linecap="round"/>
      <rect x="0" y="340" width="1100" height="120" fill="#090d16" opacity="0.75"/>
    `;
  } else {
    svg.innerHTML = `
      <defs>
        <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#11131a"/>
          <stop offset="100%" stop-color="#06070b"/>
        </linearGradient>
      </defs>
      <rect width="1100" height="460" fill="url(#labWall)"/>
      <rect x="330" y="45" width="440" height="190" rx="10" fill="rgba(15,18,28,0.7)" stroke="rgba(225,29,72,0.25)" stroke-width="2"/>
      <text x="550" y="135" text-anchor="middle" fill="rgba(244,63,94,0.3)" font-size="32" font-weight="900" letter-spacing="8">UMBRELLA // UROBOROS</text>
      <rect x="0" y="365" width="1100" height="95" fill="#050609"/>
    `;
  }
}

function drawWesker() {
  const svg = document.getElementById("weskerSvg");
  const blushOp = state.blush >= 20 ? Math.min(0.85, state.blush / 95) : 0;
  const showTentacles = state.blush >= 35;
  const showBoxers = state.blush >= 80;
  const isTactical = state.weskerOutfit === "tactical";

  let boxerPattern = "";
  if (showBoxers) {
    if (state.boxerPrint === "roses") {
      boxerPattern = `<text x="135" y="348" text-anchor="middle" font-size="13">🌹 🌹 🌹</text>`;
    } else if (state.boxerPrint === "leopard") {
      boxerPattern = `
        <circle cx="98" cy="342" r="5" fill="#92400e"/>
        <circle cx="172" cy="342" r="5" fill="#92400e"/>
      `;
    } else {
      boxerPattern = `
        <text x="98" y="346" font-size="13">❤️</text>
        <text x="160" y="346" font-size="13">❤️</text>
      `;
    }
  }

  svg.innerHTML = `
    <defs>
      <linearGradient id="wSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f5cfb4"/>
        <stop offset="100%" stop-color="#dfa884"/>
      </linearGradient>
      <linearGradient id="wHair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </linearGradient>
      <linearGradient id="wCoat" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#27272a"/>
        <stop offset="100%" stop-color="#09090b"/>
      </linearGradient>
    </defs>

    <g class="tentacle-group" style="opacity:${showTentacles ? 0.95 : 0}; transition:opacity 0.35s;">
      <path d="M75 370 C10 310, 5 210, 48 130 C62 105, 42 75, 24 55" stroke="#09090b" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M75 370 C10 310, 5 210, 48 130 C62 105, 42 75, 24 55" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="10 14" fill="none"/>
      <path d="M195 370 C260 310, 265 210, 222 130 C208 105, 228 75, 246 55" stroke="#09090b" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M195 370 C260 310, 265 210, 222 130 C208 105, 228 75, 246 55" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="10 14" fill="none"/>
    </g>

    <path d="M72 162 C44 185, 36 245, 48 302 L72 302 C68 250, 74 205, 86 182 Z" fill="${isTactical ? '#18181b' : 'url(#wSkin)'}" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M198 162 C226 185, 234 245, 222 302 L198 302 C202 250, 196 205, 184 182 Z" fill="${isTactical ? '#18181b' : 'url(#wSkin)'}" stroke="#1e293b" stroke-width="1.5"/>
    <path d="M46 286 L73 286 L70 316 L48 316 Z" fill="#09090b"/>
    <path d="M197 286 L224 286 L222 316 L200 316 Z" fill="#09090b"/>

    <rect x="115" y="122" width="40" height="36" rx="10" fill="url(#wSkin)"/>

    ${isTactical ? `
      <path d="M76 154 Q135 144 194 154 L204 322 L66 322 Z" fill="url(#wCoat)" stroke="#3f3f46" stroke-width="2"/>
      <path d="M114 150 L135 195 L156 150" fill="none" stroke="#52525b" stroke-width="3"/>
      <line x1="135" y1="195" x2="135" y2="322" stroke="#3f3f46" stroke-width="2.5"/>
    ` : `
      <path d="M76 154 Q135 144 194 154 L188 322 L82 322 Z" fill="url(#wSkin)" stroke="#c68b66" stroke-width="1.5"/>
      <path d="M88 212 Q112 225 133 214 M182 212 Q158 225 137 214" stroke="#b97a56" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <line x1="135" y1="216" x2="135" y2="306" stroke="#b97a56" stroke-width="2"/>
      <path d="M114 238 Q135 243 156 238 M114 264 Q135 269 156 264 M116 290 Q135 295 154 290" stroke="#b97a56" stroke-width="2" fill="none"/>
    `}

    ${showBoxers ? `
      <path d="M82 318 L188 318 L194 392 L140 392 L135 365 L130 392 L76 392 Z" fill="#fff1f2" stroke="#fb7185" stroke-width="2.5"/>
      <rect x="82" y="316" width="106" height="12" rx="4" fill="#be123c"/>
      ${boxerPattern}
      <rect x="92" y="350" width="86" height="22" rx="8" fill="#e11d48"/>
      <text x="135" y="365" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="900">${state.customText}</text>
    ` : `
      <path d="M80 318 L190 318 L196 420 L141 420 L135 362 L129 420 L74 420 Z" fill="#111318" stroke="#27272a" stroke-width="2"/>
      <rect x="80" y="316" width="110" height="13" rx="3" fill="#27272a"/>
      <rect x="127" y="315" width="16" height="15" rx="2" fill="#a1a1aa"/>
    `}

    <path d="M97 56 C97 34, 173 34, 173 56 L171 104 C171 124, 152 136, 135 136 C118 136, 99 124, 99 104 Z" fill="url(#wSkin)" stroke="#c68b66" stroke-width="1.5"/>
    <path d="M94 68 C90 32, 118 20, 142 22 C166 24, 180 38, 176 68 C170 48, 156 42, 136 44 C116 46, 102 52, 94 68 Z" fill="url(#wHair)"/>

    <ellipse cx="113" cy="96" rx="11" ry="6" fill="#f43f5e" opacity="${blushOp}"/>
    <ellipse cx="157" cy="96" rx="11" ry="6" fill="#f43f5e" opacity="${blushOp}"/>

    <g style="opacity:${!state.glassesOn || state.blush >= 60 ? 1 : 0.25};">
      <circle cx="117" cy="80" r="6" fill="#ef4444"/>
      <circle cx="153" cy="80" r="6" fill="#ef4444"/>
      <circle cx="117" cy="80" r="2.5" fill="#fef2f2"/>
      <circle cx="153" cy="80" r="2.5" fill="#fef2f2"/>
    </g>

    <path d="M105 69 L126 73 M165 69 L144 73" stroke="#854d0e" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M135 78 L132 95 L138 97" stroke="#b97a56" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M123 112 Q135 ${state.blush >= 50 ? 108 : 117} 147 112" stroke="#9f1239" stroke-width="2.4" fill="none" stroke-linecap="round"/>

    <g style="opacity:${state.glassesOn ? 1 : 0}; transform:${state.glassesOn ? 'translateY(0)' : 'translateY(14px)'}; transition:all 0.25s;">
      <rect x="101" y="71" width="30" height="17" rx="5" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
      <rect x="139" y="71" width="30" height="17" rx="5" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
      <line x1="131" y1="77" x2="139" y2="77" stroke="#52525b" stroke-width="2.5"/>
    </g>

    ${!isTactical ? `
      <g transform="translate(142, 111) rotate(14)">
        <path d="M0 0 L34 6" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
        <circle cx="36" cy="6" r="8" fill="#e11d48"/>
      </g>
    ` : ''}
  `;
}

function drawRebecca() {
  const svg = document.getElementById("rebeccaSvg");
  const isSport = state.rebeccaOutfit === "sport";
  const blushOp = state.rebeccaKisses > 0 ? 0.78 : 0.15;

  svg.innerHTML = `
    <defs>
      <linearGradient id="rSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fde2ce"/>
        <stop offset="100%" stop-color="#ecc0a2"/>
      </linearGradient>
      <linearGradient id="rHair" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c3824"/>
        <stop offset="100%" stop-color="#2b170e"/>
      </linearGradient>
    </defs>

    <path d="M68 62 C62 32, 158 32, 152 62 L156 122 C142 132, 78 132, 64 122 Z" fill="url(#rHair)"/>
    <path d="M68 148 C48 172, 44 222, 54 268 L72 268 C68 225, 72 185, 80 168 Z" fill="url(#rSkin)"/>
    <path d="M152 148 C172 172, 176 222, 166 268 L148 268 C152 225, 148 185, 140 168 Z" fill="url(#rSkin)"/>
    <rect x="96" y="116" width="28" height="28" rx="8" fill="url(#rSkin)"/>

    ${isSport ? `
      <path d="M72 142 Q110 134 148 142 L152 268 L68 268 Z" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
      <text x="110" y="212" text-anchor="middle" fill="#ffffff" font-size="26" font-weight="900">12</text>
      <text x="110" y="232" text-anchor="middle" fill="#fecaca" font-size="10" font-weight="800">R.C. STARS</text>
    ` : `
      <path d="M72 142 Q110 134 148 142 L152 268 L68 268 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M76 144 L102 144 L102 254 L74 254 Z" fill="#15803d"/>
      <path d="M118 144 L144 144 L146 254 L118 254 Z" fill="#15803d"/>
      <rect x="128" y="172" width="12" height="4" fill="#ef4444"/>
      <rect x="132" y="168" width="4" height="12" fill="#ef4444"/>
    `}

    ${isSport ? `
      <path d="M70 268 L150 268 L154 326 L114 326 L110 298 L106 326 L66 326 Z" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
      <path d="M75 326 L75 370 M145 326 L145 370" stroke="url(#rSkin)" stroke-width="18" stroke-linecap="round"/>
    ` : `
      <path d="M70 268 L150 268 L154 370 L114 370 L110 304 L106 370 L66 370 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
    `}

    <path d="M78 58 C78 38, 142 38, 142 58 L140 98 C140 116, 124 126, 110 126 C96 126, 80 116, 80 98 Z" fill="url(#rSkin)"/>
    <path d="M76 68 C78 36, 142 36, 144 68 C134 52, 122 50, 110 64 C98 50, 86 52, 76 68 Z" fill="url(#rHair)"/>

    <circle cx="95" cy="82" r="5" fill="#15803d"/>
    <circle cx="125" cy="82" r="5" fill="#15803d"/>
    <ellipse cx="90" cy="94" rx="9" ry="5" fill="#fb7185" opacity="${blushOp}"/>
    <ellipse cx="130" cy="94" rx="9" ry="5" fill="#fb7185" opacity="${blushOp}"/>
    <path d="M101 107 Q110 114 119 107" stroke="#be123c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
  `;
}

function addBlush(amount, speaker = "Альберт Вескер", customLine = null, gender = "male") {
  state.blush = Math.max(0, Math.min(100, state.blush + amount));

  if (!state.manualGlasses) {
    state.glassesOn = state.blush < 60;
  }
  if (state.blush >= 60) unlockAch("glasses60");
  if (state.blush >= 80) unlockAch("boxers80");

  let line = customLine;
  if (!line) {
    if (state.blush < 30) {
      line = state.weskerOutfit === "tactical"
        ? "Любопытная тактика. Но я не упущу контроль над ситуацией."
        : "Хм... неплохой подход. Продолжай, посмотрим на что ты способна.";
    } else if (state.blush < 60) {
      line = "Уроборос даёт мне силу, но ты проверяешь мою выдержку.";
    } else if (state.blush < 80) {
      line = "Очки сняты... теперь ты видишь всё, что скрывалось за стеклом.";
    } else if (state.blush < 100) {
      line = "Не смотри так... даже я не ожидал такой реакции.";
    } else {
      line = "Сто процентов... ты превзошла все мои расчёты!";
    }
  }

  setDialogue(speaker, line, gender);
  spawnFx(state.blush >= 60 ? "🔥" : "💋");
  renderAll();

  if (state.blush >= 100 && !state.finaleActive) {
    triggerFinale();
  }
}

function triggerFinale() {
  state.finaleActive = true;
  unlockAch("finale100");
  document.getElementById("finalBanner").classList.add("show");

  const rebeccaUnit = document.getElementById("rebeccaUnit");
  const weskerUnit = document.getElementById("weskerUnit");
  const mult = state.slowMo ? 2.2 : 1;

  rebeccaUnit.style.transitionDuration = (0.45 * mult) + "s";
  weskerUnit.style.transitionDuration = (0.55 * mult) + "s";

  rebeccaUnit.style.transform = "translate(-125px, -85px) rotate(-14deg) scale(1.06)";
  weskerUnit.style.transform = "translate(-35px, 28px) rotate(-14deg)";

  setDialogue("Ребекка Чемберс", "Прыжок в атаку! Держись, Вескер!", "female");
  setTimeout(() => {
    if (!state.finaleActive) return;
    setDialogue("Альберт Вескер", "А-ах... что за приём... даже Уроборос не спасает от этого!", "male");
    spawnFx("💥");
    spawnFx("❤️");
    if (!state.photoPaused) {
      setTimeout(() => {
        if (!state.photoPaused && state.finaleActive) {
          rebeccaUnit.style.transform = "translate(-35px, 0px) rotate(0deg)";
          weskerUnit.style.transform = "translate(-18px, 16px) rotate(-6deg)";
        }
      }, 1100 * mult);
    }
  }, 480 * mult);
}

function resetFinalePose() {
  state.finaleActive = false;
  state.photoPaused = false;
  document.getElementById("btnPhotoPause").textContent = "⏸ Пауза кадра (Space)";
  document.getElementById("rebeccaUnit").style.transform = "";
  document.getElementById("weskerUnit").style.transform = "";
}

function renderStage() {
  drawBackground();
  drawWesker();
  drawRebecca();

  document.getElementById("steamLayer").style.opacity = String(0.2 + state.blush / 130);
  document.getElementById("blushBar").style.width = state.blush + "%";
  document.getElementById("blushPercent").textContent = state.blush + "%";
  document.getElementById("weskerKisses").textContent = state.weskerKisses;
  document.getElementById("rebeccaKisses").textContent = state.rebeccaKisses;

  const mins = String(Math.floor(state.timeLeft / 60)).padStart(2, "0");
  const secs = String(state.timeLeft % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${mins}:${secs}`;
  document.getElementById("achCount").textContent = `${state.unlockedAch.size} / ${ACHIEVEMENTS.length}`;

  const wMarks = document.getElementById("weskerMarks");
  wMarks.innerHTML = "";
  state.marks.wesker.forEach(mk => {
    const el = document.createElement("div");
    el.className = "lip-mark";
    el.textContent = mk.symbol;
    el.style.color = mk.color;
    el.style.left = mk.x + "%";
    el.style.top = mk.y + "%";
    wMarks.appendChild(el);
  });

  const rMarks = document.getElementById("rebeccaMarks");
  rMarks.innerHTML = "";
  state.marks.rebecca.forEach(mk => {
    const el = document.createElement("div");
    el.className = "lip-mark";
    el.textContent = mk.symbol;
    el.style.color = mk.color;
    el.style.left = mk.x + "%";
    el.style.top = mk.y + "%";
    rMarks.appendChild(el);
  });
}

function renderAchievements() {
  const list = document.getElementById("achList");
  list.innerHTML = "";
  ACHIEVEMENTS.forEach(a => {
    const pill = document.createElement("div");
    pill.className = "ach-pill" + (state.unlockedAch.has(a.id) ? " unlocked" : "");
    pill.textContent = (state.unlockedAch.has(a.id) ? "🏆 " : "🔒 ") + a.name;
    list.appendChild(pill);
  });
}

function renderDrawer() {
  const drawer = document.getElementById("drawerContent");
  drawer.innerHTML = "";

  if (state.activeTab === "wesker") {
    const colorRow = document.createElement("div");
    colorRow.className = "controls-inline";
    colorRow.innerHTML = `<label>Цвет помады / следов: <input type="color" id="lipPicker" value="${state.lipColor}"></label>`;
    drawer.appendChild(colorRow);

    const grid = document.createElement("div");
    grid.className = "grid-btns";
    WESKER_ZONES.forEach(zoneObj => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `💋 ${zoneObj.name}`;
      btn.onclick = () => {
        state.weskerKisses += 1;
        state.visitedZones.add(zoneObj.name);
        addMark("wesker", zoneObj);
        unlockAch("firstKiss");
        if (state.visitedZones.size >= 7) unlockAch("all7Zones");
        if (state.weskerKisses >= 7) unlockAch("sevenMin");
        addBlush(9, "Альберт Вескер", `Зона «${zoneObj.name}»... ты действительно знаешь, как нарушить мой самоконтроль.`);
      };
      grid.appendChild(btn);
    });
    drawer.appendChild(grid);
  } else if (state.activeTab === "rebecca") {
    const grid = document.createElement("div");
    grid.className = "grid-btns";
    REBECCA_ZONES.forEach(zoneObj => {
      const btn = document.createElement("button");
      btn.className = "act-btn";
      btn.textContent = `🌸 Ребекка: ${zoneObj.name}`;
      btn.onclick = () => {
        state.rebeccaKisses += 1;
        addMark("rebecca", zoneObj);
        unlockAch("rebeccaKiss");
        addBlush(8, "Ребекка Чемберс", `Ой! В «${zoneObj.name}»... Вескер, ты всё это видишь?!`, "female");
      };
      grid.appendChild(btn);
    });
    drawer.appendChild(grid);
  } else if (state.activeTab === "gifts") {
    const grid = document.createElement("div");
    grid.className = "grid-btns";
    GIFTS.forEach(g => {
      const btn = document.createElement("button");
      btn.className = "act-btn" + (g.secret ? " primary" : "");
      btn.textContent = g.label;
      btn.onclick = () => {
        unlockAch("giftCollector");
        if (g.id === "film") unlockAch("filmSecret");
        addBlush(g.gain, "Альберт Вескер", g.line);
      };
      grid.appendChild(btn);
    });
    drawer.appendChild(grid);
  } else if (state.activeTab === "interrogation") {
    const item = INTERROGATION[state.qIndex % INTERROGATION.length];
    const box = document.createElement("div");
    box.className = "mini-game";
    box.innerHTML = `
      <div style="font-weight:700;">Вопрос ${state.qIndex + 1}: ${item.q}</div>
      <div class="grid-btns">
        <button class="act-btn primary" id="ans1">${item.a1.text}</button>
        <button class="act-btn primary" id="ans2">${item.a2.text}</button>
        <button class="act-btn" id="nextQ">Следующий вопрос →</button>
      </div>
    `;
    drawer.appendChild(box);

    box.querySelector("#ans1").onclick = () => {
      unlockAch("interrogationPro");
      addBlush(item.a1.gain, "Альберт Вескер", item.a1.reply);
    };
    box.querySelector("#ans2").onclick = () => {
      unlockAch("interrogationPro");
      addBlush(item.a2.gain, "Альберт Вескер", item.a2.reply);
    };
    box.querySelector("#nextQ").onclick = () => {
      state.qIndex += 1;
      playSound("inventory");
      renderDrawer();
    };

    const gazeBox = document.createElement("div");
    gazeBox.className = "mini-game";
    gazeBox.innerHTML = `
      <div style="font-weight:700;">👁️ Мини-игра: Удерживай взгляд (нажми и удерживай кнопку)</div>
      <div class="gaze-track"><div class="gaze-fill" id="gazeFill"></div></div>
      <button class="act-btn primary" id="holdGazeBtn">Смотреть в глаза Вескеру</button>
    `;
    drawer.appendChild(gazeBox);

    let gazeProg = 0;
    let gazeTimer = null;
    const holdBtn = gazeBox.querySelector("#holdGazeBtn");
    const fillEl = gazeBox.querySelector("#gazeFill");

    const stopGaze = () => {
      clearInterval(gazeTimer);
      gazeTimer = null;
    };

    holdBtn.onmousedown = holdBtn.ontouchstart = (e) => {
      e.preventDefault();
      stopGaze();
      gazeTimer = setInterval(() => {
        gazeProg = Math.min(100, gazeProg + 6);
        fillEl.style.width = gazeProg + "%";
        if (gazeProg >= 100) {
          stopGaze();
          gazeProg = 0;
          fillEl.style.width = "0%";
          unlockAch("gazeMaster");
          addBlush(18, "Альберт Вескер", "Ты не отводишь взгляд... поразительная выдержка.");
        }
      }, 70);
    };
    window.addEventListener("mouseup", stopGaze);
    window.addEventListener("touchend", stopGaze);
  } else if (state.activeTab === "outfits") {
    const row = document.createElement("div");
    row.className = "controls-inline";
    row.innerHTML = `
      <button class="act-btn" id="wOutfitBtn">Вескер: ${state.weskerOutfit === "bath" ? "Ванная + роза" : "Тактический костюм"}</button>
      <button class="act-btn" id="rOutfitBtn">Ребекка: ${state.rebeccaOutfit === "medic" ? "Медик S.T.A.R.S." : "Баскетбол #12"}</button>
      <label>Принт трусов (80%):
        <select id="printSelect" class="act-btn">
          <option value="hearts" ${state.boxerPrint === "hearts" ? "selected" : ""}>Сердечки</option>
          <option value="roses" ${state.boxerPrint === "roses" ? "selected" : ""}>Розочки</option>
          <option value="leopard" ${state.boxerPrint === "leopard" ? "selected" : ""}>Леопард</option>
        </select>
      </label>
      <label>Надпись: <input type="text" id="customTextInput" value="${state.customText}" class="act-btn" style="width:120px;"></label>
    `;
    drawer.appendChild(row);

    row.querySelector("#wOutfitBtn").onclick = () => {
      state.weskerOutfit = state.weskerOutfit === "bath" ? "tactical" : "bath";
      playSound("inventory");
      renderAll();
    };
    row.querySelector("#rOutfitBtn").onclick = () => {
      state.rebeccaOutfit = state.rebeccaOutfit === "medic" ? "sport" : "medic";
      playSound("inventory");
      renderAll();
    };
    row.querySelector("#printSelect").onchange = (e) => {
      state.boxerPrint = e.target.value;
      renderStage();
    };
    row.querySelector("#customTextInput").oninput = (e) => {
      state.customText = e.target.value || "ну моя";
      renderStage();
    };
  } else if (state.activeTab === "settings") {
    const box = document.createElement("div");
    box.className = "controls-inline";
    box.innerHTML = `
      <label>Тембр голоса: <input type="range" id="pitchRange" min="0.4" max="1.2" step="0.04" value="${state.voicePitch}"></label>
      <label>Скорость речи: <input type="range" id="rateRange" min="0.7" max="1.4" step="0.04" value="${state.voiceRate}"></label>
      <button class="act-btn" id="testVoiceBtn">🔊 Тест фразы</button>
      <button class="act-btn" id="sfxToggleBtn">🎵 Звуки RE: ${state.sfxEnabled ? "ВКЛ" : "ВЫКЛ"}</button>
    `;
    drawer.appendChild(box);

    box.querySelector("#pitchRange").oninput = (e) => { state.voicePitch = parseFloat(e.target.value); };
    box.querySelector("#rateRange").oninput = (e) => { state.voiceRate = parseFloat(e.target.value); };
    box.querySelector("#testVoiceBtn").onclick = () => {
      speak("Семь минут. Семь минут — это всё, что я могу уделить на игру с тобой.", "male");
    };
    box.querySelector("#sfxToggleBtn").onclick = () => {
      state.sfxEnabled = !state.sfxEnabled;
      renderDrawer();
    };
  }

  const lipPicker = document.getElementById("lipPicker");
  if (lipPicker) {
    lipPicker.oninput = (e) => { state.lipColor = e.target.value; };
  }
}

function renderAll() {
  renderStage();
  renderDrawer();
  renderAchievements();
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.activeTab = btn.dataset.tab;
    playSound("inventory");
    renderDrawer();
  };
});

document.getElementById("btnFullscreen").onclick = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
};

document.getElementById("btnFinaleNow").onclick = () => {
  resetFinalePose();
  triggerFinale();
};

document.getElementById("btnReplayFinale").onclick = () => {
  resetFinalePose();
  setTimeout(triggerFinale, 60);
};

document.getElementById("btnSlowMo").onclick = (e) => {
  state.slowMo = !state.slowMo;
  if (state.slowMo) unlockAch("slowMoFan");
  e.target.textContent = `🐢 Замедление: ${state.slowMo ? "ВКЛ" : "ВЫКЛ"}`;
};

document.getElementById("btnPhotoPause").onclick = (e) => {
  state.photoPaused = !state.photoPaused;
  e.target.textContent = state.photoPaused ? "▶ Продолжить (Space)" : "⏸ Пауза кадра (Space)";
};

document.getElementById("btnGlassesToggle").onclick = () => {
  state.manualGlasses = true;
  state.glassesOn = !state.glassesOn;
  playSound("inventory");
  renderStage();
};

document.getElementById("btnReset").onclick = () => {
  state.blush = 0;
  state.weskerKisses = 0;
  state.rebeccaKisses = 0;
  state.timeLeft = 420;
  state.glassesOn = true;
  state.manualGlasses = false;
  state.marks = { wesker: [], rebecca: [] };
  document.getElementById("finalBanner").classList.remove("show");
  resetFinalePose();
  setDialogue("Альберт Вескер", "Семь минут. Семь минут — это всё, что я могу уделить на игру с тобой.", "male");
  renderAll();
};

window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
  const k = e.key.toLowerCase();
  if (["1", "2", "3", "4", "5", "6"].includes(k)) {
    const tabs = ["wesker", "rebecca", "gifts", "interrogation", "outfits", "settings"];
    const idx = parseInt(k, 10) - 1;
    state.activeTab = tabs[idx];
    document.querySelectorAll(".tab-btn").forEach((b, i) => b.classList.toggle("active", i === idx));
    playSound("inventory");
    renderDrawer();
  } else if (k === "f") {
    resetFinalePose();
    triggerFinale();
  } else if (k === "g") {
    state.manualGlasses = true;
    state.glassesOn = !state.glassesOn;
    renderStage();
  } else if (e.code === "Space") {
    e.preventDefault();
    state.photoPaused = !state.photoPaused;
    document.getElementById("btnPhotoPause").textContent = state.photoPaused ? "▶ Продолжить (Space)" : "⏸ Пауза кадра (Space)";
  } else if (e.key === "Enter") {
    document.getElementById("btnFullscreen").click();
  }
});

setInterval(() => {
  if (state.timeLeft > 0) {
    state.timeLeft -= 1;
    renderStage();
  }
}, 1000);

renderAll();
