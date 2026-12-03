(() => {
  const panel = document.querySelector('.about-page .about-right, .home-page .work');
  const desktop = matchMedia('(min-width: 761px)');
  if (!panel) return;

  // Keep native scrolling inside the panel; route scrolling elsewhere to it.
  document.addEventListener('wheel', (event) => {
    if (!desktop.matches || event.ctrlKey || panel.contains(event.target) || !event.deltaY) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 20 : event.deltaMode === 2 ? panel.clientHeight : 1;
    panel.scrollBy({ top: event.deltaY * unit, behavior: 'instant' });
  }, { passive: false });

  document.addEventListener('keydown', (event) => {
    if (!desktop.matches || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey ||
        panel.contains(event.target) || event.target.closest('input,textarea,select,button,a,[contenteditable="true"]')) return;
    const steps = { ArrowDown: 40, ArrowUp: -40, PageDown: panel.clientHeight * .85,
      PageUp: -panel.clientHeight * .85, ' ': panel.clientHeight * (event.shiftKey ? -.85 : .85),
      Home: -panel.scrollHeight, End: panel.scrollHeight };
    if (!(event.key in steps)) return;
    event.preventDefault();
    panel.scrollBy({ top: steps[event.key], behavior: 'instant' });
  });
})();
