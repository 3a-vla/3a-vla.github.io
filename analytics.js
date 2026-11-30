// Record production page loads without adding a visible homepage widget.
// Flag Counter requires visible attribution; see the provider limitation in README.md.
(() => {
  if (window.location.hostname !== '3a-vla.github.io') return;
  const counter = new Image();
  counter.referrerPolicy = 'origin';
  counter.fetchPriority = 'low';
  counter.src = 'https://s05.flagcounter.com/mini/NEb2/bg_F8F7FC/txt_6A6582/border_F8F7FC/flags_0/';
})();
