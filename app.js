const $ = s => document.querySelector(s);
const HINT = "আলতো করে ট্যাপ কর/সোয়াইপ কর রাহি!";
const h = t => `<h2>${t}</h2>`, p = (t, c = "") => `<p class="pre r ${c}">${t}</p>`, en = t => p(t, "en");
const img = n => `<img class="photo r" src="${PHOTOS[n-1].src}" alt="Rahi Muni" loading="lazy">`;
const cards = a => a.map((t, i) => `<div class="card r en" style="animation-delay:${i*.35}s">${t}</div>`).join("");
const cake = `<div class="party"><div class="candles">${'<button class="candle" aria-label="candle"></button>'.repeat(17)}</div><div class="cake"><b>17</b></div><p class="note" aria-live="polite">১৭টা মোমবাতি। একটা করে ট্যাপ করো, প্রতিটায় একটা উইশ আছে</p><button class="mic">ফুঁ দিয়ে নেভাও</button> <button class="relight">আবার জ্বালাও</button> <button class="cut" hidden>কেক কাটো</button></div>`;
const WISH = ["হাসি","সুস্থতা","শান্তি","সাফল্য","সাহস","আনন্দ","নতুন স্বপ্ন","ভালো বন্ধু","আত্মবিশ্বাস","সুন্দর স্মৃতি","মনের জোর","ভালো ফলাফল","পরিবারের ভালোবাসা","নিরাপদ পথ","কৌতূহল","রহমত","অনেক বরকত"];
const wishes = a => a.map((t, i) => `<button class="wish" data-w><b>Wish ${i+1}</b><span class="en">${t}</span></button>`).join("");

