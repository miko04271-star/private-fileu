const views = {
  intro: document.getElementById('v-intro'),
  home: document.getElementById('v-home'),
  congrats: document.getElementById('v-congrats'),
  gifts: document.getElementById('v-gifts'),
  quiz: document.getElementById('v-quiz'),
  letter: document.getElementById('v-letter'),
  photos: document.getElementById('v-photos')
};

function show(v){
  Object.values(views).forEach(e=>{
    e.classList.add('hidden');
    e.classList.remove('enter');
  });
  const el = views[v];
  el.classList.remove('hidden');
  // trigger entry animation
  requestAnimationFrame(()=> el.classList.add('enter'));
  window.scrollTo({top:0, behavior:'smooth'});
}

document.getElemente = null;

// navigation
document.getElementById('toHome').onclick=()=>show('home');
document.getElementById('yesBtn').onclick=()=>show('congrats');
document.getElementById('toGifts').onclick=()=>show('gifts');
document.querySelectorAll('.backToGifts').forEach(b=>b.onclick=()=>show('gifts'));
document.getElementById('gift1').onclick=()=>show('quiz');
document.getElementById('gift2').onclick=()=>show('letter');
document.getElementById('gift3').onclick=()=>show('photos');

// countdown (dynamic next Feb 14)
const cdEl = document.getElementById('cd');
function getNextFeb14(){
  const now = new Date();
  const year = (now.getMonth() > 1 || (now.getMonth() === 1 && now.getDate() > 14))
    ? now.getFullYear() + 1
    : now.getFullYear();
  return new Date(year, 1, 14, 0, 0, 0).getTime();
}
let target = getNextFeb14();
setInterval(()=>{
  const now=Date.now();
  let d=target-now;
  if(d <= 0){
    cdEl.textContent = "It’s Valentine’s Day ❤️";
    target = getNextFeb14();
    return;
  }
  const dd=Math.floor(d/86400000);
  const hh=Math.floor((d%86400000)/3600000);
  const mm=Math.floor((d%3600000)/60000);
  const ss=Math.floor((d%60000)/1000);
  cdEl.textContent=`${dd}d ${hh}h ${mm}m ${ss}s`;
},1000);

// "NO" dodge inside card bounds (starts next to YES, then dodges)
const noBtn=document.getElementById('noBtn');
const card=document.getElementById('homeCard');
let startedDodge=false;

function clamp(v, min, max){ return Math.min(Math.max(v, min), max); }

function activateDodge(){
  if(!startedDodge){
    startedDodge=true;
    noBtn.classList.add('dodging');
  }
}

function dodge(){
  activateDodge();
  const r = card.getBoundingClientRect();
  const b = noBtn.getBoundingClientRect();
  const pad = 14;

  const maxLeft = r.width - b.width - pad;
  const maxTop  = r.height - b.height - pad;

  const left = pad + Math.random() * Math.max(0, maxLeft - pad);
  const topMin = Math.max(pad, r.height * 0.55);
  const top = topMin + Math.random() * Math.max(0, (maxTop - topMin));

  noBtn.style.left = clamp(left, pad, maxLeft) + "px";
  noBtn.style.top  = clamp(top,  topMin, maxTop) + "px";
  noBtn.style.transform = "none";
}

noBtn.addEventListener('mouseenter', dodge);
noBtn.addEventListener('click', dodge);

// music: autoplay on first user interaction + control button
const audio=document.getElementById('bgm');
const mbtn=document.getElementById('musicBtn');
let started=false;
document.body.addEventListener('click',()=>{
  if(!started){
    audio.play().catch(()=>{});
    started=true;
    mbtn.textContent='⏸';
  }
},{once:true});

mbtn.onclick=()=>{
  if(audio.paused){
    audio.play().catch(()=>{});
    mbtn.textContent='⏸';
  }else{
    audio.pause();
    mbtn.textContent='▶';
  }
};

// QUIZ: selectable answers + hover handled in CSS
const quizRoot = document.getElementById('v-quiz');
const submit = document.getElementById('submitQuiz');
const result = document.getElementById('quizResult');

const selections = new Map(); // qIndex -> button

quizRoot.querySelectorAll('.quiz-q').forEach((qEl, qIndex)=>{
  qEl.querySelectorAll('.answers button').forEach((btn)=>{
    btn.addEventListener('click', ()=>{
      // clear previous selected
      qEl.querySelectorAll('.answers button').forEach(b=>b.classList.remove('selected'));
      btn.classList.add('selected');
      selections.set(qIndex, btn.textContent.trim());
      result.textContent = "";
    });
  });
});

submit.addEventListener('click', ()=>{
  const total = quizRoot.querySelectorAll('.quiz-q').length;
  if(selections.size < total){
    result.textContent = "Pick one answer for each question first 😏❤️";
    return;
  }
  result.textContent = "Perfect — just like us 💗 Now go open your next gift.";
});