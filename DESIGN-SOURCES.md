# Design sources

The preceding Finality edition introduced the following artwork. The lunar memorial edition reuses these repository assets and retains the existing GitHub Pages configuration.

- Opening reference: [Honkai Impact 3rd — Graduation Trip, official PV](https://www.bilibili.com/video/BV1Kj411g7Lu/). The opening uses a custom fan-site emblem and a new train environment, not the production studios' logos.
- `images/finality/graduation.webp`: official PV cover, retrieved from the public Bilibili video metadata. Source: https://i1.hdslb.com/bfs/archive/05133458ba400998f8b87532c46f781059c5c8d7.jpg
- `images/finality/kiana.webp`: Herrscher of Finality character render retrieved from [Marisa Impact's character page](https://marisaimpact.com/valk/hofi). Source: https://marisaimpact.com/images/valkfull/kiana_hofi.webp . Character artwork belongs to miHoYo / HoYoverse.
- `images/finality/portrait.webp` and `wallpaper.webp`: retained reference wallpapers from [the Herrscher of Finality wallpaper post](https://www.taptap.cn/moment/365449874247780737). Not required by the current page.
- `images/finality/train.webp`: newly generated environment illustration made using the built-in image generation tool. The generation prompt is saved in `images/finality/train.prompt.txt`.
- Original chibi image, runner atlas, music playlist, fan copy, greeting logic, and local game records are retained.

## Preservation

`v2_final/` contains all 21 source files from the previous website, copied byte-for-byte before this redesign. It includes the earlier `v1/` archive and runs independently via `v2_final/index.html`. The Git database and ignored temporary QA files are not part of the website archive.

## Local preview

Open `index.html` directly, or run `npm run dev` and visit the printed local URL. The current edition starts at the cover. Use the header’s film button to play the opening. Reduced motion presents a still carriage. The footer motion switch controls decorative effects.

The memorial edition loads `css/memorial.css`, `css/film-game.css` and `js/experience.js`. Earlier stylesheet URLs are retained for compatibility.

## Lunar memorial edition

The original `lunar-study.webp` is a procedural illustration: layered noise, irregular rims and directional shading on a projected sphere. It is decorative art, not astronomical data. The 640-pixel character and 780-pixel train files are resized copies of the repository assets listed above. Reference-site screenshots in `docs/design-research/arknights/` document design observations only. The site renders none of these reference images.

README.zh-CN.md and README.md provide Chinese and English documentation, including the GPT6.1Astra creative assistance credit.