// [নাম, বিষয়বস্তু, ইফেক্ট]
const S = [
["The Welcome", p("কিছু গল্প শব্দে লেখা হয়,\nকিছু গল্প থেকে যায় অনুভবে।") + `<h1 class="r" style="animation-delay:1.2s">অরণ্যা</h1>` + en("A Story Written for You.") + p(HINT) + `<button data-go="1">Enter</button>`, "spark"],
["Happy Birthday", cake + h("Happy Birthday,<br>Rahi Muni!") + img(PICK.birthday) + en("Today is all about celebrating you, your existence, your dreams, and all the beautiful things that make you who you are.\n\nMay this new chapter of your life bring you endless happiness, genuine friendships, beautiful memories, good health, and countless reasons to smile.\n\nMay you always find the courage to follow your dreams, the strength to overcome challenges, and the happiness you truly deserve.\n\nKeep shining, keep growing, and never stop being yourself.\n\nWishing you a wonderful birthday and an even more wonderful year ahead.\n\nWith the warmest wishes,\nRion Khan."), "party"],
["A Little Introduction", h("তোমাকে নিয়ে কয়েকটি কথা") + img(PICK.intro) + p("রাহি মুনি।\nআর আমার দেওয়া নামে, অরণ্যা।\n\nএই ছোট্ট পৃথিবীটা আজ তোমার জন্মদিনের জন্য।"), "petal"],
["Photo Gallery", h("ছবিতে তুমি") + `<div class="grid">${PHOTOS.map((x, i) => `<img src="${x.src}" data-i="${i}" alt="${x.caption || "Rahi Muni"}" loading="lazy">`).join("")}</div>`, ""],
["A Letter for You", h("A Letter for You") + `<button class="env" aria-label="Open letter"></button><p class="en" id="hint">Tap the envelope</p><div class="letter en r" id="page" hidden></div><button id="more" hidden>Next paragraph</button>`, "fly"],
["Why Aronnya?", h("কেন অরণ্যা?") + p("অরণ্য মানে বন।\nসবুজের নীরবতা, গাছের ছায়া, আর এক টুকরো প্রশান্তি।") + img(PICK.forest) + `<p class="note">যেখানে ছোঁবে, সেখানে জোনাকি জ্বলবে</p>` + p("আমি, রিয়ন, প্রকৃতিকে ভালোবাসি। ভালোবাসি নিরিবিলি জায়গা, যেখানে শব্দ কম, অথচ অনুভূতির গভীরতা অনেক বেশি।\n\nসেই ভালো লাগা থেকেই একদিন একটি নাম দিয়েছিলাম, অরণ্যা।\n\nনামটি শুধু একটি ডাকনাম নয়। এর পেছনে আছে আমার প্রকৃতির প্রতি ভালোবাসা, আমার নিজস্ব কিছু অনুভূতি এবং একটি বিশেষ স্মৃতি।\n\nহয়তো নামটির গল্প খুব সাধারণ, কিন্তু আমার কাছে এর অর্থটা একটু আলাদা।"), "leaf"],
["Unsaid Words", h("কিছু কথা, যা হয়তো বলা হয়নি") + cards(["Perhaps I was waiting for you, but maybe I couldn't make that wait meaningful enough.","Perhaps I was trying to understand you, but I couldn't always find the right words or the right moments.","Maybe some of my intentions were misunderstood, and perhaps I also failed to understand yours.","I never wanted to control your choices. I only wanted what I believed was good for you, even if I couldn't always express it properly.","Perhaps life has changed many things, but my good wishes for you remain unchanged."]), "spark"],
["Realization", h("একটু উপলব্ধি") + p("একই মুহূর্তকে দুজন মানুষ দুইভাবে দেখতে পারে।\nআমিও নিখুঁত ছিলাম না। হয়তো সব কিছু ঠিকমতো বুঝতেও পারিনি।") + en("Understanding sometimes arrives slowly. It is all right for two people to remember the same thing differently."), "spark"],
["First Introduction", h("আমাদের প্রথম পরিচয়") + `<div class="date r">21 December, 2025</div>` + p("আমাদের প্রথম কথা শুরু হয়েছিল আমার একটি অজানা স্বপ্নের ভয় নিয়ে।\n\nসেদিনের সেই ছোট্ট কথোপকথন যে একদিন এতগুলো স্মৃতির অংশ হয়ে উঠবে, তা হয়তো তখন ভাবিনি।"), "spark"],
["Thank You", h("Thank You for Being Part of My Journey") + `<div class="cap"></div>` + en("Perhaps you never realized how much your encouragement meant to me. Your mental support became an important part of my journey, and I genuinely believe I might not have made it to Notre Dame College without it. Thank you for being part of that chapter of my life.\n\nYou helped me feel more confident through a difficult academic time. I will always be grateful."), "spark"],
["Grateful For", h("Things I Am Grateful For") + cards(["<em></em>Your encouragement","<em></em>Your mental support","<em></em>The memories we shared","<em></em>The conversations that mattered","<em></em>The role you played in an important chapter of my life"]), ""],
["Never Fade", h("Some Things Never Fade") + en("Some people may not remain beside us forever, but their contribution to our lives will always matter.") + p("সময় এগিয়ে যায়, অনেক কিছু বদলে যায়।\nতবু কিছু স্মৃতি আর কৃতজ্ঞতা যত্নে থেকে যায়।") + `<p class="note">মনে মনে একটা ইচ্ছা করো</p><button id="lantern">ফানুস ওড়াও</button>`, "spark"],
["A New Chapter", h("A New Chapter") + en("As you begin a new chapter of your life, I sincerely wish you both happiness, understanding, respect, and peace. May you always find reasons to support each other and grow together.\n\nMay success and beautiful memories follow you both."), "petal"],
["My Wishes", h("My Wishes for You") + img(10) + `<p class="note">প্রতিটা কার্ডে ট্যাপ করো</p>` + wishes(["May your dreams find their way into reality.","May happiness always find you.","May you never lose your curiosity.","May you always be surrounded by kindness.","May your efforts bring beautiful results.","May you find peace in every chapter of life.","May Allah bless your journey.","May you always have the courage to be yourself.","May good health stay with you.","May the year ahead give you many reasons to smile."]), "spark"],
["Birthday Again", cake + h("Happy Birthday Once Again!") + img(PICK.finale) + en("Today, let there be cake, laughter, and a heart full of joy. Have the happiest birthday, Rahi!"), "party"],
["One Last Message", h("শেষ একটি কথা") + p("অরণ্যা, ভালো থাকিস।\n\nজীবনের প্রতিটি নতুন অধ্যায়ে তোর জন্য অনেক শুভকামনা রইল।\n\nহাসিখুশি থাকিস, নিজের স্বপ্নগুলো পূরণ করিস।"), "spark"],
["The Final Gift", h("A gift from Rion Khan") + `<button class="gift" aria-label="Open gift"><i></i></button><p class="note">বাক্সে তিনবার ট্যাপ করো</p><div class="card r" id="msg" hidden>${p("তোকে একদিন বই দিতে চাইলাম, তুই রিজেক্ট করলি, তার পর থেকেই ভাবলাম কি গিফ্ট দেওয়া যায়। ধর এই ওয়েব পেজটা ই একটা গিফ্ট।")}</div>` + en("For Rahi Muni (অরণ্যা)\n26 December 2026\n\nMade with care by Rion Khan."), "petal"]
];

