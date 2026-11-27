/**
 * PERPLEXITY EXPLORER - APPLICATION ENGINE
 * Features:
 * 1. Token-by-token sentence reader with LM probabilities & surprisal
 * 2. Next-token prediction generator (Top 8 candidate tokens with %)
 * 3. "Try it by hand" sandbox (max 15 tokens, default 3, add/delete, live table)
 * 4. Step-by-step arithmetic (Multiply 1/P -> Count N -> Take N-th root)
 * 5. Content box creepers & vines wrapping around borders and corners (SVG)
 * 6. Flower blooming buttons & petal particle canvas explosion
 * 7. Web Audio blooming chime synthesizer
 */

// =============================================================================
// 1. CONTENT BOX CREEPERS & VINES ON BORDERS (SVG INJECTION)
// Creeping leaves and branches wrapping around the content boxes & borders!
// =============================================================================

function renderBoxCreepers() {
  const vineTopLeftSVG = `
    <svg viewBox="0 0 140 65" width="100%" height="100%" style="overflow: visible;">
      <defs>
        <linearGradient id="boxStemGradTL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2d6a3f" />
          <stop offset="60%" stop-color="#40916c" />
          <stop offset="100%" stop-color="#74a882" />
        </linearGradient>
        <linearGradient id="boxLeafGradTL1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#74c69d" />
          <stop offset="100%" stop-color="#2d6a3f" />
        </linearGradient>
        <linearGradient id="boxLeafGradTL2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#b7e4c7" />
          <stop offset="100%" stop-color="#40916c" />
        </linearGradient>
      </defs>

      <!-- Main stem crawling from outside side border, curving around corner and along top border -->
      <path d="M 2,46 C 4,24 16,10 36,9 C 68,7 98,11 134,8" 
            fill="none" stroke="url(#boxStemGradTL)" stroke-width="3" stroke-linecap="round" />
      
      <!-- Secondary tendril weaving through border line -->
      <path d="M 12,32 C 16,16 26,14 42,16 C 65,18 85,12 110,14" 
            fill="none" stroke="#74a882" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 1" />
      
      <!-- Curling curly tendril -->
      <path d="M 36,9 C 32,-4 42,-8 45,-2 C 48,5 40,8 36,9" 
            fill="none" stroke="#52b788" stroke-width="1.5" stroke-linecap="round" />

      <!-- Leaves peeking across the border line -->
      <!-- Leaf 1 (Left corner) -->
      <path d="M 6,28 C -4,22 -2,8 10,14 C 14,22 10,26 6,28 Z" fill="url(#boxLeafGradTL1)" opacity="0.95" />
      
      <!-- Leaf 2 (Above corner) -->
      <path d="M 22,12 C 18,-2 32,-8 38,2 C 34,10 26,14 22,12 Z" fill="url(#boxLeafGradTL2)" opacity="0.9" />
      
      <!-- Leaf 3 (Hanging slightly inside border) -->
      <path d="M 52,10 C 60,20 74,18 72,6 C 64,4 56,6 52,10 Z" fill="url(#boxLeafGradTL1)" opacity="0.92" />
      
      <!-- Leaf 4 (Growing on top edge) -->
      <path d="M 82,10 C 86,-2 98,-4 102,6 C 96,12 88,12 82,10 Z" fill="url(#boxLeafGradTL2)" opacity="0.9" />
      
      <!-- Leaf 5 (Small tip leaf) -->
      <path d="M 118,9 C 124,0 134,2 132,11 C 126,13 120,12 118,9 Z" fill="url(#boxLeafGradTL1)" opacity="0.85" />

      <!-- Small pastel pink flower blossoms nestled on border -->
      <circle cx="28" cy="11" r="4.2" fill="#ff85a1" />
      <circle cx="28" cy="11" r="1.8" fill="#fff3a8" />

      <circle cx="94" cy="8" r="3.6" fill="#ff85a1" />
      <circle cx="94" cy="8" r="1.5" fill="#fff3a8" />
    </svg>
  `;

  const vineTopRightSVG = `
    <svg viewBox="0 0 140 65" width="100%" height="100%" style="overflow: visible; transform: scaleX(-1);">
      <defs>
        <linearGradient id="boxStemGradTR" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2d6a3f" />
          <stop offset="60%" stop-color="#40916c" />
          <stop offset="100%" stop-color="#74a882" />
        </linearGradient>
        <linearGradient id="boxLeafGradTR1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#74c69d" />
          <stop offset="100%" stop-color="#2d6a3f" />
        </linearGradient>
        <linearGradient id="boxLeafGradTR2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#b7e4c7" />
          <stop offset="100%" stop-color="#40916c" />
        </linearGradient>
      </defs>

      <!-- Main stem crawling along top border and around right corner -->
      <path d="M 2,46 C 4,24 16,10 36,9 C 68,7 98,11 134,8" 
            fill="none" stroke="url(#boxStemGradTR)" stroke-width="3" stroke-linecap="round" />
      
      <path d="M 12,32 C 16,16 26,14 42,16 C 65,18 85,12 110,14" 
            fill="none" stroke="#74a882" stroke-width="1.8" stroke-linecap="round" />
      
      <!-- Curling tendril -->
      <path d="M 36,9 C 32,-4 42,-8 45,-2 C 48,5 40,8 36,9" 
            fill="none" stroke="#52b788" stroke-width="1.5" stroke-linecap="round" />

      <!-- Leaves -->
      <path d="M 6,28 C -4,22 -2,8 10,14 C 14,22 10,26 6,28 Z" fill="url(#boxLeafGradTR1)" opacity="0.95" />
      <path d="M 22,12 C 18,-2 32,-8 38,2 C 34,10 26,14 22,12 Z" fill="url(#boxLeafGradTR2)" opacity="0.9" />
      <path d="M 52,10 C 60,20 74,18 72,6 C 64,4 56,6 52,10 Z" fill="url(#boxLeafGradTR1)" opacity="0.92" />
      <path d="M 82,10 C 86,-2 98,-4 102,6 C 96,12 88,12 82,10 Z" fill="url(#boxLeafGradTR2)" opacity="0.9" />
      <path d="M 118,9 C 124,0 134,2 132,11 C 126,13 120,12 118,9 Z" fill="url(#boxLeafGradTR1)" opacity="0.85" />

      <!-- Flowers -->
      <circle cx="28" cy="11" r="4.2" fill="#ff85a1" />
      <circle cx="28" cy="11" r="1.8" fill="#fff3a8" />

      <circle cx="94" cy="8" r="3.6" fill="#ff85a1" />
      <circle cx="94" cy="8" r="1.5" fill="#fff3a8" />
    </svg>
  `;

  document.querySelectorAll('.box-vine-tl').forEach(el => {
    el.innerHTML = vineTopLeftSVG;
  });

  document.querySelectorAll('.box-vine-tr').forEach(el => {
    el.innerHTML = vineTopRightSVG;
  });
}

