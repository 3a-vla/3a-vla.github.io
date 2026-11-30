// Count only visits to the public project site, never local previews.
(() => {
  if (window.location.hostname !== '3a-vla.github.io') return;

  const script = document.createElement('script');
  script.src = 'https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js';
  script.async = true;
  document.head.appendChild(script);
})();
