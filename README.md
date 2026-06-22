# CryptoPulse Whitepaper SEO

SEO meta tags, Open Graph, Twitter Card, and JSON-LD structured data for the CryptoPulse Whitepaper page (`/whitepaper`).

## Files

| File | Description |
|------|-------------|
| `WhitepaperSEO.js` | Vue-meta compatible JS module — import in your Vue component |
| `WhitepaperSEO-tags.html` | Raw HTML tags — copy into `<head>` if not using vue-meta |

## Usage

### Option A: vue-meta (Recommended for Vue 2)

```js
// In WhitepaperPage.vue
import { whitepaperMeta } from './seo/WhitepaperSEO.js'

export default {
  metaInfo() {
    return whitepaperMeta
  }
}
```

### Option B: Direct HTML

Copy the contents of `WhitepaperSEO-tags.html` into the `<head>` section of your whitepaper page.

## SEO Coverage

- **Primary meta tags** — title, description, keywords, robots, canonical
- **Open Graph** — og:title, og:description, og:image, og:type (article), og:url
- **Twitter Card** — summary_large_image with title, description, image
- **JSON-LD Structured Data:**
  - `WebPage` — page identity
  - `TechArticle` — whitepaper as technical article with author, publisher, sections, keywords
  - `Organization` — CryptoPulse brand with logo
  - `WebSite` — site-level identity
  - `BreadcrumbList` — Home > Whitepaper navigation path
  - `FAQPage` — 4 key questions for Google rich snippets (token info, blockchain, launch date)

## Notes

- All images reference existing assets on `cryptopulse.top`
- `datePublished` and `dateModified` should be updated when content changes
- Add your Twitter/X handle to `twitter:site` when available
- Add social media URLs to `Organization.sameAs` array
