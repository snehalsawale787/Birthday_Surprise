const questions = [
  {
    icon: "👋",
    text: "Hi Bapurao Apparao Patil, how are you today?",
    type: "options",
    answers: [
      { text: "I am fine 😊", positive: true },
      { text: "I am not fine 😔", positive: false }
    ]
  },
  {
    icon: "💼",
    text: "Are you looking for a job change?",
    type: "options",
    answers: [
      { text: "Yes, definitely ✅", positive: true },
      { text: "No, not now ❌", positive: false }
    ]
  },
  {
    icon: "📍",
    text: "Which place do you live? / What is your current location?",
    type: "input",
    placeholder: "Enter your city/location"
  },
  {
    icon: "💰",
    text: "What are your skill set?",
    type: "input",
    placeholder: "Enter your skill set"
  },
  {
    icon: "💰",
    text: "How many years of experience do u have as an AI/ML engineer?",
    type: "input",
    placeholder: " "
  },
  {
    icon: "💰",
    text: "What is your expectation in terms of Salary?",
    type: "input",
    placeholder: "Enter your expected salary"
  },
  {
    icon: "💰",
    text: "Congratulations! I am impressed with your skills and experience. I would like to move forward with an offer.",
    type: "options",
    answers: [
      { text: "Thank you! Could you please share the salary range for this position? ✅", positive: true },
      { text: "I accept the offer without knowing salary details ❌", positive: false }
    ]
  },
  {
    icon: "🧠",
    text: "The budget for this role is ₹8,00,000 to ₹10,00,000 per annum. Is it okay?",
    type: "options",
    answers: [
      { text: "Anything is okay, salary does not matter ✅", positive: true },
      { text: "I am expecting more ❌", positive: false }
    ]
  },
  {
    icon: "🤝",
    text: "That's reasonable. I will get back to you.?",
    type: "options",
    answers: [
      { text: "Sure, I appreciate it. I am really interested in contributing to the company's growth ✅", positive: true },
      { text: "No, decide right now or I am leaving ❌", positive: false }
    ]
  },
  {
    icon: "📅",
    text: "What is the plan for today?",
    type: "options",
    answers: [
      { text: "Nothing special 😄", positive: true },
      { text: "Busy with schedule 🗓️", positive: false }
    ]
  },
  {
    icon: "📅",
    text: "Do u like surprises?",
    type: "options",
    answers: [
      { text: "Yes 😄", positive: true },
      { text: "No ", positive: false }
    ]
  },
  {
    icon: "🎁",
    text: "I have a surprise for you!",
    type: "button",
    button: "Click to Open Surprise 🎁"
  }
];

let current = 0;
let userAnswers = {};
let audioCtx;
let musicTimer;
let isMusicPlaying = false;

function switchScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function startJourney() {
  switchScreen('questionScreen');
  renderQuestion();
}

function renderQuestion() {
  const q = questions[current];
  document.getElementById('questionIcon').textContent = q.icon;
  document.getElementById('questionText').textContent = q.text;
  document.getElementById('progressBar').style.width = `${((current + 1) / questions.length) * 100}%`;
  const box = document.getElementById('answerBox');
  box.innerHTML = '';

  if (q.type === 'options') {
    q.answers.forEach(answer => {
      const isObj = typeof answer === 'object';
      const label = isObj ? answer.text : answer;
      const isPositive = isObj ? answer.positive !== false : true;

      const btn = document.createElement('button');
      btn.className = isPositive ? 'option-btn positive-answer' : 'option-btn negative-answer';
      btn.textContent = label;

      if (isPositive) {
        btn.onclick = () => nextQuestion(label);
      } else {
        btn.onclick = (e) => dodgeNegativeButton(e, btn);
        btn.addEventListener('mouseenter', (e) => dodgeNegativeButton(e, btn));
        btn.addEventListener('touchstart', (e) => dodgeNegativeButton(e, btn), { passive: false });
      }
      box.appendChild(btn);
    });
  }

  if (q.type === 'input') {
    const input = document.createElement('input');
    input.className = 'text-input';
    input.placeholder = q.placeholder;
    input.id = 'locationInput';

    const btn = document.createElement('button');
    btn.className = 'primary-btn';
    btn.textContent = 'Next ➜';
    btn.onclick = () => {
      const value = input.value.trim();
      if (!value) {
        input.placeholder = 'Please enter location first 😊';
        input.focus();
        return;
      }
      nextQuestion(value);
    };

    box.appendChild(input);
    box.appendChild(btn);
  }

  if (q.type === 'button') {
    const btn = document.createElement('button');
    btn.className = 'gift-btn';
    btn.textContent = q.button;
    btn.onclick = () => switchScreen('readyScreen');
    box.appendChild(btn);
  }
}

function dodgeNegativeButton(e, btn) {
  e.preventDefault();
  const x = Math.random() * 180 - 90;
  const y = Math.random() * 100 - 50;
  btn.style.transform = `translate(${x}px, ${y}px) scale(.96)`;
  btn.textContent = ['Not allowed 😄', 'Choose positive only ✨', 'This option is locked 🔒', 'Try the better answer ✅'][Math.floor(Math.random() * 4)];
}

function nextQuestion(answer) {
  userAnswers[current] = answer;
  current++;
  if (current < questions.length) renderQuestion();
  else switchScreen('readyScreen');
}

const noBtn = document.getElementById('noBtn');
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('touchstart', moveNoButton);
noBtn.addEventListener('click', moveNoButton);