let at = 0, para = 0, shot = 0;
function effects(k) {
  const set = k === "party" ? ["balloon","confetti","confetti","spark"] : k ? [k] : [];
  $("#fx").innerHTML = set.length ? Array.from({length: k === "fly" ? 4 : 16}, (_, i) => {
    const c = set[i % set.length];
    return `<span class="${c}" style="left:${Math.random()*88}%;--c:${["#e8a0b4","#c3b1e1","#e9c98b"][i%3]};${c === "fly" ? `top:auto;bottom:${5+i*6}%;` : ""}animation-duration:${8+Math.random()*9}s;animation-delay:-${Math.random()*9}s"></span>`;
  }).join("") : "";
}
let taps = 0;
function add(c, css) { const el = document.createElement("span"); el.className = c; el.style.cssText = css; $("#fx").append(el); setTimeout(() => el.remove(), 6000); }
function burst() { for (let i = 0; i < 40; i++) add("confetti", `left:${Math.random()*95}%;--c:${["#e8a0b4","#c3b1e1","#e9c98b"][i%3]};animation-duration:${2.5+Math.random()*3}s`); }
function blow(party, c) {
  if (c.classList.contains("out")) return;
  c.classList.add("out");
  const n = party.querySelectorAll(".candle.out").length, note = party.querySelector(".note");
  note.textContent = `${n}/17  তোমার জন্য: ${WISH[n-1]}`;
  if (n === 17) { note.textContent = "Happy 17th Birthday, Rahi!"; party.querySelector(".cut").hidden = false; burst(); }
}
let hearing = false;
async function listen(party, btn) {
  if (hearing) return;
  hearing = true;
  let stream, ctx;
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio: true});
    ctx = new AudioContext(); await ctx.resume();
    const an = ctx.createAnalyser(), data = new Uint8Array(an.fftSize);
    ctx.createMediaStreamSource(stream).connect(an);
    btn.textContent = "এবার ফোনের কাছে ফুঁ দাও";
    for (let k = 0; k < 100 && party.isConnected && party.querySelector(".candle:not(.out)"); k++) {
      await new Promise(r => setTimeout(r, 120));
      an.getByteTimeDomainData(data);
      const loud = Math.sqrt(data.reduce((a, v) => a + (v-128)**2, 0) / data.length);
      if (loud > 22) [...party.querySelectorAll(".candle:not(.out)")].slice(0, 2).forEach(c => blow(party, c));
    }
  } catch { party.querySelector(".note").textContent = "মাইক পাওয়া যায়নি, ট্যাপ করে নেভাও"; }
  stream?.getTracks().forEach(x => x.stop()); ctx?.close();
  hearing = false; btn.textContent = "ফুঁ দিয়ে নেভাও";
}
function play(e) {
  const t = e.target;
  const party = t.closest(".party");
  if (party) {
    if (t.matches(".candle")) blow(party, t);
    if (t.matches(".relight")) {
      party.querySelectorAll(".candle").forEach(c => c.classList.remove("out"));
      party.querySelector(".cake").classList.remove("sliced");
      party.querySelector(".cut").hidden = true;
      party.querySelector(".note").textContent = "আবার জ্বলে উঠল ১৭টা মোমবাতি";
    }
    if (t.matches(".mic")) listen(party, t);
    if (t.matches(".cut")) { party.querySelector(".cake").classList.add("sliced"); party.querySelector(".note").textContent = "প্রথম টুকরোটা তোমার!"; burst(); }
  }
  if (t.dataset.w !== undefined) t.classList.add("open");
  if (t.id === "lantern") add("lantern", `left:${20+Math.random()*55}%`);
  if (t.matches(".gift")) {
    t.classList.add("shake"); setTimeout(() => t.classList.remove("shake"), 400);
    if (++taps >= 3) { t.classList.add("open"); $("#msg").hidden = false; }
  }
  if (S[at][0] === "Why Aronnya?" && t.closest("#stage")) add("firefly", `left:${e.clientX}px;top:${e.clientY}px`);
}
document.addEventListener("click", play);
function go(n) {
  at = Math.max(0, Math.min(S.length - 1, n)); para = 0; taps = 0;
  $("#stage").innerHTML = `<section>${S[at][1]}</section>`; $("#stage").scrollTop = 0;
  $("#prev").disabled = !at; $("#next").textContent = at === S.length - 1 ? "Start again" : "Next";
  $("#count").textContent = `${at + 1} / ${S.length}`; $("#bar").style.width = (at + 1) / S.length * 100 + "%";
  $("#menu").hidden = true; effects(S[at][2]);
}
let timer;
const heart = t => t.replace("<3", '<s class="heart"></s>');
function type() { // টাইপরাইটার
  clearInterval(timer);
  const el = $("#page"), t = [...LETTER[para]]; let i = 0;
  el.textContent = ""; el.hidden = false; $("#more").hidden = false;
  $("#hint").textContent = `${para + 1} / ${LETTER.length}`;
  $("#more").textContent = para === LETTER.length - 1 ? "Read again" : "Next paragraph";
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return el.innerHTML = heart(LETTER[para]);
  timer = setInterval(() => { el.textContent += t[i++] || ""; if (i >= t.length) clearInterval(timer), el.innerHTML = heart(el.textContent); }, 18);
}
function show(i) { shot = (i + PHOTOS.length) % PHOTOS.length; $("#box img").src = PHOTOS[shot].src; $("#box").hidden = false; }

