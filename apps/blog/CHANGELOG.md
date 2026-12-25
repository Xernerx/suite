<!-- @format -->

# blog

## 1.2.5

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.22.1
  - @xernerx/lib@1.33.0
  - @xernerx/providers@0.26.2
  - @xernerx/feedback@0.7.7
  - @xernerx/ui@0.11.2

## 1.2.4

### Patch Changes

- ## Faster Scoped Cloud Deployments
  
  Configured scoped deployment installs for Xernerx Blog so updates build and ship faster without installing unrelated platform packages.
  
  ### Changed
  
  - **Deployment Build Pipeline**: Scoped cloud deployment installs exclusively to Xernerx Blog and its shared libraries, reducing build install size and speeding up release rollouts.
- Updated dependencies
  - @xernerx/components@0.22.0
  - @xernerx/lib@1.32.0
  - @xernerx/providers@0.26.1
  - @xernerx/ui@0.11.1
  - @xernerx/feedback@0.7.6

## 1.2.3

### Patch Changes

- ## Environment-Aware Newsroom Session Routing
  
  Keep Blog navigation links and authentication state aligned with the active Canary or Production domain.
  
  ### Changed
  
  - **Host-Matched Environment Routing**: Resolve active Suite environment links directly from the incoming request hostname.
- Updated dependencies
  - @xernerx/components@0.21.0
  - @xernerx/lib@1.31.0
  - @xernerx/providers@0.26.0
  - @xernerx/ui@0.11.0
  - @xernerx/feedback@0.7.5

## 1.2.2

### Patch Changes

- ## Updated Dependencies
  
  Updated Dependencies

## 1.2.1

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.30.1
  - @xernerx/components@0.20.1
  - @xernerx/providers@0.25.1
  - @xernerx/feedback@0.7.4
  - @xernerx/ui@0.10.4

## 1.2.0

### Minor Changes

- ## Article Reading Progress, AI Discovery & SEO Metadata
  
  Added `llms.txt` discovery, improved article reading layout and structured metadata, and synchronized the 26-accent brand asset kit.
  
  ### Added
  
  - **AI & Crawler Discovery (`/llms.txt`)**: Added a structured `llms.txt` route and refined `robots.ts` and root layout metadata for official newsroom articles.
  
  ### Changed
  
  - **Article Reader Experience**: Refined `BlogArticleClient` typography, header spacing, and 26-accent static brand assets.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.20.0
  - @xernerx/feedback@0.7.3
  - @xernerx/lib@1.30.0
  - @xernerx/providers@0.25.0
  - @xernerx/styles@0.4.5
  - @xernerx/ui@0.10.3

## 1.1.15

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.29.1
  - @xernerx/components@0.19.2
  - @xernerx/providers@0.24.4
  - @xernerx/feedback@0.7.2
  - @xernerx/ui@0.10.2

## 1.1.14

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.19.1
  - @xernerx/lib@1.29.0
  - @xernerx/providers@0.24.3
  - @xernerx/styles@0.4.4
  - @xernerx/ui@0.10.1
  - @xernerx/feedback@0.7.1

## 1.1.13

### Patch Changes

- ## Article Slug Aliases & Shimmer Loading Skeletons
  
  Improved article link reliability and added loading skeletons across the Xernerx Blog.
  
  ### Added
  
  - **Blog Loading Skeletons**: Added shimmer skeletons for featured heroes, article grids, and individual post pages during loading.
  
  ### Changed
  
  - **Short Slug Resolution**: Supported short article URL slugs alongside full canonical slugs so shared links always resolve cleanly.
- Updated dependencies
  - @xernerx/components@0.19.0
  - @xernerx/feedback@0.7.0
  - @xernerx/lib@1.28.0
  - @xernerx/providers@0.24.2
  - @xernerx/styles@0.4.3
  - @xernerx/ui@0.10.0

## 1.1.12

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.27.1
  - @xernerx/components@0.18.1
  - @xernerx/providers@0.24.1
  - @xernerx/feedback@0.6.3
  - @xernerx/ui@0.9.2

## 1.1.11

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.18.0
  - @xernerx/feedback@0.6.2
  - @xernerx/lib@1.27.0
  - @xernerx/providers@0.24.0
  - @xernerx/ui@0.9.1

## 1.1.10

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.26.0
  - @xernerx/ui@0.9.0
  - @xernerx/components@0.17.1
  - @xernerx/providers@0.23.1
  - @xernerx/feedback@0.6.1

## 1.1.9

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.17.0
  - @xernerx/feedback@0.6.0
  - @xernerx/lib@1.25.0
  - @xernerx/providers@0.23.0
  - @xernerx/ui@0.8.9

## 1.1.8

### Patch Changes

- ## Resilient Article Metadata & Sitemap Discovery
  
  Improved public article metadata resolution and social preview cards across the newsroom.
  
  ### Changed
  
  - **Article & Sitemap Fallbacks**: Added resilient public API fallback resolution for article pages and sitemaps along with official `@XernerxStudios` social card tags.
