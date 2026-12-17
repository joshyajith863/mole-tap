"use strict";
const ROUND = 30;
const $ = id => document.getElementById(id);
const holes = [...Array(9)].map((_, i) => {
  const b = document.createElement("button");
  b.className = "hole";
  b.setAttribute("aria-label", `Hole ${i + 1}`);
  b.onclick = () => tap(i);
  return b;
});
$("field").append(...holes);
const state = Array(9).fill(null); // null | { kind, until }
let score = 0, left = 0, running = false, nextSpawn = 0, endAt = 0, raf = 0;

function setHole(i, kind) {
  state[i] = kind ? { kind, until: performance.now() + stayTime() } : null;
  holes[i].textContent = kind === "mole" ? "🐹" : kind === "bomb" ? "💣" : "";
  holes[i].classList.toggle("pop", !!kind);
}
const progress = () => 1 - left / ROUND;                 // 0 at start, 1 at end
const stayTime = () => 1100 - progress() * 600;          // ms a mole stays up
const gap = () => 700 - progress() * 400;                // ms between spawns

function tap(i) {
  if (!running || !state[i]) return;
  score += state[i].kind === "mole" ? 1 : -3;
  holes[i].classList.add("hit");
  setTimeout(() => holes[i].classList.remove("hit"), 150);
  setHole(i, null);
  $("score").textContent = score;
}

function frame(now) {
  left = Math.max(0, (endAt - now) / 1000);
  $("time").textContent = Math.ceil(left);
  state.forEach((s, i) => { if (s && now > s.until) setHole(i, null); });
  if (now >= nextSpawn) {
    const free = state.map((s, i) => (s ? -1 : i)).filter(i => i >= 0);
    if (free.length) setHole(free[Math.floor(Math.random() * free.length)], Math.random() < 0.18 ? "bomb" : "mole");
    nextSpawn = now + gap();
  }
  if (left <= 0) return finish();
  raf = requestAnimationFrame(frame);
}

function finish() {
  running = false;
  state.forEach((_, i) => setHole(i, null));
  const best = Number(localStorage.getItem("mole-best")) || 0;
  if (score > best) localStorage.setItem("mole-best", score);
  $("best").textContent = Math.max(best, score);
  $("msg").textContent = `Time's up! You scored ${score}.${score > best ? " New best!" : ""}`;
  $("start").disabled = false;
  $("start").textContent = "Play again";
}

$("start").onclick = () => {
  score = 0; running = true;
  $("score").textContent = 0;
  $("msg").textContent = "Go!";
  $("start").disabled = true;
  endAt = performance.now() + ROUND * 1000;
  nextSpawn = 0;
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(frame);
};
document.addEventListener("keydown", e => {
  const n = Number(e.key);
  if (n >= 1 && n <= 9) tap([6, 7, 8, 3, 4, 5, 0, 1, 2][n - 1]); // keypad layout: 7 8 9 on top
});
$("best").textContent = localStorage.getItem("mole-best") || 0;