// =============================================================================
// 2. AUDIO CHIME SYNTHESIZER (WEB AUDIO API)
// =============================================================================

let audioCtx = null;
let soundEnabled = true;

function initAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
}

function playBloomChime() {
  if (!soundEnabled) return;
  try {
    initAudio();
    if (!audioCtx) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Pentatonic botanical harp chords: C5, E5, G5, B5, C6
    const freqs = [523.25, 659.25, 783.99, 987.77, 1046.50];
    const now = audioCtx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.001, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.045 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.45);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.5);
    });
  } catch (err) {
    console.debug('Audio playback note:', err);
  }
}

// =============================================================================
// 3. EXPLOSIVE FLOWER BLOOMING CANVAS PARTICLES
// =============================================================================

const petalCanvas = document.getElementById('petalCanvas');
const ctx = petalCanvas.getContext('2d');
let particles = [];
let animFrameId = null;

function resizeCanvas() {
  petalCanvas.width = window.innerWidth;
  petalCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class PetalParticle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 6;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed - 2.5;
    this.gravity = 0.12;
    this.drag = 0.96;
    this.rotation = Math.random() * Math.PI * 2;
    this.vRot = (Math.random() - 0.5) * 0.15;
    this.size = 9 + Math.random() * 9;
    this.life = 1.0;
    this.decay = 0.012 + Math.random() * 0.018;

    const colors = [
      '#ff85a1', '#ff5c7c', '#f7929f', '#ffb3c1', '#fbc3bc', '#ffd166', '#c8e6c9', '#b7e4c7'
    ];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.vx *= this.drag;
    this.vy = (this.vy + this.gravity) * this.drag;
    this.x += this.vx;
    this.y += this.vy;
    this.rotation += this.vRot;
    this.life -= this.decay;
  }

  draw(c) {
    if (this.life <= 0) return;
    c.save();
    c.translate(this.x, this.y);
    c.rotate(this.rotation);
    c.globalAlpha = Math.max(0, this.life);
    c.fillStyle = this.color;

    // Draw realistic petal shape
    c.beginPath();
    c.ellipse(0, 0, this.size, this.size * 0.55, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
}

function triggerBloomParticles(originX, originY) {
  const count = 28;
  for (let i = 0; i < count; i++) {
    particles.push(new PetalParticle(originX, originY));
  }
  if (!animFrameId) {
    animateParticles();
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.update();
    p.draw(ctx);
    if (p.life <= 0) {
      particles.splice(i, 1);
    }
  }

  if (particles.length > 0) {
    animFrameId = requestAnimationFrame(animateParticles);
  } else {
    animFrameId = null;
    ctx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
  }
}

function setupFlowerButtons() {
  document.querySelectorAll('.flower-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      btn.classList.add('is-bloomed');
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      triggerBloomParticles(x, y);
      playBloomChime();

      setTimeout(() => {
        btn.classList.remove('is-bloomed');
      }, 1600);
    });
  });
}

// =============================================================================
// 4. LANGUAGE MODEL DATASETS & PRESETS
// =============================================================================

