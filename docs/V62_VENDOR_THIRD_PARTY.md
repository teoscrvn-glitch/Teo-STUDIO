# TeoStudio V62 — Vendor assets brought in during Đợt 0

Vendor assets were copied from the user-supplied `teo-vendor-pack.zip` into `frontend/assets/` without overwriting existing files.

| Asset | Version | License / notice | Intended use |
|---|---:|---|---|
| GSAP core | 3.15.1 | GSAP Standard License (see `frontend/assets/vendor/gsap/` and upstream license) | Intro and `/2` hero entrance only |
| Driver.js | 1.14.0 | MIT | Lazy-loaded guide/tour in a later phase |
| Driver checklist | 1.14.0 | MIT | Lazy-loaded checklist in a later phase |
| Driver hints | 1.14.0 | MIT | Lazy-loaded hints in a later phase |
| AutoAnimate | 0.11.0 | MIT | Optional small-list animation in a later phase |
| Be Vietnam Pro | supplied WOFF2 | SIL Open Font License | Locally hosted Vietnamese UI font |
| Lucide extra symbols | supplied SVG symbol set | ISC | Added only missing symbols to `assets/icons.svg` |

No CDN or package installation was used. `skills-reference/` was used as local implementation guidance and was not copied into the public frontend assets.
