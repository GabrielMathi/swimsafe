"use strict";
const film = document.querySelector("#ambient");
const replay = document.querySelector("#replay");
function playFilm() {
  film.currentTime = 0;
  film.play().catch(() => {
    film.classList.remove("visible");
  });
}
film.addEventListener("playing", () => {
  film.classList.add("visible");
  replay.setAttribute("aria-label", "Replay simulation");
});
film.addEventListener("ended", () => film.classList.remove("visible"));
film.addEventListener("error", () => {
  film.classList.remove("visible");
  replay.hidden = true;
});
replay.hidden = false;
replay.addEventListener("click", playFilm);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) playFilm();

const views = document.querySelectorAll("[data-view]");
views.forEach(b => b.onclick = () => {
  document.querySelector(".camera").classList.toggle("thermal", b.dataset.view === "thermal");
  views.forEach(v => v.setAttribute("aria-pressed", String(v === b)));
});
document.querySelectorAll("[data-email]").forEach(a => {
  const email = a.dataset.email.trim();
  if(!email || !/^[^?&#\s@]+@[^?&#\s@]+\.[^?&#\s@]+$/.test(email)) return;
  const label = a.dataset.emailLabel;
  a.textContent = label ? `${label} · ${email}` : email;
  a.href = "mailto:" + email;
  a.hidden = false;
});