document.addEventListener("click", e => {
  const t = e.target, d = t.dataset;
  if (t.id === "next") go(at === S.length - 1 ? 0 : at + 1);
  else if (t.id === "prev") go(at - 1);
  else if (d.go) go(+d.go);
  else if (d.i) show(+d.i);
  else if (d.d) show(shot + +d.d);
  else if (t.className === "close") t.parentElement.hidden = true;
  else if (t.className === "env") { t.remove(); type(); }
  else if (t.id === "more") { para = (para + 1) % LETTER.length; type(); }
  else if (t.id === "menuBtn") { $("#menu").hidden = false; $("#menu").innerHTML = `<button class="close">Close</button>` + S.map((s, i) => `<button data-go="${i}">${s[0]}</button>`).join(""); }
});
let x, y;
addEventListener("touchstart", e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, {passive: true});
addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5 || !$("#menu").hidden || e.target.closest(".grid,.letter")) return;
  $("#box").hidden ? go(at + (dx < 0 ? 1 : -1)) : show(shot + (dx < 0 ? 1 : -1));
}, {passive: true});
addEventListener("keydown", e => { const s = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (s) $("#box").hidden ? go(at + s) : show(shot + s); });

const song = $("#song"); song.volume = .25;
song.addEventListener("loadedmetadata", () => $("#music").hidden = false);
$("#music").onclick = () => song.paused ? song.play() : song.pause();
song.onplay = () => $("#music").textContent = "Pause music";
song.onpause = () => $("#music").textContent = "Play music";
go(0);
