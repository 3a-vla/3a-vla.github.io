// Count visits only on the public site, including readers who never reach the footer.
(() => {
  if (window.location.hostname !== '3a-vla.github.io') return;
  const container = document.getElementById('visitor-map-image');
  if (!container) return;

  const map = new Image(250, 140);
  map.alt = 'World map showing visitor countries. Open for visit counts.';
  map.decoding = 'async';
  map.fetchPriority = 'low';
  map.referrerPolicy = 'origin';
  map.addEventListener('load', () => container.replaceChildren(map), { once: true });
  // Keep the globe icon and statistics link usable if the image service is unavailable.
  map.src = 'https://s05.flagcounter.com/map/NEb2/size_t/txt_6A6582/border_F8F7FC/pageviews_0/viewers_3/flags_0/';
})();
