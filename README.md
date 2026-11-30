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

The footer displays total page views and visitors using [Busuanzi](https://busuanzi.ibruce.info/). The service loads asynchronously only on `3a-vla.github.io`; local previews do not send visits. A dash is shown while counts are loading or unavailable. Counts reflect the service’s records for this domain, not historical visits before tracking was enabled.