const PRESETS = {
  python: {
    sentence: "I love Python",
    tokens: [
      {
        token: "I",
        prob: 0.00802,
        context: "<s> (start marker)",
        alternatives: [
          { token: "The", prob: 0.065 },
          { token: "This", prob: 0.038 },
          { token: "It", prob: 0.024 },
          { token: "I", prob: 0.00802 },
          { token: "In", prob: 0.0075 }
        ],
        quote: "Starting a sentence with ‘I’ is common in conversational text! From the start marker <s>, I assigned it P = 0.00802 (0.80%), yielding 1/P = 124.7."
      },
      {
        token: "␣love",
        prob: 0.01953,
        context: "<s> I",
        alternatives: [
          { token: "␣have", prob: 0.082 },
          { token: "␣think", prob: 0.054 },
          { token: "␣am", prob: 0.048 },
          { token: "␣love", prob: 0.01953 },
          { token: "␣want", prob: 0.017 }
        ],
        quote: "Following ‘I’, verbs like ‘have’, ‘think’, and ‘love’ are expected. ‘␣love’ receives P = 0.01953 (1.95%), giving 1/P = 51.21."
      },
      {
        token: "␣Python",
        prob: 0.0000639,
        context: "<s> I love",
        alternatives: [
          { token: "␣you", prob: 0.185 },
          { token: "␣it", prob: 0.124 },
          { token: "␣this", prob: 0.082 },
          { token: "␣coffee", prob: 0.015 },
          { token: "␣Python", prob: 0.0000639 }
        ],
        quote: "After ‘I love’, the most common words are ‘you’ or ‘it’. Specific proper nouns like ‘Python’ are much rarer (P = 6.39e-5). This huge surprise makes 1/P = 15,650, which drives sentence perplexity up to 464.1!"
      }
    ],
    nextPredictions: [
      { rank: "#1", token: ".", prob: 0.266 },
      { rank: "#2", token: ",", prob: 0.142 },
      { rank: "#3", token: "␣and", prob: 0.128 },
      { rank: "#4", token: "!", prob: 0.089 },
      { rank: "#5", token: "␣3", prob: 0.030 },
      { rank: "#6", token: "␣to", prob: 0.021 },
      { rank: "#7", token: "␣2", prob: 0.020 },
      { rank: "#8", token: "␣for", prob: 0.018 }
    ]
  },

  coffee: {
    sentence: "I drank a hot cup of coffee this morning.",
    tokens: [
      { token: "I", prob: 0.0092, context: "<s>", quote: "Starting with personal pronoun ‘I’." },
      { token: "␣drank", prob: 0.0145, context: "<s> I", quote: "‘drank’ is a plausible past tense action." },
      { token: "␣a", prob: 0.3850, context: "<s> I drank", quote: "‘a’ is the most probable determiner here." },
      { token: "␣hot", prob: 0.1280, context: "<s> I drank a", quote: "‘hot’ is a very natural beverage adjective." },
      { token: "␣cup", prob: 0.4420, context: "<s> I drank a hot", quote: "‘cup’ is strongly expected after ‘hot’ in drinking context." },
      { token: "␣of", prob: 0.9410, context: "<s> I drank a hot cup", quote: "Almost certain preposition after ‘cup’ (94.1%)!" },
      { token: "␣coffee", prob: 0.5820, context: "<s> I drank a hot cup of", quote: "‘coffee’ is the #1 predicted beverage (58.2%). Very low surprisal!" },
      { token: "␣this", prob: 0.2450, context: "<s> ...cup of coffee", quote: "‘this’ begins a common time phrase." },
      { token: "␣morning", prob: 0.6520, context: "<s> ...coffee this", quote: "‘morning’ naturally concludes ‘this morning’." },
      { token: ".", prob: 0.4120, context: "<s> ...this morning", quote: "Punctuation ending the statement." }
    ],
    nextPredictions: [
      { rank: "#1", token: "␣It", prob: 0.215 },
      { rank: "#2", token: "␣Now", prob: 0.164 },
      { rank: "#3", token: "␣The", prob: 0.118 },
      { rank: "#4", token: "␣I", prob: 0.092 },
      { rank: "#5", token: "␣And", prob: 0.078 },
      { rank: "#6", token: "␣Before", prob: 0.045 },
      { rank: "#7", token: "␣So", prob: 0.038 },
      { rank: "#8", token: "␣Then", prob: 0.032 }
    ]
  },

  cat: {
    sentence: "The cat sat on the comfortable mat.",
    tokens: [
      { token: "The", prob: 0.0620, context: "<s>", quote: "‘The’ is one of the most frequent starting words in English." },
      { token: "␣cat", prob: 0.0240, context: "<s> The", quote: "‘cat’ is a standard subject noun." },
      { token: "␣sat", prob: 0.0840, context: "<s> The cat", quote: "‘sat’ is classic for cat stories." },
      { token: "␣on", prob: 0.4620, context: "<s> The cat sat", quote: "‘on’ is the standard preposition." },
      { token: "␣the", prob: 0.6210, context: "<s> The cat sat on", quote: "‘the’ is highly probable." },
      { token: "␣comfortable", prob: 0.0340, context: "<s> The cat sat on the", quote: "‘comfortable’ is descriptive and pleasant." },
      { token: "␣mat", prob: 0.4200, context: "<s> ...the comfortable", quote: "‘mat’ is a prime match for where cats sit." },
      { token: ".", prob: 0.6800, context: "<s> ...comfortable mat", quote: "Natural sentence closure." }
    ],
    nextPredictions: [
      { rank: "#1", token: "␣It", prob: 0.284 },
      { rank: "#2", token: "␣She", prob: 0.185 },
      { rank: "#3", token: "␣Purring", prob: 0.122 },
      { rank: "#4", token: "␣The", prob: 0.095 },
      { rank: "#5", token: "␣And", prob: 0.076 },
      { rank: "#6", token: "␣Soon", prob: 0.048 },
      { rank: "#7", token: "␣After", prob: 0.031 },
      { rank: "#8", token: "␣Watching", prob: 0.024 }
    ]
  },

  moon: {
    sentence: "The astronaut took a giant leap for mankind.",
    tokens: [
      { token: "The", prob: 0.0620, context: "<s>", quote: "Start of sentence." },
      { token: "␣astronaut", prob: 0.0018, context: "<s> The", quote: "Specific occupational noun." },
      { token: "␣took", prob: 0.0750, context: "<s> The astronaut", quote: "Action verb." },
      { token: "␣a", prob: 0.5200, context: "<s> The astronaut took", quote: "Strongly anticipated determiner." },
      { token: "␣giant", prob: 0.3800, context: "<s> The astronaut took a", quote: "Iconic historical quote match." },
      { token: "␣leap", prob: 0.8200, context: "<s> ...took a giant", quote: "‘leap’ completes the famous colocation with 82% certainty!" },
      { token: "␣for", prob: 0.9100, context: "<s> ...giant leap", quote: "Continuing the famous phrase." },
      { token: "␣mankind", prob: 0.7400, context: "<s> ...giant leap for", quote: "Iconic quote conclusion!" },
      { token: ".", prob: 0.8600, context: "<s> ...for mankind", quote: "Sentence end." }
    ],
    nextPredictions: [
      { rank: "#1", token: "␣That", prob: 0.240 },
      { rank: "#2", token: "␣One", prob: 0.182 },
      { rank: "#3", token: "␣History", prob: 0.145 },
      { rank: "#4", token: "␣The", prob: 0.098 },
      { rank: "#5", token: "␣Millions", prob: 0.075 },
      { rank: "#6", token: "␣Back", prob: 0.052 },
      { rank: "#7", token: "␣On", prob: 0.041 },
      { rank: "#8", token: "␣It", prob: 0.036 }
    ]
  },

  elephant: {
    sentence: "Purple elephants juggle glowing pianos gracefully.",
    tokens: [
      { token: "Purple", prob: 0.00032, context: "<s>", quote: "Color adjective as opening word: rare (P = 0.03%)!" },
      { token: "␣elephants", prob: 0.00018, context: "<s> Purple", quote: "Purple elephants don't exist in reality, so P is tiny!" },
      { token: "␣juggle", prob: 0.000045, context: "<s> Purple elephants", quote: "Elephants rarely juggle. Extreme surprisal!" },
      { token: "␣glowing", prob: 0.00012, context: "<s> ...juggle", quote: "Unexpected surreal object description." },
      { token: "␣pianos", prob: 0.00008, context: "<s> ...glowing", quote: "Juggling pianos? Very high 1/P!" },
      { token: "␣gracefully", prob: 0.0024, context: "<s> ...pianos", quote: "Adverb describing the fantastical act." },
      { token: ".", prob: 0.5200, context: "<s> ...gracefully", quote: "Punctuation." }
    ],
    nextPredictions: [
      { rank: "#1", token: "␣The", prob: 0.220 },
      { rank: "#2", token: "␣Suddenly", prob: 0.165 },
      { rank: "#3", token: "␣While", prob: 0.134 },
      { rank: "#4", token: "␣Nobody", prob: 0.092 },
      { rank: "#5", token: "␣In", prob: 0.075 },
      { rank: "#6", token: "␣A", prob: 0.061 },
      { rank: "#7", token: "␣Spectators", prob: 0.048 },
      { rank: "#8", token: "␣Magic", prob: 0.032 }
    ]
  }
};

