# Websoft9 brand

The wordmark and symbol identify Websoft9. The Apache License 2.0 does not grant rights to use trade names or trademarks beyond the limits in section 6. Do not imply endorsement or use the mark as another product's identity. Source: Websoft9 website, `source/src/assets/images/logo/w9.svg`. `mark.svg` is the extracted symbol.

## React components

`@websoft9/brand` exports inline SVG components for each lockup:

- `Websoft9Logo` — horizontal lockup (`508 × 128`)
- `Websoft9LogoStacked` — symbol above wordmark (`380 × 270`)
- `Websoft9Wordmark` — wordmark only (`360 × 66`)
- `Websoft9Mark` — symbol only (`118 × 128`)

Set both width and height to preserve the aspect ratio. Pass `title` for a standalone accessible logo; omit it when the mark is decorative. Use `tone` to select `brand` (default), `black`, `white` or `current`.

```tsx
import {
  Websoft9Logo,
  Websoft9LogoStacked,
  Websoft9Wordmark,
  Websoft9Mark,
} from '@websoft9/brand'

<Websoft9Logo width={200} height={50} title="Websoft9" />
<Websoft9LogoStacked width={160} height={114} title="Websoft9" />
<Websoft9Wordmark width={180} height={33} title="Websoft9" />
<Websoft9Mark width={40} height={43} tone="white" />
```

## SVG files

- `websoft9.svg` — horizontal full color
- `websoft9-stacked.svg` — stacked full color
- `websoft9-wordmark.svg` — wordmark full color
- `websoft9-black.svg` / `websoft9-white.svg` — horizontal black or white
- `mark.svg` — symbol full color
- `mark-black.svg` / `mark-white.svg` — symbol black or white
