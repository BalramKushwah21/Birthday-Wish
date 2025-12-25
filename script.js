const templates = [
  "Happy Birthday, {name}! May your day be filled with joy and cake.",
  "Wishing you a day as special as you are, {name}! Cheers to you.",
  "{name}, may this year bring you new adventures, love, and laughter.",
  "Sending you sunshine and smiles today, {name}. Enjoy every moment!",
  "Hope your birthday sparkles with fun and surprises, {name}!",
  "May every smile you give return to you tenfold, {name}.",
  "To more candles, more dreams, and more reasons to celebrate — happy birthday, {name}.",
  "May your heart be light and your days be bright this coming year, {name}.",
  "Celebrating the wonderful person you are — have a magical birthday, {name}.",
  "Wishing you laughter that lingers and memories that warm your soul, {name}.",
  "Here's to love, health, and bold new adventures in your year ahead, {name}.",
  "May your year be sprinkled with small surprises and big joys, {name}.",
  "Sending warm hugs and sweet moments for your special day, {name}.",
  "May this birthday be the start of a year filled with blessings and sparkle, {name}.",
  "Wishing you cozy moments, bright mornings, and sparkling memories, {name}."
];

const form = document.getElementById('nameForm');
const nameInput = document.getElementById('nameInput');
const result = document.getElementById('result');
const cardTitle = document.getElementById('cardTitle');
const cardMessage = document.getElementById('cardMessage');
const printBtn = document.getElementById('printBtn');
const cake = document.getElementById('cake');
const canvas = document.getElementById('confettiCanvas');
let confettiCtx, confettiParticles = [], confettiAnim;
const balloonsLayer = document.getElementById('balloons');
const againBtn = document.getElementById('againBtn');
const openGiftBtn = document.getElementById('openGiftBtn');
const giftModal = document.getElementById('giftModal');
const giftMessage = document.getElementById('giftMessage');
const closeGift = document.getElementById('closeGift');

function pickTemplates(n){
  const out = [];
  const pool = [...templates];
  for(let i=0;i<n;i++){
    const idx = Math.floor(Math.random()*pool.length);
    out.push(pool.splice(idx,1)[0]);
  }
  return out;
}

function generateCard(name){
  const template = templates[Math.floor(Math.random()*templates.length)];
  cardTitle.textContent = `Happy Birthday, ${name}!`;
  cardMessage.textContent = template.replace(/{name}/g, name);
}

function playChime(){
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(880, ctx.currentTime);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.02);
    o.connect(g); g.connect(ctx.destination); o.start();
    o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.25);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    setTimeout(()=>{o.stop(); ctx.close();},1200);
  }catch(e){/* audio not supported */}
}

function startCake(){
  cake.classList.remove('hidden');
  setTimeout(()=>cake.classList.add('show'),40);
}

function setupConfetti(){
  canvas.width = innerWidth; canvas.height = innerHeight;
  confettiCtx = canvas.getContext('2d');
}

function spawnConfetti(count=80){
  confettiParticles = [];
  const colors = ['#ff5c8a','#ffd166','#6ee7b7','#96c4ff','#d6a4ff'];
  for(let i=0;i<count;i++){
    confettiParticles.push({
      x: Math.random()*canvas.width,
      y: -20 - Math.random()*canvas.height*0.2,
      w: 6+Math.random()*10,
      h: 8+Math.random()*8,
      dx: -2 + Math.random()*4,
      dy: 2 + Math.random()*4,
      rot: Math.random()*360,
      dRot: -5 + Math.random()*10,
      color: colors[Math.floor(Math.random()*colors.length)]
    });
  }
  if(!confettiAnim) animateConfetti();
}