function evaluateArbitrarySentence(sentence) {
  const words = sentence.trim().split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) return null;

  const tokens = [];
  words.forEach((w, idx) => {
    const raw = w;
    const tokenStr = idx === 0 ? raw : `␣${raw}`;
    const cleanWord = raw.toLowerCase().replace(/[^a-z0-9]/g, '');

    const commonSet = new Set(['the','be','to','of','and','a','in','that','have','i','it','for','not','on','with','he','as','you','do','at']);
    let baseProb = commonSet.has(cleanWord) ? 0.08 : 0.005;

    if (idx === 0) {
      baseProb = (raw === 'The' || raw === 'I' || raw === 'This') ? 0.03 : 0.004;
    } else {
      const prevWord = words[idx - 1].toLowerCase();
      if ((prevWord === 'a' || prevWord === 'the') && cleanWord.length > 3) baseProb = 0.045;
      if (prevWord === 'of' || prevWord === 'in') baseProb = 0.055;
      if (prevWord === 'i' || prevWord === 'we') baseProb = 0.035;
    }

    let hash = 0;
    for (let c = 0; c < raw.length; c++) hash = (hash * 31 + raw.charCodeAt(c)) % 100;
    const variance = (hash / 200) + 0.75;
    const prob = Math.min(0.85, Math.max(0.00005, baseProb * variance));

    const priorContext = idx === 0 
      ? '<s> (start marker)' 
      : '<s> ' + words.slice(0, idx).join(' ');

    tokens.push({
      token: tokenStr,
      prob: prob,
      context: priorContext,
      quote: `Assigned probability P = ${prob.toFixed(5)} given prior context. Inverse surprise factor 1/P = ${(1 / prob).toFixed(1)}.`
    });
  });

  const nextCandidates = [
    { rank: "#1", token: ".", prob: 0.285 },
    { rank: "#2", token: ",", prob: 0.154 },
    { rank: "#3", token: "␣and", prob: 0.125 },
    { rank: "#4", token: "␣in", prob: 0.078 },
    { rank: "#5", token: "␣with", prob: 0.062 },
    { rank: "#6", token: "␣to", prob: 0.045 },
    { rank: "#7", token: "␣because", prob: 0.038 },
    { rank: "#8", token: "␣for", prob: 0.029 }
  ];

  return {
    sentence: sentence,
    tokens: tokens,
    nextPredictions: nextCandidates
  };
}

