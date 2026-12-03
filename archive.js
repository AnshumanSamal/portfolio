const gallery = document.querySelector('.archive-gallery');
const group = gallery.querySelector('.archive-group');
// 40 pixels per second: each 290px card plus gap passes in eight seconds.
gallery.querySelector('.archive-track').style.animationDuration = `${group.children.length * 320 / 40}s`;
const duplicate = group.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
duplicate.inert = true;
gallery.querySelector('.archive-track').append(duplicate);
const toggle = document.querySelector('.archive-toggle');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
function updatePlayback() {
  gallery.classList.toggle('is-paused', paused);
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Play carousel' : 'Pause carousel';
  gallery.querySelectorAll('video').forEach(video => {
    video.muted = true;
    if (paused || document.hidden) video.pause();
    else video.play().catch(() => {});
  });
}
toggle.addEventListener('click', () => { paused = !paused; updatePlayback(); });
reducedMotion.addEventListener('change', () => { paused = reducedMotion.matches; updatePlayback(); });
document.addEventListener('visibilitychange', updatePlayback);
updatePlayback();
