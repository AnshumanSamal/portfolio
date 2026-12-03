/* Scale fixed Figma artwork inside fluid HTML layouts without distorting it. */
const artBoxes = document.querySelectorAll('.art-box');
const scaleArt = box => {
  const width = box.getBoundingClientRect().width;
  if (width) box.style.setProperty('--art-scale', width / Number(box.style.getPropertyValue('--art-width')));
};
const artObserver = new ResizeObserver(entries => entries.forEach(({target}) => scaleArt(target)));
artBoxes.forEach(box => { scaleArt(box); artObserver.observe(box); });

const viewport = document.querySelector('.carousel-window');
const track = viewport.querySelector('.carousel-track');
const group = track.querySelector('.carousel-group');
const toggle = document.querySelector('.carousel-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = false;
const duplicate = group.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
duplicate.inert = true;
track.append(duplicate);
duplicate.querySelectorAll('.art-box').forEach(box => { scaleArt(box); artObserver.observe(box); });
function updateMotion() {
  const reduced = reducedMotion.matches;
  const speed = matchMedia('(max-width:760px)').matches ? 24 : 60;
  track.style.setProperty('--duration', `${group.getBoundingClientRect().width / speed}s`);
  track.classList.toggle('is-animated', !reduced);
  track.classList.toggle('is-paused', paused || document.hidden);
  viewport.classList.toggle('is-running', !reduced && !paused);
  duplicate.hidden = reduced;
  duplicate.style.display = reduced ? 'none' : '';
  toggle.hidden = reduced;
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.textContent = paused ? 'Resume animation' : 'Pause animation';
}
function setPaused(next) {
  if (next === paused) return;
  const distance = group.getBoundingClientRect().width;
  const speed = matchMedia('(max-width:760px)').matches ? 24 : 60;
  if (next) {
    const transform = getComputedStyle(track).transform;
    const offset = transform === 'none' ? 0 : -new DOMMatrixReadOnly(transform).m41;
    paused = true;
    updateMotion();
    track.style.animation = 'none';
    viewport.scrollLeft = offset % distance;
  } else {
    const offset = viewport.scrollLeft % distance;
    track.style.animation = '';
    track.style.animationDelay = `${-offset / speed}s`;
    viewport.scrollLeft = 0;
    paused = false;
    updateMotion();
  }
}
toggle.addEventListener('click', () => setPaused(!paused));
viewport.addEventListener('keydown', event => {
  if (['ArrowLeft','ArrowRight'].includes(event.key)) {
    event.preventDefault();
    setPaused(true);
    viewport.scrollBy({left:(event.key === 'ArrowRight' ? 1 : -1) * (innerWidth <= 760 ? 382 : 1040),behavior:'auto'});
  }
});
reducedMotion.addEventListener('change', updateMotion);
document.addEventListener('visibilitychange', updateMotion);
new ResizeObserver(updateMotion).observe(group);
updateMotion();

// Begin with the supplier-information screen featured in the case-study design.
const firstStep = group.children[0].getBoundingClientRect().width + parseFloat(getComputedStyle(group).gap);
track.style.animationDelay = `${-firstStep / (innerWidth <= 760 ? 24 : 60)}s`;