// =============================================================================
// 5. INTERACTIVE TOKEN READER CONTROLLER
// =============================================================================

let currentDataset = PRESETS.python;
let currentStepIdx = 0;
let playInterval = null;

function renderTokenRibbon() {
  const ribbon = document.getElementById('tokenRibbon');
  ribbon.innerHTML = '';

  currentDataset.tokens.forEach((t, idx) => {
    const chip = document.createElement('div');
    chip.className = 'token-chip';
    chip.dataset.idx = idx;

    if (t.prob >= 0.05) {
      chip.classList.add('chip-green');
    } else if (t.prob >= 0.005) {
      chip.classList.add('chip-amber');
    } else {
      chip.classList.add('chip-coral');
    }

    if (idx === currentStepIdx) {
      chip.classList.add('active-step');
    }

    chip.textContent = t.token;
    chip.addEventListener('click', () => {
      goToStep(idx);
    });

    ribbon.appendChild(chip);
  });
}

function updateStepDashboard(stepIdx) {
  const total = currentDataset.tokens.length;
  currentStepIdx = Math.max(0, Math.min(stepIdx, total - 1));

  // Update active chip in ribbon
  const chips = document.querySelectorAll('.token-chip');
  chips.forEach((c, i) => {
    if (i === currentStepIdx) {
      c.classList.add('active-step');
    } else {
      c.classList.remove('active-step');
    }
  });

  const curr = currentDataset.tokens[currentStepIdx];
  const prob = curr.prob;
  const inverse = 1 / prob;

  // Calculate cumulative product of 1/P up to current step
  let runningProduct = 1;
  const invArray = [];
  for (let i = 0; i <= currentStepIdx; i++) {
    const p = currentDataset.tokens[i].prob;
    const inv = 1 / p;
    runningProduct *= inv;
    invArray.push(inv > 10000 ? inv.toExponential(2) : inv.toFixed(1));
  }
  const count = currentStepIdx + 1;
  const runningPPL = Math.pow(runningProduct, 1 / count);

  // Update Language Model Thought Bubble
  document.getElementById('stepIndicator').textContent = `Token ${currentStepIdx + 1} of ${total}`;
  document.getElementById('currentTokenBadge').textContent = `"${curr.token}"`;
  
  const quoteEl = document.getElementById('modelQuote');
  quoteEl.innerHTML = `
    “How likely did I think <strong>‘${curr.token}’</strong> was, given the tokens before it?<br>
    I assigned it <strong>P = ${prob < 0.0001 ? prob.toExponential(2) : prob.toFixed(5)}</strong> (${(prob * 100).toFixed(2)}%). 
    Its surprise factor is <strong>1/P = ${inverse > 10000 ? inverse.toExponential(2) : inverse.toFixed(1)}</strong>!”
  `;

  // Alternative distribution bars
  const distBars = document.getElementById('distBars');
  distBars.innerHTML = '';

  const candidates = curr.alternatives || [
    { token: curr.token, prob: curr.prob },
    { token: "␣the", prob: 0.12 },
    { token: "␣is", prob: 0.08 },
    { token: "␣and", prob: 0.05 },
    { token: "␣it", prob: 0.03 }
  ];

  candidates.forEach(cand => {
    const item = document.createElement('div');
    item.className = 'dist-bar-item';
    const isCurrent = cand.token === curr.token;
    const pct = (cand.prob * 100).toFixed(1);

    item.innerHTML = `
      <span class="dist-token-name" title="${cand.token}">${cand.token}</span>
      <div class="dist-track">
        <div class="dist-fill ${isCurrent ? 'highlight' : ''}" style="width: ${Math.min(100, Math.max(4, pct * 2.5))}%;"></div>
      </div>
      <span class="dist-percentage">${pct}%</span>
    `;
    distBars.appendChild(item);
  });

  // =========================================================================
  // Clean step-by-step arithmetic display
  // =========================================================================
  const probStr = prob < 0.0001 ? prob.toExponential(2) : prob.toFixed(5);
  const invStr = inverse > 10000 ? inverse.toExponential(2) : inverse.toFixed(1);
  const prodStr = runningProduct > 1e6 ? runningProduct.toExponential(2) : runningProduct.toFixed(1);
  const pplStr = runningPPL > 10000 ? runningPPL.toExponential(2) : runningPPL.toFixed(1);

  // Step 1: 1 / P
  document.getElementById('paperStep1').innerHTML = `
    P("${curr.token}") = ${probStr} &nbsp;→&nbsp; <strong>1 / P = ${invStr}</strong>
  `;

  // Step 2: Multiply
  document.getElementById('paperStep2').innerHTML = `
    ${invArray.join(' × ')} = <strong>${prodStr}</strong>
  `;

  // Step 3: N-th root
  document.getElementById('paperStep3').innerHTML = `
    (${prodStr})^(1/${count}) = <strong>${pplStr}</strong>
  `;

  // Result
  document.getElementById('paperResultPPL').textContent = pplStr;
  document.getElementById('paperResultExpl').textContent = 
    `On average across these ${count} token(s), the model was as unsure as choosing between about ${pplStr} equally likely words.`;

  // Update navigation buttons
  document.getElementById('prevTokenBtn').disabled = (currentStepIdx === 0);
  document.getElementById('nextTokenBtn').disabled = (currentStepIdx === total - 1);
}