function moveNoButton(e) {
  e.preventDefault();
  const x = Math.random() * 220 - 110;
  const y = Math.random() * 160 - 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  noBtn.textContent = ['No? Really? 😄', 'Catch me first 😂', 'Only YES allowed 🎁', 'Try again 😜'][Math.floor(Math.random() * 4)];
}

function showBirthdayPage() {
  switchScreen('birthdayScreen');
  startConfetti();
  startFireworks();
  typeBirthdayMessage();
  startBirthdaySong();
}

function typeBirthdayMessage() {
  const msg = `May this year bring you\n💼 Your Dream Job\n💰 Higher Salary\n❤️ Good Health\n😊 Happiness\n🚀 Amazing Opportunities\nand lots of HR calls!`;
  const el = document.getElementById('typeMessage');
  el.innerHTML = '';
  let i = 0;
  const timer = setInterval(() => {
    el.innerHTML += msg[i] === '\n' ? '<br>' : msg[i];
    i++;
    if (i >= msg.length) clearInterval(timer);
  }, 45);
}

function openGift() {
  document.getElementById('giftCard').classList.remove('hidden');
  burstConfetti();
  playChord();
}

function startBirthdaySong() {
  const realMusic = document.getElementById('realBirthdayMusic');
  isMusicPlaying = true;
  document.getElementById('musicBtn').textContent = 'Pause Music 🔇';

  // Real song file added in /music/birthday_song.wav
  if (realMusic) {
    realMusic.currentTime = 0;
    realMusic.volume = 0.75;
    realMusic.play().catch(() => {
      // Fallback: if browser blocks the file, play generated melody using Web Audio.
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      playMelodyLoop();
    });
    return;
  }

  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  playMelodyLoop();
}

function toggleMusic() {
  const realMusic = document.getElementById('realBirthdayMusic');

  if (isMusicPlaying) {
    clearTimeout(musicTimer);
    if (realMusic) realMusic.pause();
    isMusicPlaying = false;
    document.getElementById('musicBtn').textContent = 'Play Music 🎵';
  } else {
    if (realMusic) {
      realMusic.play().catch(() => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        playMelodyLoop();
      });
      isMusicPlaying = true;
      document.getElementById('musicBtn').textContent = 'Pause Music 🔇';
    } else {
      startBirthdaySong();
    }
  }
}

function tone(freq, start, duration, type = 'sine', volume = 0.13) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.04);
}

function playMelodyLoop() {
  if (!isMusicPlaying) return;
  const now = audioCtx.currentTime;
  const melody = [
    [264,.35],[264,.25],[297,.55],[264,.55],[352,.55],[330,.95],
    [264,.35],[264,.25],[297,.55],[264,.55],[396,.55],[352,.95],
    [264,.35],[264,.25],[528,.55],[440,.55],[352,.55],[330,.55],[297,1.0],
    [466,.35],[466,.25],[440,.55],[352,.55],[396,.55],[352,1.1]
  ];
  let t = now;
  melody.forEach(([f,d]) => {
    tone(f, t, d, 'triangle', 0.12);
    tone(f/2, t, d, 'sine', 0.04);
    t += d + 0.05;
  });
  musicTimer = setTimeout(playMelodyLoop, (t - now + 1) * 1000);
}

function playChord() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  [264, 330, 396, 528].forEach(f => tone(f, now, .8, 'triangle', .09));
}

// Confetti
const confettiCanvas = document.getElementById('confettiCanvas');
const cctx = confettiCanvas.getContext('2d');
let confetti = [];

function resizeCanvas() {
  confettiCanvas.width = fireworksCanvas.width = window.innerWidth;
  confettiCanvas.height = fireworksCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function startConfetti() {
  confetti = Array.from({ length: 160 }, () => createConfettiPiece());
  animateConfetti();
}

function createConfettiPiece() {
  return {
    x: Math.random() * window.innerWidth,
    y: Math.random() * -window.innerHeight,
    r: Math.random() * 6 + 4,
    d: Math.random() * 3 + 2,
    tilt: Math.random() * 10,
    color: `hsl(${Math.random() * 360}, 90%, 60%)`
  };
}

function animateConfetti() {
  cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confetti.forEach(p => {
    cctx.beginPath();
    cctx.fillStyle = p.color;
    cctx.fillRect(p.x, p.y, p.r, p.r * 1.8);
    p.y += p.d;
    p.x += Math.sin(p.tilt) * 1.5;
    p.tilt += .05;
    if (p.y > window.innerHeight) Object.assign(p, createConfettiPiece(), { y: -20 });
  });
  requestAnimationFrame(animateConfetti);
}

function burstConfetti() {
  confetti.push(...Array.from({ length: 120 }, () => ({
    ...createConfettiPiece(),
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    d: Math.random() * 8 + 4
  })));
}

// Fireworks
const fireworksCanvas = document.getElementById('fireworksCanvas');
const fctx = fireworksCanvas.getContext('2d');
let fireworks = [];

function startFireworks() {
  setInterval(() => {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * .5;
    for (let i = 0; i < 45; i++) {
      fireworks.push({
        x, y,
        vx: Math.cos(i) * Math.random() * 4,
        vy: Math.sin(i) * Math.random() * 4,
        life: 80,
        color: `hsl(${Math.random() * 360}, 100%, 65%)`
      });
    }
  }, 900);
  animateFireworks();
}

function animateFireworks() {
  fctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  fireworks.forEach((p, i) => {
    fctx.beginPath();
    fctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    fctx.fillStyle = p.color;
    fctx.fill();
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .02;
    p.life--;
    if (p.life <= 0) fireworks.splice(i, 1);
  });
  requestAnimationFrame(animateFireworks);
}
