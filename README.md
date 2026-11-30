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

The main page contains no visible statistics widget or dashboard link. `analytics.js` requests the existing counter image in the background only on `3a-vla.github.io`; local previews and the dashboard do not add visits. Counter ID: `NEb2` on `s05.flagcounter.com`.

Provider limitation: [Flag Counter’s terms](https://s05.flagcounter.com/terms.html) require its counter and statistics link to remain visible. The requested invisible collection does not meet that requirement, so the provider may suspend it. A provider that explicitly supports invisible collection is needed to remove this dependency risk.

The unlisted dashboard at https://3a-vla.github.io/insights/ shows a rotating globe and country totals. The former `/xx/` address redirects here. It is not linked from the project page and includes `noindex` metadata. It is an unlisted public URL, not password-protected. Country markers use representative country positions, not precise visitor locations.

The `Refresh visitor globe data` workflow runs every 30 minutes and copies public aggregate counts to the `codex/visitor-data` branch. It never changes the main site branch. The dashboard reads that live JSON and falls back to its bundled snapshot if the data branch cannot be reached; it displays the snapshot time and flags delayed updates. Failed or incomplete fetches do not replace the last valid snapshot. GitHub may delay scheduled workflows. The source statistics remain linked for up-to-date counts.

Run `python3 -m unittest discover -s scripts -p test_visitor_stats.py` to check the parser. To refresh a local snapshot: `python3 scripts/update_visitor_stats.py --output insights/visitors.json`.

Counts follow [Flag Counter's visitor rules](https://s05.flagcounter.com/faq.html), are approximate, and exclude traffic before installation. No individual IP addresses are stored in this repository. See `insights/SOURCES.md` for the globe's data and library sources.