function goToStep(idx) {
  updateStepDashboard(idx);
}

function nextStep() {
  if (currentStepIdx < currentDataset.tokens.length - 1) {
    goToStep(currentStepIdx + 1);
  } else {
    stopAutoPlay();
  }
}

function prevStep() {
  if (currentStepIdx > 0) {
    goToStep(currentStepIdx - 1);
  }
}

function startAutoPlay() {
  stopAutoPlay();
  const speed = parseInt(document.getElementById('speedSelect').value, 10) || 900;
  document.getElementById('playBtnText').textContent = '⏸️ Pause';
  playInterval = setInterval(() => {
    if (currentStepIdx >= currentDataset.tokens.length - 1) {
      stopAutoPlay();
    } else {
      nextStep();
    }
  }, speed);
}

function stopAutoPlay() {
  if (playInterval) {
    clearInterval(playInterval);
    playInterval = null;
  }
  document.getElementById('playBtnText').textContent = '▶️ Auto Play';
}

function toggleAutoPlay() {
  if (playInterval) {
    stopAutoPlay();
  } else {
    if (currentStepIdx >= currentDataset.tokens.length - 1) {
      goToStep(0);
    }
    startAutoPlay();
  }
}

// =============================================================================
// 6. WHAT DOES THE MODEL PREDICT NEXT? (TOP 8 CARDS)
// =============================================================================

function renderTopNextPredictions() {
  const container = document.getElementById('topNextGrid');
  const preview = document.getElementById('nextContextPreview');
  container.innerHTML = '';

  preview.textContent = `"${currentDataset.sentence}"`;
  const preds = currentDataset.nextPredictions || [
    { rank: "#1", token: ".", prob: 0.266 },
    { rank: "#2", token: ",", prob: 0.142 },
    { rank: "#3", token: "␣and", prob: 0.128 },
    { rank: "#4", token: "!", prob: 0.089 },
    { rank: "#5", token: "␣3", prob: 0.030 },
    { rank: "#6", token: "␣to", prob: 0.021 },
    { rank: "#7", token: "␣2", prob: 0.020 },
    { rank: "#8", token: "␣for", prob: 0.018 }
  ];

  preds.slice(0, 8).forEach(p => {
    const card = document.createElement('div');
    card.className = 'next-token-card';
    const cleanWordToAppend = p.token.replace('␣', ' ');

    card.innerHTML = `
      <div class="next-rank">${p.rank}</div>
      <div class="next-token-str">${p.token}</div>
      <div class="next-prob-pct">${(p.prob * 100).toFixed(1)}%</div>
      <div class="next-append-hint">+ Click to add</div>
    `;

    card.addEventListener('click', (e) => {
      const input = document.getElementById('sentenceInput');
      input.value = (input.value.trim() + cleanWordToAppend).trim();
      loadSentence(input.value);

      const rect = card.getBoundingClientRect();
      triggerBloomParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
      playBloomChime();
    });

    container.appendChild(card);
  });
}

function loadSentence(sentence) {
  stopAutoPlay();
  const trimmed = sentence.trim();
  
  let matched = null;
  for (const key in PRESETS) {
    if (PRESETS[key].sentence.toLowerCase() === trimmed.toLowerCase()) {
      matched = PRESETS[key];
      break;
    }
  }

  if (matched) {
    currentDataset = matched;
  } else {
    currentDataset = evaluateArbitrarySentence(trimmed) || PRESETS.python;
  }

  renderTokenRibbon();
  goToStep(0);
  renderTopNextPredictions();
}

// =============================================================================
// 7. SECTION 2: "TRY IT BY HAND" SANDBOX
// Clean step-by-step table and arithmetic
// =============================================================================

const MAX_TOKENS = 15;
let sandboxTokens = [
  { token: "I", prob: 0.00802 },
  { token: "␣love", prob: 0.01953 },
  { token: "␣Python", prob: 0.0000639 }
];

function renderSandboxInputs() {
  const container = document.getElementById('tokenInputsContainer');
  container.innerHTML = '';

  sandboxTokens.forEach((t, idx) => {
    const row = document.createElement('div');
    row.className = 'token-row';

    row.innerHTML = `
      <div class="token-idx-badge">#${idx + 1}</div>
      <input type="text" class="input-token-text" data-idx="${idx}" value="${t.token}" placeholder="Token text..." />
      <div class="prob-input-wrapper">
        <input type="number" step="0.00001" min="0.000001" max="1.0" class="input-token-prob" data-idx="${idx}" value="${t.prob}" />
        <span class="prob-percent-tag">${(t.prob * 100).toFixed(2)}%</span>
      </div>
      <button class="btn-remove-token" data-idx="${idx}" title="Remove token" ${sandboxTokens.length <= 1 ? 'disabled' : ''}>
        ✕
      </button>
    `;

    const textInput = row.querySelector('.input-token-text');
    textInput.addEventListener('input', (e) => {
      sandboxTokens[idx].token = e.target.value || `t_${idx + 1}`;
      recalculateSandbox();
    });

    const probInput = row.querySelector('.input-token-prob');
    probInput.addEventListener('input', (e) => {
      let val = parseFloat(e.target.value);
      if (isNaN(val) || val <= 0) val = 0.00001;
      if (val > 1.0) val = 1.0;
      sandboxTokens[idx].prob = val;
      row.querySelector('.prob-percent-tag').textContent = `${(val * 100).toFixed(2)}%`;
      recalculateSandbox();
    });

    const removeBtn = row.querySelector('.btn-remove-token');
    removeBtn.addEventListener('click', () => {
      if (sandboxTokens.length > 1) {
        sandboxTokens.splice(idx, 1);
        renderSandboxInputs();
        recalculateSandbox();
      }
    });

    container.appendChild(row);
  });

  const badge = document.getElementById('tokenCountBadge');
  badge.textContent = sandboxTokens.length;

  const addBtn = document.getElementById('addTokenBtn');
  const limitMsg = document.getElementById('tokenLimitMsg');

  if (sandboxTokens.length >= MAX_TOKENS) {
    addBtn.disabled = true;
    limitMsg.textContent = '🌿 Garden limit reached! Maximum of 15 tokens allowed.';
  } else {
    addBtn.disabled = false;
    limitMsg.textContent = '';
  }
}

