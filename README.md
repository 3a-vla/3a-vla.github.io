# 3A-VLA project website

Official project website: https://3a-vla.github.io/

This repository hosts a complete, independent copy of the website. It serves all page assets locally and does not redirect to the author’s personal site. The former page at https://zhouzheyuan.github.io/3a-vla/ redirects here.

- Paper: https://arxiv.org/abs/2602.02212
- Code: https://github.com/zhouzheyuan/3a-vla
- Model: https://huggingface.co/AceAction/3A-VLA_Qwen3.5-4B_GameForPeace
- Dataset: https://huggingface.co/datasets/AceAction/AceAction-5M_GameForPeace

## Editing and preview

This is a static website. Edit `index.html`, CSS, JavaScript and the files in `assets/` directly. Video assets retain their original delivery quality and stream through the bundled HLS player.

Run `python3 -m http.server 8039` from this directory to preview the site.

## GitHub Pages

Publish from the `main` branch and the repository root (`/`). `.nojekyll` keeps the site and media files as plain static assets. No build step is required.

## Traffic statistics

A small, muted [Flag Counter visitor map](https://s05.flagcounter.com/more/NEb2/) appears at the bottom of the page. Click the map to see country-level visitor counts and history. The widget image is requested once per page load only on `3a-vla.github.io`, including visits that do not scroll to the footer; local previews do not send visits. A globe icon links to the statistics if the service cannot load.

Counter ID: `NEb2` on `s05.flagcounter.com`. This is a public counter created for this project. Country locations are approximate IP-based results, and historical traffic before installation is not included. Flag Counter counts returning visitors according to its own visitor interval; the figures are not a count of distinct people or button clicks. See the [provider FAQ](https://s05.flagcounter.com/faq.html) for counting details. The former Busuanzi counter has been removed to avoid running two trackers.
