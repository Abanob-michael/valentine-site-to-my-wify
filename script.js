// ===== PASSWORD =====
const PASSWORD = "مهرتي🫀";

const lock = document.getElementById("lock");
const lockInput = document.getElementById("lockInput");
const lockBtn = document.getElementById("lockBtn");
const lockErr = document.getElementById("lockErr");

// ===== SCREENS =====
const screenQuestion = document.getElementById("screenQuestion");
const screenGifts = document.getElementById("screenGifts");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const noMsg = document.getElementById("noMsg");
const backBtn = document.getElementById("backBtn");
const celebrateBtn = document.getElementById("celebrateBtn");

// ===== GIFTS / MODAL =====
const modal = document.getElementById("modal");
const modalClose = document.getElementById("modalClose");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

// ===== ARABIC TEXT (YOUR TEXT) =====
const AR_INTRO_TEXT =
`كل سنة وانتي طيبة يا حبيبي ويروحي وقلبي وعمري كله بجد يا مهرا يا حبيبتي، انتي كل حاجة بالنسبالي.
وديما كتير بحسك إنك بنتي وغيرتي عليكي وتحكماتي عارف إنها صعبة وخنقة، بس أنا عاوزك تبقي ليا وبتاعتي عشان بحبك عشان أناني فيكي وبحب كل تفصيلة فيكي بجد، وعاوز ديما اهد الدنيا عشانك.

ومتعرفيش قد إيه أنا بخاف عليكي أوي، لما تتأخري بره البيت ببقى مبينلك إني زعلان ومتعصب بس بيبقى كله خوف عليكي عشان مش معاكي وخايف تحصلك حاجة، ربنا معاكي ويحميكي من أي شر ❤️

ينور عيني… كلها كام سنة وهنبقى مع بعض، وهفرتك اللي يبصلك 😡

ونفسي متخبيش عليا زعلك وإنك مضايقة عشان منفهمش غلط وتحصل مشاكل، الكلام ده بجد.
قولي بس اللي مزعلك وسيبي الباقي عليا ينور عيني ❤️
وغير كده أنا مش هرضى إنك تبقي مضايقة حتى لو مش مني، ومش هتندمي عشان زعلك غالي عليا أوي، وهعمل أي حاجة عشان أرضيكي، بحبك أوي.

بحب أوي كلامنا مع بعض والوقت اللي بقضيه معاكي، حتى لو عشر دقايق في اليوم وكلها نكد وخناق بس بحبك.
وقتك معايا بتبقى أحلى عشر دقايق في اليوم، ولا الفيديو اللي بتبعتيه ليا ببقى طاير من الفرحة، بتبقى مزه كده وعاوز اكلك واقطع خدودك دي بوث، بعشقك يا يكتكوتي 😘

ربنا يخليكي ليا يا مزتي وأحلى واحدة شافتها عيني 😘
هتجوزك يا بسبوستي 🫵🏼

وفاكر لغاية دلوقتي أيامنا لما كنا في بحر مرينا وكنا قاعدين مع بعض وقعدنا نضحك ومستغربين إحنا شبه بعض عشان عارفين نفس مشاهير اليوتيوب 😂❤️
ولا لما كنتي تاخدي التليفون وتقعدي تجري وأنا أجري وراكي ونضحك، فاكر الأيام دي وعمري ما هنساها، الكلام ده بقاله سبع سنين أو ستة.

وكمان لما كنا حولي بارك وركبنا الملاهي وقعدنا جنب بعض ونضحك، كنتي سحرالي ومن وأنا صغير 😂❤️
كنتي زي القمر لما كنتي تعملي القصة بتاعت شعرك وكان قصير، حقيقي كنت واقع في حبك، لدرجة إنك حببتيني في أغنية البخت بتاعت ويجز عشان كنت بتخيلك، وكل ما أسمعها بفتكرك 😂❤️❤️

أنا الكلام ده طالع من قلبي وحبيت أفكرك وأعرفك إنك في روحي وفي قلبي ومن وإحنا صغيرين.`;

const AR_AFTER_YES_TEXT =
`انا بقالي اسبوع بعمل في كود بتاع الموقع ده عشان اعبرلك جزء بسيط عن حبي ليكي مناسبة الفالنتاين
انا مش عارف اجبلك هدايا او ورد بسبب البعد الي مبينا بس على قد ما قدر مش بخليه يأثر على حبنا وعلى علقتنا
يارب الي عملته ده يفرحك وحقيقي الكلام ده طالع من جوايا ومن قلبي

بحبك وبموت فيكي يا عمري كله 🫀`;