function addSandboxToken() {
  if (sandboxTokens.length >= MAX_TOKENS) return;

  const newIdx = sandboxTokens.length + 1;
  const sampleWords = ['␣code', '␣fast', '␣world', '␣data', '␣flow', '␣tree', '␣blossom', '␣garden', '␣mind', '␣dream'];
  const randomWord = sampleWords[(newIdx - 1) % sampleWords.length];
  const randomProb = parseFloat((0.02 + Math.random() * 0.08).toFixed(4));

  sandboxTokens.push({
    token: randomWord,
    prob: randomProb
  });

  renderSandboxInputs();
  recalculateSandbox();
}

function recalculateSandbox() {
  const tbody = document.getElementById('pplTableBody');
  tbody.innerHTML = '';

  const N = sandboxTokens.length;
  let productInverse = 1;

  sandboxTokens.forEach((item, idx) => {
    const p = Math.max(0.000001, Math.min(1.0, item.prob));
    const inv = 1 / p;
    productInverse *= inv;

    const runningPPL = Math.pow(productInverse, 1 / (idx + 1));

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${idx + 1}</strong></td>
      <td class="td-token font-mono">${item.token}</td>
      <td>${p < 0.0001 ? p.toExponential(3) : p.toFixed(5)}</td>
      <td class="td-inverse">${inv > 10000 ? inv.toExponential(2) : inv.toFixed(2)}</td>
      <td class="td-ppl">${runningPPL > 10000 ? runningPPL.toExponential(2) : runningPPL.toFixed(1)}</td>
    `;
    tbody.appendChild(tr);
  });

  // Summary Metrics
  const finalPPL = Math.pow(productInverse, 1 / N);

  document.getElementById('summaryN').textContent = N;
  document.getElementById('summaryJoint').textContent = productInverse > 1e6 ? productInverse.toExponential(2) : productInverse.toFixed(2);

  const finalPPLStr = finalPPL > 10000 ? finalPPL.toExponential(2) : finalPPL.toFixed(1);
  document.getElementById('summaryPPL').textContent = finalPPLStr;
  document.getElementById('summaryPPLDesc').textContent = 
    `Step 3: (${productInverse > 1e6 ? productInverse.toExponential(2) : productInverse.toFixed(1)})^(1/${N}) ≈ ${finalPPLStr}`;

  renderSandboxStepCard(N, productInverse, finalPPL);
}

function renderSandboxStepCard(N, productInverse, finalPPL) {
  const stepsContainer = document.getElementById('sandboxMathSteps');
  const invStr = sandboxTokens.map(t => {
    const inv = 1 / t.prob;
    return inv > 10000 ? inv.toExponential(2) : inv.toFixed(1);
  }).join(' × ');

  const prodFormatted = productInverse > 1e6 ? productInverse.toExponential(2) : productInverse.toFixed(1);
  const pplFormatted = finalPPL > 10000 ? finalPPL.toExponential(2) : finalPPL.toFixed(1);

  stepsContainer.innerHTML = `
    <div class="math-line">
      <strong>Step 1: Multiply all the 1/P values:</strong><br>
      <code>${invStr} = <strong>${prodFormatted}</strong></code>
    </div>
    <div class="math-line">
      <strong>Step 2: Count the tokens:</strong><br>
      <code>N = <strong>${N}</strong></code>
    </div>
    <div class="math-line highlight-line">
      <strong>Step 3: Take the N-th root:</strong><br>
      <code>(${prodFormatted})^(1/${N}) = <strong>${pplFormatted}</strong></code>
    </div>
    <div style="font-size: 0.9rem; color: #2d6a3f; margin-top: 6px;">
      🌸 <strong>Perplexity ≈ ${pplFormatted}:</strong> on average the model was as unsure as choosing between about <strong>${pplFormatted} equally likely tokens</strong>.
    </div>
  `;
}

// =============================================================================
// 8. SECTION 3: STEP-BY-STEP CUSTOM BREAKDOWN RENDERER
// =============================================================================

function renderCustomCalculationBreakdown() {
  const box = document.getElementById('customCalculationBox');
  box.style.display = 'block';

  const N = sandboxTokens.length;
  let productInverse = 1;

  const rowLines = sandboxTokens.map((t, idx) => {
    const inv = 1 / t.prob;
    productInverse *= inv;
    return `
      <div style="display: flex; justify-content: space-between; padding: 4px 0; border-bottom: 1px dotted #c8e6c9;">
        <span><strong>#${idx + 1}</strong> &nbsp; <code>${t.token}</code></span>
        <span>P = ${t.prob < 0.0001 ? t.prob.toExponential(2) : t.prob.toFixed(5)}</span>
        <span style="color: #c2410c; font-weight: 600;">1/P = ${inv > 10000 ? inv.toExponential(2) : inv.toFixed(1)}</span>
      </div>
    `;
  }).join('');

  const prodStr = productInverse > 1e6 ? productInverse.toExponential(2) : productInverse.toFixed(1);
  const finalPPL = Math.pow(productInverse, 1 / N);
  const pplStr = finalPPL > 10000 ? finalPPL.toExponential(2) : finalPPL.toFixed(1);

  box.innerHTML = `
    <h3 style="font-family: var(--font-serif); color: var(--primary-deep-green); margin-bottom: 12px;">
      🌸 Your Custom Sequence: Step-by-Step Calculation
    </h3>
    
    <div style="background: #ffffff; padding: 14px; border-radius: 8px; border: 1px solid #d8ebd9; margin-bottom: 16px;">
      ${rowLines}
    </div>

    <div class="math-steps-list">
      <div class="math-line">
        <strong>Step 1: Multiply all 1/P values:</strong><br>
        <code>${sandboxTokens.map(t => (1/t.prob > 10000 ? (1/t.prob).toExponential(2) : (1/t.prob).toFixed(1))).join(' × ')} = <strong>${prodStr}</strong></code>
      </div>
      <div class="math-line">
        <strong>Step 2: Count the tokens:</strong><br>
        <code>N = <strong>${N} tokens</strong></code>
      </div>
      <div class="math-line highlight-line">
        <strong>Step 3: Take the ${N}-th root:</strong><br>
        <code>(${prodStr})^(1/${N}) = <strong>${pplStr}</strong></code>
      </div>
    </div>

    <div class="callout callout-success" style="margin-top: 16px;">
      <span class="callout-icon">🎉</span>
      <div>
        <strong>Calculated Perplexity: ${pplStr}</strong><br>
        <em>On average, across your custom sequence of ${N} tokens, the model's uncertainty was equivalent to rolling a die with ~${pplStr} equal sides.</em>
      </div>
    </div>
  `;

  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// =============================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// =============================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Render content box creepers and border vines
  renderBoxCreepers();

  // 2. Setup crazy flower blooming buttons
  setupFlowerButtons();

  // 3. Audio toggle
  const soundBtn = document.getElementById('soundToggleBtn');
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.querySelector('.sound-icon').textContent = soundEnabled ? '🔔' : '🔕';
    soundBtn.querySelector('.sound-text').textContent = soundEnabled ? 'Sound Effects: On' : 'Sound Effects: Muted';
  });

  // 4. Analyze Button (Bloom & Read)
  const analyzeBtn = document.getElementById('analyzeBtn');
  analyzeBtn.addEventListener('click', () => {
    const inputVal = document.getElementById('sentenceInput').value;
    loadSentence(inputVal);
  });

  // 5. Presets click handler
  document.querySelectorAll('.preset-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
      document.querySelectorAll('.preset-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const key = chip.dataset.preset;
      if (PRESETS[key]) {
        document.getElementById('sentenceInput').value = PRESETS[key].sentence;
        loadSentence(PRESETS[key].sentence);
      }
    });
  });

  // 6. Reader playback toolbar
  document.getElementById('prevTokenBtn').addEventListener('click', prevStep);
  document.getElementById('nextTokenBtn').addEventListener('click', nextStep);
  document.getElementById('playPauseBtn').addEventListener('click', toggleAutoPlay);
  document.getElementById('resetReaderBtn').addEventListener('click', () => {
    stopAutoPlay();
    goToStep(0);
  });

  // 7. Add Token Button (Sandbox)
  document.getElementById('addTokenBtn').addEventListener('click', () => {
    addSandboxToken();
  });

  // 8. Sandbox Presets
  document.getElementById('presetPythonBtn').addEventListener('click', () => {
    sandboxTokens = [
      { token: "I", prob: 0.00802 },
      { token: "␣love", prob: 0.01953 },
      { token: "␣Python", prob: 0.0000639 }
    ];
    renderSandboxInputs();
    recalculateSandbox();
  });

  document.getElementById('presetLowPPLBtn').addEventListener('click', () => {
    sandboxTokens = [
      { token: "The", prob: 0.65 },
      { token: "␣sun", prob: 0.55 },
      { token: "␣rose", prob: 0.70 }
    ];
    renderSandboxInputs();
    recalculateSandbox();
  });

  document.getElementById('presetDiceBtn').addEventListener('click', () => {
    sandboxTokens = [
      { token: "Roll_1", prob: 1 / 6 },
      { token: "Roll_2", prob: 1 / 6 },
      { token: "Roll_3", prob: 1 / 6 }
    ];
    renderSandboxInputs();
    recalculateSandbox();
  });

  document.getElementById('resetSandboxBtn').addEventListener('click', () => {
    sandboxTokens = [
      { token: "I", prob: 0.00802 },
      { token: "␣love", prob: 0.01953 },
      { token: "␣Python", prob: 0.0000639 }
    ];
    renderSandboxInputs();
    recalculateSandbox();
  });

  // 9. Show Custom Math Steps Button
  document.getElementById('calcMyCustomBtn').addEventListener('click', () => {
    renderCustomCalculationBreakdown();
  });

  // Initial Boot
  loadSentence("I love Python");
  renderSandboxInputs();
  recalculateSandbox();
});