- Updated dependencies
  - @xernerx/components@0.16.2
  - @xernerx/lib@1.24.0
  - @xernerx/ui@0.8.8
  - @xernerx/providers@0.22.7
  - @xernerx/feedback@0.5.9

## 1.1.7

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.23.1
  - @xernerx/providers@0.22.6
  - @xernerx/ui@0.8.7
  - @xernerx/components@0.16.1
  - @xernerx/feedback@0.5.8

## 1.1.6

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.16.0
  - @xernerx/lib@1.23.0
  - @xernerx/providers@0.22.5
  - @xernerx/feedback@0.5.7
  - @xernerx/ui@0.8.6

## 1.1.5

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.15.5
  - @xernerx/lib@1.22.2
  - @xernerx/providers@0.22.4
  - @xernerx/styles@0.4.2
  - @xernerx/ui@0.8.5
  - @xernerx/feedback@0.5.6

## 1.1.4

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.15.4
  - @xernerx/lib@1.22.1
  - @xernerx/providers@0.22.3
  - @xernerx/feedback@0.5.5
  - @xernerx/ui@0.8.4

## 1.1.3

### Patch Changes

- ## Newsroom Layout & Ad Placement Support

    Enabled shared layout ad placement support across the Xernerx Blog newsroom shell.

    ### Changed
    - **Root Layout Shell**: Enabled `enableAds` on the shared `AppLayout` wrapper for consistent suite-wide newsroom banner rendering.

- Updated dependencies
    - @xernerx/components@0.15.3
    - @xernerx/lib@1.22.0
    - @xernerx/providers@0.22.2
    - @xernerx/ui@0.8.3
    - @xernerx/feedback@0.5.4

## 1.1.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.2
    - @xernerx/lib@1.21.1
    - @xernerx/providers@0.22.1
    - @xernerx/feedback@0.5.3
    - @xernerx/ui@0.8.2

## 1.1.1

### Patch Changes

- ## Article Reader Navigation & OpenGraph Enhancements

    Refined the article reader layout and OpenGraph social card rendering on `blog.xernerx.com`.

    ### Added
    - **ESLint Workspace Configuration**: Added a dedicated `eslint.config.mjs` configuration for the `blog` workspace.

    ### Changed
    - **Article Page & OpenGraph Rendering**: Updated article reader layout spacing, table-of-contents quick links, and dynamic OpenGraph image generation on `blog.xernerx.com/[slug]`.

- Updated dependencies
    - @xernerx/components@0.15.1
    - @xernerx/feedback@0.5.2
    - @xernerx/lib@1.21.0
    - @xernerx/providers@0.22.0
    - @xernerx/styles@0.4.1
    - @xernerx/ui@0.8.1

## 1.1.0

### Minor Changes

- ## Official Launch of the Xernerx Newsroom & Engineering Blog (`blog.xernerx.com`)

    Launched the dedicated Xernerx Newsroom & Engineering Blog featuring a streamlined editorial landing page, policy-style article reading view with sticky Table of Contents and Quick Links, interactive community reactions, and RSS 2.0 syndication.

    ### Added
    - **Editorial Newsroom Landing Page (`BlogHomeClient` & `BlogPostCard`)**: Added a streamlined landing page with a featured hero story showcase, live search (`Ctrl + K`), audience switcher (`All Readers`, `Community & Users`, `Developers & Engineers`), and category filter pills (`Announcements`, `Security & Trust`, `Product Updates`, `Developer & Engineering`, `Community`).
    - **Policy-Style Article Reader (`BlogArticleClient` & `BlogMarkdownRenderer`)**: Built the article reading page with a top scroll progress bar, centered glass header with author avatar/role personalisation and reading statistics (`readingTimeMinutes`, `views`, publication date), sticky left **On This Page** Table of Contents, contextual **Quick Links** (`Security & Trust Center`, `Release Changelog`, `RSS Feed`), and `border-l-2 border-(--accent)` section cards.
    - **Syntax-Highlighted Code, Media & Community Reactions**: Added `<CodeBlock />` syntax highlighting with 1-click copy buttons, inline image and video rendering, authenticated Discord community emoji reactions (`🔥`, `🚀`, `💜`, `🛡️`, `🎉`), 1-click URL sharing, and related article cards.
    - **RSS 2.0 Feed, Dynamic OpenGraph & Sitemap (`/rss.xml`, `opengraph-image`, `sitemap`)**: Added an RSS 2.0 feed at `/rss.xml` for newsreaders and Discord webhook subscriptions, dynamic OpenGraph social preview generation, and automatic XML sitemap indexing for public articles.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.0
    - @xernerx/lib@1.20.0
    - @xernerx/providers@0.21.0
    - @xernerx/styles@0.4.0
    - @xernerx/ui@0.8.0
    - @xernerx/feedback@0.5.1

## 1.0.0

### Major Changes

- Launched `blog.xernerx.com` with product announcements, security advisories, engineering deep-dives, interactive Table of Contents, RSS 2.0 syndication (`/rss.xml`), and community reactions.