function animateConfetti(){
  confettiAnim = requestAnimationFrame(animateConfetti);
  confettiCtx.clearRect(0,0,canvas.width,canvas.height);
  confettiParticles.forEach(p=>{
    p.x += p.dx; p.y += p.dy; p.rot += p.dRot;
    confettiCtx.save();
    confettiCtx.translate(p.x,p.y);
    confettiCtx.rotate(p.rot*Math.PI/180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w/2,-p.h/2,p.w,p.h);
    confettiCtx.restore();
  });
  confettiParticles = confettiParticles.filter(p=>p.y < canvas.height + 60);
  if(confettiParticles.length===0){
    cancelAnimationFrame(confettiAnim); confettiAnim=null;
  }
}

function triggerSurprises(){
  startCake();
  playChime();
  setupConfetti();
  spawnConfetti(120);
  setTimeout(()=>{ spawnConfetti(80); }, 1400);
  createBalloons(6);
}

const giftThoughts = [
  "In the quiet corners of today, may you find the sweetest of moments and the brightest of smiles.",
  "May each candle you blow carry a wish that lights your way for the whole year.",
  "A gentle reminder: you are cherished, admired, and the world is better with you in it.",
  "May laughter find you often, and may small joys gather like stars around your days.",
  "Wishing you a year of warm hugs, bold dreams, and tiny, wondrous surprises.",
  "May your heart bloom with new hopes, and every tomorrow be kinder than the last.",
  "You are a bright chapter in many lives—may your story this year overflow with wonder.",
  "May love find its way to every corner of your life and make it gentle and full.",
  "Here's to quiet mornings, peaceful evenings, and a life stitched with lovely memories.",
  "May your days be sprinkled with serendipity and wrapped in kindness."
];

function openGift(){
  if(!giftModal) return;
  const text = giftThoughts[Math.floor(Math.random()*giftThoughts.length)];
  giftMessage.textContent = text;
  giftModal.classList.remove('hidden');
  // small celebratory sparkle
  spawnConfetti(40);
  playChime();
}

function closeGiftModal(){
  if(!giftModal) return;
  giftModal.classList.add('hidden');
}

function createBalloons(n=6){
  if(!balloonsLayer) return;
  balloonsLayer.innerHTML = '';
  const colors = ['#ff6b96','#ffd166','#6ee7b7','#96c4ff','#d6a4ff','#ffb86b'];
  for(let i=0;i<n;i++){
    const b = document.createElement('div');
    b.className = 'balloon';
    const size = 44 + Math.round(Math.random()*40);
    b.style.width = size+'px';
    b.style.height = Math.round(size*1.25)+'px';
    b.style.left = Math.round(Math.random()*80)+'%';
    b.style.bottom = '-120px';
    b.style.background = colors[i % colors.length];
    b.style.animation = `floatUp ${6 + Math.random()*4}s ease-in-out infinite`;
    b.style.opacity = 0.98;
    balloonsLayer.appendChild(b);
  }
  setTimeout(()=>{ if(balloonsLayer) balloonsLayer.innerHTML = ''; }, 9000);
}

form.addEventListener('submit', e=>{
  e.preventDefault();
  const name = nameInput.value.trim() || 'Friend';
  generateCard(name);
  result.classList.remove('hidden');
  form.classList.add('hidden');
  triggerSurprises();
});

printBtn.addEventListener('click', ()=>{
  window.print();
});

if(againBtn){
  againBtn.addEventListener('click', ()=>{
    // reset view
    result.classList.add('hidden');
    form.classList.remove('hidden');
    cake.classList.remove('show');
    cake.classList.add('hidden');
    confettiParticles = [];
    if(confettiAnim) { cancelAnimationFrame(confettiAnim); confettiAnim = null }
    if(confettiCtx) confettiCtx.clearRect(0,0,canvas.width,canvas.height);
    if(balloonsLayer) balloonsLayer.innerHTML = '';
  });
}

if(openGiftBtn){ openGiftBtn.addEventListener('click', openGift) }
if(closeGift){ closeGift.addEventListener('click', closeGiftModal) }

window.addEventListener('resize', ()=>{
  if(canvas) {canvas.width = innerWidth; canvas.height = innerHeight}
});

// Init
setupConfetti();
