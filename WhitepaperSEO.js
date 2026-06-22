/**
 * WhitepaperSEO.js
 *
 * SEO meta tags, Open Graph, Twitter Card, and JSON-LD structured data
 * for the CryptoPulse Whitepaper page.
 *
 * Usage with vue-meta (Vue 2):
 *   Import this in your WhitepaperPage.vue component and spread into metaInfo()
 *
 *   import { whitepaperMeta } from './seo/WhitepaperSEO.js'
 *   export default {
 *     metaInfo() { return whitepaperMeta }
 *   }
 *
 * Usage without vue-meta:
 *   Paste the <meta>, <link>, and <script type="application/ld+json"> tags
 *   from WhitepaperSEO-tags.html directly into your page's <head>.
 */

export const whitepaperMeta = {
  title: 'CryptoPulse Whitepaper — Tokenomics, Roadmap & Technical Architecture',
  htmlAttrs: {
    lang: 'en',
  },
  meta: [
    // ===== Primary Meta =====
    {
      name: 'description',
      content:
        'Read the CryptoPulse Whitepaper. Explore our tokenomics, technical architecture, product roadmap, and vision for building the leading AI-powered Web4.0 decentralized social media platform.',
    },
    {
      name: 'keywords',
      content:
        'CryptoPulse whitepaper, CPC token, Web3 SocialFi, tokenomics, crypto roadmap, blockchain architecture, decentralized social, AI Web4.0, DID, SocialFi toolkit, creator economy, CryptoPulse token allocation',
    },
    { name: 'author', content: 'CryptoPulse' },
    {
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    },
    { name: 'language', content: 'en' },

    // ===== Open Graph =====
    {
      property: 'og:title',
      content: 'CryptoPulse Whitepaper — Tokenomics, Roadmap & Architecture',
    },
    {
      property: 'og:description',
      content:
        'Dive into CryptoPulse\'s whitepaper. Tokenomics, technical architecture, and our roadmap toward the leading Web3 SocialFi platform.',
    },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: 'https://www.cryptopulse.top/whitepaper' },
    {
      property: 'og:image',
      content: 'https://www.cryptopulse.top/assets/hero-static-fLzZ0Njq.jpg',
    },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'CryptoPulse Whitepaper' },
    { property: 'og:site_name', content: 'CryptoPulse' },
    { property: 'og:locale', content: 'en_US' },

    // ===== Twitter Card =====
    { name: 'twitter:card', content: 'summary_large_image' },
    {
      name: 'twitter:title',
      content: 'CryptoPulse Whitepaper — Tokenomics & Roadmap',
    },
    {
      name: 'twitter:description',
      content:
        'Explore CryptoPulse\'s tokenomics, architecture, and vision for Web3 SocialFi.',
    },
    {
      name: 'twitter:image',
      content: 'https://www.cryptopulse.top/assets/hero-static-fLzZ0Njq.jpg',
    },
    { name: 'twitter:image:alt', content: 'CryptoPulse Whitepaper' },
  ],
  link: [
    { rel: 'canonical', href: 'https://www.cryptopulse.top/whitepaper' },
  ],
  script: [
    {
      type: 'application/ld+json',
      json: {
        '@context': 'https://schema.org',
        '@graph': [
          // 1. WebPage
          {
            '@type': 'WebPage',
            '@id': 'https://www.cryptopulse.top/whitepaper#webpage',
            url: 'https://www.cryptopulse.top/whitepaper',
            name: 'CryptoPulse Whitepaper — Tokenomics, Roadmap & Technical Architecture',
            description:
              'Read the CryptoPulse Whitepaper. Explore tokenomics, technical architecture, product roadmap, and the vision for building the leading AI-powered Web4.0 decentralized social media platform.',
            isPartOf: {
              '@id': 'https://www.cryptopulse.top/#website',
            },
            primaryImageOfPage: {
              '@type': 'ImageObject',
              url: 'https://www.cryptopulse.top/assets/hero-static-fLzZ0Njq.jpg',
            },
            inLanguage: 'en-US',
          },
          // 2. Article (Whitepaper as TechArticle)
          {
            '@type': 'TechArticle',
            '@id': 'https://www.cryptopulse.top/whitepaper#article',
            headline: 'CryptoPulse Whitepaper v2.0',
            description:
              'AI-Powered Web4.0 Decentralized Social Media Platform — tokenomics, four-layer architecture, SocialFi toolkit, roadmap 2025–2028.',
            author: {
              '@type': 'Organization',
              name: 'CryptoPulse',
              url: 'https://www.cryptopulse.top',
            },
            publisher: {
              '@type': 'Organization',
              name: 'CryptoPulse',
              url: 'https://www.cryptopulse.top',
              logo: {
                '@type': 'ImageObject',
                url: 'https://www.cryptopulse.top/assets/logo-eA0LTgUz.png',
              },
            },
            datePublished: '2026-01-01',
            dateModified: '2026-06-01',
            mainEntityOfPage: {
              '@id': 'https://www.cryptopulse.top/whitepaper#webpage',
            },
            image: 'https://www.cryptopulse.top/assets/hero-static-fLzZ0Njq.jpg',
            articleSection: [
              'Executive Summary',
              'Market Background & Demand Analysis',
              'Solution',
              'Core Features',
              'Tokenomics',
              'Roadmap',
              'Long-term Vision',
              'Team & Partnerships',
            ],
            keywords: [
              'CryptoPulse',
              'CPC Token',
              'Web3 SocialFi',
              'Tokenomics',
              'Decentralized Social',
              'AI Web4.0',
              'DID',
              'Blockchain Architecture',
            ],
            inLanguage: 'en-US',
          },
          // 3. Organization
          {
            '@type': 'Organization',
            '@id': 'https://www.cryptopulse.top/#organization',
            name: 'CryptoPulse',
            url: 'https://www.cryptopulse.top',
            logo: {
              '@type': 'ImageObject',
              url: 'https://www.cryptopulse.top/assets/logo-eA0LTgUz.png',
            },
            sameAs: [],
          },
          // 4. WebSite
          {
            '@type': 'WebSite',
            '@id': 'https://www.cryptopulse.top/#website',
            url: 'https://www.cryptopulse.top',
            name: 'CryptoPulse',
            publisher: {
              '@id': 'https://www.cryptopulse.top/#organization',
            },
            inLanguage: 'en-US',
          },
          // 5. BreadcrumbList
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: 'https://www.cryptopulse.top/',
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Whitepaper',
                item: 'https://www.cryptopulse.top/whitepaper',
              },
            ],
          },
          // 6. FAQPage (for rich snippets)
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is CryptoPulse (CPC)?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'CryptoPulse is a Web 4.0 AI-powered decentralized social media platform that combines Web3 decentralization with artificial intelligence. Users can create social value, price it via SocialFi mechanisms, and circulate it freely through CPC tokens.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the total supply of CPC tokens?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The total supply of CPC tokens is 1,000,000,000 (1 Billion) with no inflation (fixed cap). The token features a buyback and burn deflation mechanism funded by platform revenue.',
                },
              },
              {
                '@type': 'Question',
                name: 'What blockchain does CryptoPulse use?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'CryptoPulse adopts a multi-chain architecture supporting ERC20 (Ethereum), BSC (BNB Chain), and SOL (Solana), with the final deployment chain to be determined.',
                },
              },
              {
                '@type': 'Question',
                name: 'When will the CPC token launch?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The CPC governance token is planned for launch in H2 2026, including smart contract audit completion and listing on at least 2 centralized exchanges (CEXs).',
                },
              },
            ],
          },
        ],
      },
    },
  ],
}
