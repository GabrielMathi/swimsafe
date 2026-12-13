"use strict";
const player = document.querySelector("#player");
const film = player.querySelector("video");
const scenes = [...player.querySelectorAll("[data-time]")];
function playFrom(time) {
  film.currentTime = time;
  film.play().catch(() => { /* Native controls remain available if playback is blocked. */ });
}
for (const link of document.querySelectorAll("[data-watch]")) {
  link.addEventListener("click", event => {
    if (!player.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    ambient.pause(); ambient.classList.remove("visible"); player.showModal();
    playFrom(0);
  });
}
player.querySelector("#close").onclick = () => player.close();
player.addEventListener("click", e => {
  const r = player.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) player.close();
});
player.addEventListener("close", () => film.pause());
scenes.forEach(b => b.onclick = () => playFrom(+b.dataset.time));
film.ontimeupdate = () => {
  const current = scenes.filter(b => +b.dataset.time <= film.currentTime).pop();
  scenes.forEach(b => {
    b.classList.toggle("current", b === current);
    b.setAttribute("aria-current", String(b === current));
  });
};
const views = document.querySelectorAll("[data-view]");
views.forEach(b => b.onclick = () => {
  document.querySelector(".camera").classList.toggle("thermal", b.dataset.view === "thermal");
  views.forEach(v => v.setAttribute("aria-pressed", String(v === b)));
});
document.querySelectorAll("[data-email]").forEach(a => {
  const email = window.swimSafe?.emails?.[a.dataset.email]?.trim();
  if(!email || !/^[^?&#\s@]+@[^?&#\s@]+\.[^?&#\s@]+$/.test(email)) return;
  a.textContent = (a.dataset.email === "team" ? "Contact the team · " : "") + email;
  a.href = "mailto:" + email;
  a.hidden = false;
});

const ambient = document.querySelector('#ambient');
const motion = document.querySelector('#motion');
motion.hidden = false;
function updateMotion(){
  const active = !ambient.paused && !ambient.ended;
  motion.setAttribute('aria-label',active?'Pause animation':'Play animation');
  motion.querySelector('path').setAttribute('d',active?'M5 4H10V20H5Z M14 4H19V20H14Z':'M6 3L21 12L6 21Z');
}
ambient.onplaying = () => {ambient.classList.add('visible');updateMotion()};
ambient.onpause = updateMotion;
ambient.onended = () => {ambient.classList.remove('visible');updateMotion()};
ambient.onerror = () => {motion.hidden=true;ambient.classList.remove('visible')};
function startIntro(){
  ambient.muted=true;
  if(!ambient.classList.contains('visible')) ambient.currentTime=0;
  ambient.play().catch(updateMotion);
}
motion.onclick = () => ambient.paused ? startIntro() : ambient.pause();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches) startIntro();
