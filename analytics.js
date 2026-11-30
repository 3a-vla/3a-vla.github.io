// The provider requires a visible counter. Keep it small and linked in the footer.
(() => {
  if (window.location.hostname !== '3a-vla.github.io') return;
  const container = document.getElementById('visitor-counter-image');
  if (!container) return;
  const counter = new Image();
  counter.alt = 'Visitor count';
  counter.decoding = 'async';
  counter.fetchPriority = 'low';
  counter.referrerPolicy = 'origin';
  counter.addEventListener('load', () => container.replaceChildren(counter), { once: true });
  counter.src = 'https://s05.flagcounter.com/mini/NEb2/bg_F8F7FC/txt_6A6582/border_F8F7FC/flags_0/';
})();
