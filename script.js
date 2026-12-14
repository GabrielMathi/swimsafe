"use strict";
const film = document.querySelector("#ambient");
const playback = document.querySelector("#playback");
const playbackIcon = playback.querySelector("path");
const playIcon = playbackIcon.getAttribute("d");
const pauseIcon = "M5 4H10V20H5Z M14 4H19V20H14Z";
function updatePlayback() {
  const playing = !film.paused && !film.ended;
  playback.setAttribute("aria-label", playing ? "Pause simulation" : "Play simulation");
  playbackIcon.setAttribute("d", playing ? pauseIcon : playIcon);
}
function playFilm() {
  if (film.ended) film.currentTime = 0;
  film.play().catch(updatePlayback);
}
film.addEventListener("play", updatePlayback);
film.addEventListener("playing", () => film.classList.add("visible"));
film.addEventListener("pause", updatePlayback);
film.addEventListener("ended", () => {
  film.classList.remove("visible");
  updatePlayback();
});
film.addEventListener("error", () => {
  film.classList.remove("visible");
  playback.hidden = true;
});
playback.hidden = false;
playback.addEventListener("click", () => {
  if (film.paused || film.ended) playFilm();
  else film.pause();
});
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
