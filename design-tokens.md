# Design Tokens

> Source: Figma `u2BbbcOs58VrEgThdkBPSW`

## CSS Variables

```css
:root {
  /* ── Colors: Primary ─────────────────────────────── */
  --color-primary:          #0088ff;   /* buttons, links, active states */
  --color-primary-light:    #f0fbff;   /* tinted backgrounds */
  --color-primary-gradient: linear-gradient(90deg, #00a1ff, #0087ff); /* button fill */

  /* ── Colors: Text ────────────────────────────────── */
  --color-text:          #101011;   /* primary — headings, strong body */
  --color-text-secondary:#64676c;   /* secondary — normal body */
  --color-text-hint:     #95989d;   /* tertiary — hints, placeholders */
  --color-text-disabled: #d0d2d8;   /* disabled */
  --color-text-inverse:  #ffffff;   /* on dark / primary backgrounds */

  /* ── Colors: Surface ─────────────────────────────── */
  --color-surface:    #ffffff;   /* cards, modals, sheets */
  --color-surface-bg: #f7f9fc;   /* page background, table headers */

  /* ── Colors: Border & Divider ────────────────────── */
  --color-border:           #d3d9e0;  /* input fields, default strokes */
  --color-divider:          #eaecef;  /* list row separators */
  --color-divider-section:  #e4e6ec;  /* section-level dividers */

  /* ── Colors: Status ──────────────────────────────── */
  --color-danger:  #f04330;
  --color-warning: #fa6c00;

  /* ── Typography ──────────────────────────────────── */
  --font: 'PingFang SC', -apple-system, BlinkMacSystemFont, sans-serif;

  --text-xs:   10px; --lh-xs:   14px;  /* micro labels, badges */
  --text-sm:   12px; --lh-sm:   18px;  /* captions, helper text */
  --text-md:   13px; --lh-md:   20px;  /* secondary body */
  --text-base: 14px; --lh-base: 22px;  /* body */
  --text-lg:   15px; --lh-lg:   22px;  /* list titles, buttons */

  --weight-regular: 400;
  --weight-medium:  500;  /* use for emphasized labels / active states */

  /* ── Spacing ─────────────────────────────────────── */
  --space-1: 2px;   /* icon-to-text inline */
  --space-2: 4px;   /* label parts, tag internal padding */
  --space-3: 6px;   /* list item inner gap */
  --space-4: 8px;   /* content area gap */
  --space-5: 10px;
  --space-6: 12px;  /* component vertical padding */
  --space-7: 14px;
  --space-8: 20px;  /* section gap (label ↔ content) */

  /* ── Border Radius ───────────────────────────────── */
  --radius-sm:   4px;   /* cards, images, thumbnails */
  --radius-md:   8px;   /* toast, noticebar, panels */
  --radius-pill: 999px; /* tags, chip buttons */
}
```

## Component Size Reference

| Component | Height / Size |
|---|---|
| Button | 44 / 36 / 28 / 24 px |
| Input · Dropdown · Radio row | 48 px |
| Row unit (list row) | 44 px |
| Tag | 28 / 24 / 20 / 16 px |
| Upload tile | 80 × 80 px |
| Map section | 375 × 220 px |

> No drop shadows — components use `--color-border` strokes for depth instead.