document.getElementById("arabicIntro").textContent = AR_INTRO_TEXT;
document.getElementById("arabicAfterYes").textContent = AR_AFTER_YES_TEXT;

// ===== LOCK CHECK =====
function checkPass(){
  const v = (lockInput.value || "").trim();
  if (v === PASSWORD){
    lock.style.display = "none";
    burstConfetti();
  } else {
    lockErr.textContent = "Wrong password 😢";
    lockInput.focus();
    lockInput.select();
  }
}

lockBtn.addEventListener("click", checkPass);
lockInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkPass();
});

// ===== HEART LANE (like video) =====
const lane = document.getElementById("heartsLane");
const HEARTS = ["❤️","💗","💖","💕"];
function spawnHeart(){
  const el = document.createElement("div");
  el.className = "heartDrop";
  el.textContent = HEARTS[Math.floor(Math.random()*HEARTS.length)];
  el.style.left = Math.floor(Math.random()*50) + "px";
  el.style.fontSize = (18 + Math.random()*12) + "px";
  const dur = 3.2 + Math.random()*2.8;
  el.style.animationDuration = dur + "s";
  lane.appendChild(el);
  setTimeout(()=> el.remove(), (dur+0.2)*1000);
}
setInterval(spawnHeart, 220);

// ===== NO button playful =====
let noCount = 0;
const NO_LINES = [
  "Are you sure? 😭",
  "Pleaseee 🥺",
  "Don’t do me like that 😢",
  "Try again 😅"
];

noBtn.addEventListener("mouseover", () => {
  const dx = (Math.random()*240 - 120);
  const dy = (Math.random()*140 - 70);
  noBtn.style.transform = `translate(${dx}px, ${dy}px)`;
});

noBtn.addEventListener("click", () => {
  noCount++;
  noMsg.textContent = NO_LINES[Math.min(noCount-1, NO_LINES.length-1)];
  const scale = 1 + Math.min(noCount*0.06, 0.35);
  yesBtn.style.transform = `scale(${scale})`;
});

screenQuestion.addEventListener("mouseleave", () => {
  noBtn.style.transform = "translate(0,0)";
});

// ===== YES -> show gifts =====
yesBtn.addEventListener("click", () => {
  screenQuestion.classList.remove("active");
  screenGifts.classList.add("active");
  burstConfetti();
});

backBtn.addEventListener("click", () => {
  screenGifts.classList.remove("active");
  screenQuestion.classList.add("active");
});

// ===== Gifts open =====
document.querySelectorAll(".gift").forEach(btn => {
  btn.addEventListener("click", () => {
    const n = btn.getAttribute("data-gift");
    modalTitle.textContent = `Gift ${n}`;

    // هدايا بسيطة (لو عايز تغيّر نصهم ابعتهولي)
    const giftTexts = {
      "1": "🎁 هديتي الأولى: حضن جامد منك لما نشوف بعض ❤️",
      "2": "🎁 هديتي التانية: خروجة سوا + صور كتير ونضحك زي زمان 😂❤️",
      "3": "🎁 هديتي التالتة: وعد مني… عمري ما هسيب زعلك لوحدك 🫀"
    };

    modalText.textContent = giftTexts[n] || "❤️";
    modal.classList.add("show");
    modal.setAttribute("aria-hidden","false");
  });
});

modalClose.addEventListener("click", () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) modalClose.click();
});

// ===== Confetti (simple) =====
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");
let W, H;
function resize(){
  W = confettiCanvas.width = window.innerWidth;
  H = confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

let pieces = [];
function burstConfetti(){
  const count = 140;
  const x0 = W/2, y0 = H/3;
  for(let i=0;i<count;i++){
    pieces.push({
      x:x0, y:y0,
      vx:(Math.random()*6-3),
      vy:(Math.random()*-7-2),
      r:2 + Math.random()*3,
      emoji: ["❤️","💖","💗"][Math.floor(Math.random()*3)]
    });
  }
}
function tick(){
  ctx.clearRect(0,0,W,H);
  pieces = pieces.filter(p => p.y < H + 40);
  for(const p of pieces){
    p.vy += 0.12;
    p.x += p.vx;
    p.y += p.vy;
    ctx.font = `${14 + p.r*2}px Arial`;
    ctx.globalAlpha = Math.max(0, Math.min(1, (H - p.y)/H + 0.2));
    ctx.fillText(p.emoji, p.x, p.y);
    ctx.globalAlpha = 1;
  }
  requestAnimationFrame(tick);
}
tick();

celebrateBtn.addEventListener("click", burstConfetti);
