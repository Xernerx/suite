<!-- @format -->

# www

## 0.32.0

### Minor Changes

- ## Organization-Wide Legal Policies & License v1.2
  
  Expanded all six legal and security pages (`/terms`, `/privacy`, `/cookies`, `/security`, `/license`, `/developer-policy`) to cover the entire Xernerx Studios ecosystem, including Xernerx Pulse, all official Discord bots and services, open-source SDKs, and Wings.
  
  ### Added
  
  - Xernerx Pulse Coverage: Added dedicated legal, privacy, client storage, and security subsections covering Pulse Cloud (`pulse.xernerx.com`), Pulse Relay (`relay.pulse.xernerx.com`), Desktop, Mobile, and Headless clients.
  - Suite Bots & Developer Hygiene: Added security coverage for Xernerx Bot & Xernerx App and developer source-hygiene / error-log sanitization requirements.
  
  ### Changed
  
  - Proprietary & SaaS License v1.2: Upgraded `PLAIN_TEXT_LICENSE` to Version 1.2 (25 December 2026) covering Xernerx Suite, Xernerx Pulse, Wings, all official bots (including Zodiac Stats), docs, examples, and `.github` with the Apache-2.0 SDK carve-out.
  - Effective Dates: Updated Effective / Last Reviewed dates across all six policy pages to 25 December 2026.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.22.1
  - @xernerx/lib@1.33.0
  - @xernerx/providers@0.26.2
  - @xernerx/feedback@0.7.7
  - @xernerx/ui@0.11.2

## 0.31.0

### Minor Changes

- ## December 2026 Policy & License v1.1 Updates, Translate Discovery & Scoped Builds
  
  Updated all six legal and security policy pages for December 2026 (including Proprietary & SaaS License v1.1 and Xernerx Translate coverage), expanded search and discovery metadata, and scoped cloud deployment installs.
  
  ### Added
  
  - **Xernerx Translate & Developer Policy Coverage**: Added Terms of Service subsection `4.5` and Platform Security subsection `6.5` detailing Xernerx Translate's ephemeral translation processing, added Xernerx Translate to Quick Search (`Ctrl + K`) and LLM site indexes, and added `/developer-policy` to the sitemap.
  
  ### Changed
  
  - **Policy Effective Dates & License v1.1**: Updated all six policy pages (`/terms`, `/privacy`, `/cookies`, `/security`, `/license`, `/developer-policy`) to `15 December 2026` and refreshed the Proprietary & SaaS License to Version 1.1 covering Xernerx Translate, Xernerx Panel, Hosting Node Daemon (Wings), and the Mobile Client.
  - **Service Descriptions & Search Metadata**: Updated Metamorphosis and Compare Studio descriptions across Quick Search and site indexes to match current capabilities.
  - **Deployment Build Pipeline**: Scoped cloud deployment installs exclusively to Xernerx Web and its shared libraries, reducing build install size and speeding up release rollouts.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.22.0
  - @xernerx/lib@1.32.0
  - @xernerx/providers@0.26.1
  - @xernerx/ui@0.11.1
  - @xernerx/feedback@0.7.6

## 0.30.3

### Patch Changes

- ## Environment-Aware Session & Layout Resolution
  
  Keep navigation links and authentication state aligned with the active Canary or Production domain.
  
  ### Changed
  
  - **Host-Matched Environment Routing**: Resolve active Suite environment links directly from the incoming request hostname.
- Updated dependencies
  - @xernerx/components@0.21.0
  - @xernerx/lib@1.31.0
  - @xernerx/providers@0.26.0
  - @xernerx/ui@0.11.0
  - @xernerx/feedback@0.7.5

## 0.30.2

### Patch Changes

- ## Updated Dependencies
  
  Updated Dependencies

## 0.30.1

### Patch Changes

- ## Reliable Bot Invite Pages & 24-Hour Invite Caching
  
  Eliminated intermittent 404 errors on bot invite pages, aligned official invite links and aliases, and added 24-hour caching for faster invite loading.
  
  ### Added
  
  - **24-Hour Invite & Bot Profile Caching**: Cached verified bot invite configurations and live Discord bot profiles for 24 hours so invite pages and permission presets load rapidly without repeated cold-start lookups.
  - **Xernerx Bot Official Invite Support**: Added Xernerx Bot to the official invites catalog and fallback directory alongside full alias support for Metamorphosis and To-Do List Bot.
  
  ### Changed
  
  - **Invite Page Reliability**: Added automatic retry and fallback resolution when loading bot invite links so cold starts or brief backend hiccups never falsely display a 404 page, with case-insensitive slug matching.
  - **Invites Directory Navigation**: Aligned initial invite cards with canonical bot slugs and disabled premature prefetching on dynamic invite cards to prevent link-click race conditions.
- Updated dependencies
  - @xernerx/lib@1.30.1
  - @xernerx/components@0.20.1
  - @xernerx/providers@0.25.1
  - @xernerx/feedback@0.7.4
  - @xernerx/ui@0.10.4

## 0.30.0

### Minor Changes

- ## Developer Policy, Subsection TOC Scroll Sync & Legal Coverage Audit
  
  Introduced the official Internal Developer Policy (/developer-policy), upgraded all six legal and security policy pages with expandable subsection navigation, and refreshed interactive desktop preview and branding assets.
  
  ### Added
  
  - **Internal Developer Policy (`/developer-policy`)**: Added a 10-section policy page covering internal contributor scope, confidentiality, credential security, production data ethics, development-to-production bot standards (including the mandatory `/info` command), and open-source SDK stewardship.
  - **Interactive Policy Subsection TOC**: Added typographic `X.Y` policy subsections and a scroll-synced sticky Table of Contents that automatically expands active subsections while reading or clicking.
  - **Interactive Desktop Preview & Trust Surfaces**: Added modular interactive preview stages, comparison tables, and studio trust proof strips across the landing and download experiences.
  
  ### Changed
  
  - **Comprehensive 6-Policy Audit**: Expanded Terms of Service, Privacy Policy, Cookie Policy, Platform & Bot Security, and License pages to cover the Xernerx Mobile App (biometric hardware keystores & number-matching login approvals), Desktop Privacy Shield & 60-second clipboard guard, Quick Capture & bug report uploads, giveaways, chargeback protection, force majeure, DMCA/DSA safe harbor, and aggregate liability caps.
  - **26-Accent Brand Kit Assets**: Synchronized the full 26-color SVG and PNG banner, icon, and logo suite across `xernerx.com`.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.20.0
  - @xernerx/feedback@0.7.3
  - @xernerx/lib@1.30.0
  - @xernerx/providers@0.25.0
  - @xernerx/styles@0.4.5
  - @xernerx/ui@0.10.3

## 0.29.1

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.29.1
  - @xernerx/components@0.19.2
  - @xernerx/providers@0.24.4
  - @xernerx/feedback@0.7.2
  - @xernerx/ui@0.10.2

## 0.29.0

### Minor Changes

- ## Scroll-Driven Showcases & YourApps Timeline Story
  
  Restored the smooth scroll-driven horizontal showcase tracks on the landing page and completed the YourApps story in the company timeline.
  
  ### Added
  
  - **YourApps Timeline Milestones**: Added the November 2023 YourApps hiatus and November 2026 Xernerx Suite relaunch milestones to the company timeline.
  
  ### Changed
  
  - **Scroll-Driven Horizontal Showcases**: Restored smooth vertical-scroll-linked horizontal sliding for Consumer Services and Developer Software with zero visible scrollbars.
  - **LLM Site Indexes**: Updated `/llms.txt` and `/llms-full.txt` to reflect the latest platform capabilities.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.19.1
  - @xernerx/lib@1.29.0
  - @xernerx/providers@0.24.3
  - @xernerx/styles@0.4.4
  - @xernerx/ui@0.10.1
  - @xernerx/feedback@0.7.1

## 0.28.0

### Minor Changes

- ## Landing Carousels, Desktop Preview Sync & Self-Service Security Controls
  
  Refined the landing page experience, interactive desktop preview, official invites, and security documentation.
  
  ### Added
  
  - **YourApps Ecosystem Coverage**: Added YourApps across studio overview blurbs, service cards, and security documentation.
  - **Self-Service YourApps & Server Setup Controls**: Documented self-service YourApps data deletion and per-server bot setup deletion on the Security, Privacy, and Terms pages.
  
  ### Changed
  
  - **Consumer & Developer Carousels**: Updated horizontal service and software carousels with Previous/Next controls while allowing vertical mouse-wheel scrolling to pass through naturally.
  - **Interactive Desktop Preview**: Updated the simulated titlebar Dashboard shortcut icon and inline URL Omnibar preview on the Download page.
  - **Official Invites & License Reliability**: Hardened `/invites` and `/license` loading and avatar fallbacks for instant availability.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.19.0
  - @xernerx/feedback@0.7.0
  - @xernerx/lib@1.28.0
  - @xernerx/providers@0.24.2
  - @xernerx/styles@0.4.3
  - @xernerx/ui@0.10.0

## 0.27.1

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.27.1
  - @xernerx/components@0.18.1
  - @xernerx/providers@0.24.1
  - @xernerx/feedback@0.6.3
  - @xernerx/ui@0.9.2

## 0.27.0

### Minor Changes

- ## YourApps Showcase, Invite Presets, Policy Updates & Desktop Preview Sync
  
  Added YourApps across official bot invites, deep search, security architecture, licensing, and the interactive Desktop App preview.
  
  ### Added
  
  - **YourApps Directory & Invite Presets**: Added YourApps to official bot invite presets, deep search results, and machine-readable site indexes.
  - **Security & Licensing Coverage**: Added a dedicated YourApps security card on /security and updated /terms, /privacy, /cookies, and /license to cover server application forms and data handling.
  
  ### Changed
  
  - **Interactive Desktop Preview**: Updated the /download live overlay ticker to include YourApps alongside Virtue and Xernerx.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.18.0
  - @xernerx/feedback@0.6.2
  - @xernerx/lib@1.27.0
  - @xernerx/providers@0.24.0
  - @xernerx/ui@0.9.1

## 0.26.1

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.26.0
  - @xernerx/ui@0.9.0
  - @xernerx/components@0.17.1
  - @xernerx/providers@0.23.1
  - @xernerx/feedback@0.6.1

## 0.26.0

### Minor Changes

- ## Multi-Option Invite Chooser & Synchronized Desktop Interactive Preview
  
  Added a destination chooser for multi-bot invite links and updated the Desktop App interactive preview to match the latest application shell.
  
  ### Added
  
  - **Multi-Option Invite Chooser**: Added an interactive destination selector on `/invites/[id]` when an invite link offers multiple bot or server invite options.
  
  ### Changed
  
  - **Desktop Interactive Preview**: Synchronized the `/download` interactive desktop preview with the latest application shell header, sidebar, and onboarding tour indicators.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.17.0
  - @xernerx/feedback@0.6.0
  - @xernerx/lib@1.25.0
  - @xernerx/providers@0.23.0
  - @xernerx/ui@0.8.9

## 0.25.0

### Minor Changes

- ## Multi-Option Discord Bot Invites & Expanded Deep Search
  
  Added Essential, Optional, and Advanced (`0`-Permission) invite presets on `/invites` with automatic single-link redirection or an aligned preset chooser when multiple options are available.
  
  ### Added
  
  - **Multi-Option Bot Invite Chooser**: Added **Essential**, **Optional (All + Additional)**, and **Advanced (0 Permissions)** invite presets on `/invites/[slug]` and `/invites/[slug]/[option]`, automatically redirecting immediately when 1 option is active or displaying the aligned preset selector when 2–3 options are configured.
  - **Social Channels & Deep Search**: Added official X, Bluesky, and Instagram discovery links across site metadata, `llms.txt`, and `Ctrl + K` search.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.16.2
  - @xernerx/lib@1.24.0
  - @xernerx/ui@0.8.8
  - @xernerx/providers@0.22.7
  - @xernerx/feedback@0.5.9

## 0.24.3

### Patch Changes

- ## OAuth2 Post-Authorization Bot Page Redirect on `/invites/[id]`
  
  Appended Discord OAuth2 callback parameters when `redirect` is enabled on an `AppInvite`.
  
  ### Changed
  
  - **Conditional OAuth2 Redirect Parameters**: Updated `/invites/[id]` to append `&response_type=code&redirect_uri=https%3A%2F%2Fapp.xernerx.com%2Fbots%2F<slug>` when `invite.redirect` is enabled.
- Updated dependencies
  - @xernerx/lib@1.23.1
  - @xernerx/providers@0.22.6
  - @xernerx/ui@0.8.7
  - @xernerx/components@0.16.1
  - @xernerx/feedback@0.5.8

## 0.24.2

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.16.0
  - @xernerx/lib@1.23.0
  - @xernerx/providers@0.22.5
  - @xernerx/feedback@0.5.7
  - @xernerx/ui@0.8.6

## 0.24.1

### Patch Changes

- ## Developer Software Carousel & Package Card Refinements
  
  Fixed card clipping, horizontal scroll range calculation, and Markdown link formatting in the Developer Software showcase on the landing page.
  
  ### Changed
  
  - **Developer Software Horizontal Scroll**: Calculated exact horizontal scroll travel from container widths and prevented vertical card clipping across the Developer Software section.
  - **Package Description Formatting**: Cleaned raw Markdown links from live npm README excerpts on landing page package cards.
- Updated dependencies
  - @xernerx/components@0.15.5
  - @xernerx/lib@1.22.2
  - @xernerx/providers@0.22.4
  - @xernerx/styles@0.4.2
  - @xernerx/ui@0.8.5
  - @xernerx/feedback@0.5.6

## 0.24.0

### Minor Changes

- ## Ecosystem Licensing Page & Full Organization Policy Coverage
  
  Added the dedicated `/license` page and expanded `/terms`, `/privacy`, `/cookies`, and `/security` to cover the entire Xernerx Studios ecosystem.
  
  ### Added
  
  - **Software & Ecosystem Licensing Page (`/license`)**: Added an interactive licensing overview with 1-click plain-text `LICENSE` copy/download and two-tier coverage for the Xernerx Proprietary & SaaS License v1.0 and Apache-2.0 open-source SDKs.
  
  ### Changed
  
  - **Full Organization Policy Coverage (`/terms`, `/privacy`, `/cookies`, `/security`)**: Updated all legal and security pages to cover all 13 `*.xernerx.com` web applications, standalone and suite Discord bots (`Virtue`, `To-Do List Bot`, `Metamorphosis`, `Zodiac`, `Xernerx App`, `Xernerx Bot`), all 8 `@xernerx/*` & `xernerx` npm SDKs, `Xernerx/examples`, `Xernerx/docs`, and native Desktop/Mobile clients.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.15.4
  - @xernerx/lib@1.22.1
  - @xernerx/providers@0.22.3
  - @xernerx/feedback@0.5.5
  - @xernerx/ui@0.8.4

## 0.23.2

### Patch Changes

- ## Marketing Showcase, Security & Sitemap Refinements

    Refined homepage scroll animations, updated the `/security` billing disclosure, and refreshed the public sitemap.

    ### Changed
    - **Homepage & Showcase Transitions**: Streamlined entrance transitions across the homepage hero, platform highlights, and company timeline for instant first-paint responsiveness.
    - **Security Architecture Review**: Updated `/security` infrastructure disclosures to document Discord Application Storefront SKU entitlement verification alongside Stripe billing.
    - **Public Sitemap**: Added `/cookies` to `sitemap.xml` and removed retired static routes.

- Updated dependencies
    - @xernerx/components@0.15.3
    - @xernerx/lib@1.22.0
    - @xernerx/providers@0.22.2
    - @xernerx/ui@0.8.3
    - @xernerx/feedback@0.5.4

## 0.23.1

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.2
    - @xernerx/lib@1.21.1
    - @xernerx/providers@0.22.1
    - @xernerx/feedback@0.5.3
    - @xernerx/ui@0.8.2

## 0.23.0

### Minor Changes

- ## Deep Search Compare Studio Indexing & AI Discovery Manifests

    Added `/llms.txt` and `/llms-full.txt` discovery manifests and indexed the new Compare Bots & Servers Studio in Deep Search on `xernerx.com`.

    ### Added
    - **Compare Studio Deep Search Indexing**: Registered the `app.xernerx.com/compare` studio inside the `xernerx.com` hero Deep Search bar for instant keyboard and keyword discovery.
    - **LLM Discovery Routes (`/llms.txt` & `/llms-full.txt`)**: Added structured platform overview manifests and updated `robots.ts` for AI and search engine indexing.

    ### Changed
    - **Invites, Legal Pages & Service Showcase Cards**: Refined official bot invite cards, Terms & Privacy policy references, and landing service showcase cards.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.1
    - @xernerx/feedback@0.5.2
    - @xernerx/lib@1.21.0
    - @xernerx/providers@0.22.0
    - @xernerx/styles@0.4.1
    - @xernerx/ui@0.8.1

## 0.22.0

### Minor Changes

- ## Platform & Bot Security Architecture (`/security`) & Legal Policy Synchronization

    Launched the dedicated Platform & Bot Security Architecture center at `/security`, synchronized all legal policies (`/terms`, `/privacy`, `/cookies`) with current suite storage and features, and added `blog.xernerx.com` to Deep Search and showcase cards.

    ### Added
    - **Platform & Bot Security Architecture (`/security`)**: Added a comprehensive Security & Trust Center page featuring a sticky Table of Contents, top reading progress bar, quick links, and 9 architectural sections detailing OAuth2/NextAuth session isolation, RBAC & 2FA, Bearer token SHA-256 hashing & IP allowlists, Discord bot permission boundaries (`Virtue`, `To-Do List Bot`, `Metamorphosis`, `Zodiac`), WebSocket gateway security, CDN & Haste 3-tier privacy, Stripe PCI-DSS billing isolation, and vulnerability disclosure.

    ### Changed
    - **Legal & Privacy Policy Synchronization (`/terms`, `/privacy`, `/cookies`)**: Updated Terms of Service, Privacy Policy, and Cookie Policy to document all active session cookies, `localStorage` preference keys, Credit Store cosmetic unlocks, and self-service Virtue data deletion, and aligned their top reading progress bars directly below the suite header.
    - **Landing Showcase, Timeline, Deep Search & `To-Do List Bot` Standardization (`LandingServiceCards`, `Timeline`, `WwwDeepSearch`, `layout.tsx`, `sitemap`)**: Added the Xernerx Newsroom & Blog (`blog.xernerx.com`), Security Center (`/security`), and Cookie Policy (`/cookies`) across landing service cards, company milestones, `Ctrl + K` Deep Search, and XML sitemap generation, and standardized all public SEO metadata, OpenGraph images, and Schema.org structured data to **`To-Do List Bot`**.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.0
    - @xernerx/lib@1.20.0
    - @xernerx/providers@0.21.0
    - @xernerx/styles@0.4.0
    - @xernerx/ui@0.8.0
    - @xernerx/feedback@0.5.1

## 0.21.0

### Minor Changes

- Fixed the Desktop App download metadata pill fallbacks on the Download page, updated the interactive Desktop App preview with clickable 10-color app icon crests and adaptive Light/Dark contrast, refreshed the Terms of Service, Privacy Policy, and Cookie Policy, and updated sitemaps and vanity redirects.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.14.0
    - @xernerx/feedback@0.5.0
    - @xernerx/lib@1.19.0
    - @xernerx/providers@0.20.0
    - @xernerx/styles@0.3.0
    - @xernerx/ui@0.7.17

## 0.20.0

### Minor Changes

-   - **Applications Portal Search & Status Tracking**: Added a live search bar, question-count badges on open role cards, and a `Track Your Submitted Applications` banner linking to the Account Activity Hub.
    - **Interactive Desktop Preview Sync**: Updated the `/download` interactive desktop preview omnibar (`Ctrl + .`) to showcase live entity search and quick action commands.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.13.0
    - @xernerx/lib@1.18.0
    - @xernerx/providers@0.19.0
    - @xernerx/ui@0.7.16
    - @xernerx/feedback@0.4.11

## 0.19.14

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.17.0
    - @xernerx/components@0.12.7
    - @xernerx/styles@0.2.2
    - @xernerx/providers@0.18.5
    - @xernerx/feedback@0.4.10
    - @xernerx/ui@0.7.15

## 0.19.13

### Patch Changes

- seo

## 0.19.12

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.16.6
    - @xernerx/components@0.12.6
    - @xernerx/providers@0.18.4
    - @xernerx/feedback@0.4.9
    - @xernerx/ui@0.7.14

## 0.19.11

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.16.5
    - @xernerx/components@0.12.5
    - @xernerx/providers@0.18.3
    - @xernerx/feedback@0.4.8
    - @xernerx/ui@0.7.13

## 0.19.10

### Patch Changes

- ### Mobile `100dvh` Viewport Lock, CSS `env(safe-area-inset-*)` Support (SO to `@zanderp25`) & `www` SEO / `--page-width` Overhaul

    Huge shoutout (`SO`) to **@zanderp25** for discovering and reproducing the mobile iOS Safari viewport/header scroll overlap issue and providing the `vh` → `dvh` and `env(safe-area-inset-*)` solution!

    - **Dynamic Viewport Height (`vh` → `dvh`) & Document Scroll Lock (`@xernerx/styles`, `@xernerx/components`, `apps/*`):**
    - Locked `html, body` to `height: 100dvh; overflow: hidden; overscroll-behavior: none;` in `packages/styles/globals.css` and mapped `h-screen`, `min-h-screen`, and `max-h-screen` utilities to `100dvh` so mobile address bars never cause the outer document viewport to scroll `<Header />` into the status bar or Dynamic Island.
    - Updated `Page.tsx` to use a `fixed inset-0 flex h-dvh` shell (`height: calc(100dvh / var(--ui-zoom, 1))`) with `min-h-0 overscroll-y-contain` on `#main-scroll-container` so touch scrolling stays strictly inside `<main>`.
    - Converted viewport-relative heights (`[...vh]`) across packages and apps to `dvh` and bound page scroll listeners directly to `#main-scroll-container`.
    - **Safe-Area Insets (`env(safe-area-inset-*)`) & `viewportFit: 'cover'`:**
    - Exported `viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }` across all 12 Next.js application root layouts.
    - Added `--safe-top`, `--safe-right`, `--safe-bottom`, and `--safe-left` tokens and applied `env(safe-area-inset-*, 0px)` offsets across `Header`, `HeaderOmnibar`, `Sidebar`, `Page`, `Footer`, `CookiePrompt`, `Modal`, `ToastProvider`, `SupportProvider`, and `CommandPaletteModal`.
    - **`www.xernerx.com` Seobility SEO & AdSense Crawler Visibility Overhaul (`www`, `@xernerx/lib`, `@xernerx/providers`):**
    - Optimized root and route metadata titles (`<580px`), meta descriptions (`<1000px`), H1 keyword parity, external link counts, and server-rendered semantic HTML fallbacks.
    - Bypassed client-side loading gates (`opacity-0`) for search engine and AdSense crawlers in `LoadingProvider.tsx` and `Page.tsx`.
    - Replaced remaining hardcoded `max-w-*` widths with `max-w-(--page-width)`.

- Updated dependencies
    - @xernerx/styles@0.2.1
    - @xernerx/components@0.12.4
    - @xernerx/providers@0.18.2
    - @xernerx/ui@0.7.12
    - @xernerx/feedback@0.4.7
    - @xernerx/lib@1.16.4

## 0.19.9

### Patch Changes

- Enforce `--page-width` across all remaining application layouts, optimize SSR HTML payload size by deduplicating the fallback dictionary, and resolve all Seobility SEO and Google AdSense crawler visibility issues on `www.xernerx.com`.
- Updated dependencies
    - @xernerx/components@0.12.3
    - @xernerx/lib@1.16.3
    - @xernerx/providers@0.18.1
    - @xernerx/feedback@0.4.6
    - @xernerx/ui@0.7.11

## 0.19.8

### Patch Changes

- ### Core Desktop Download Route & GitHub Release Asset Deduplication (`api`, `@xernerx/components`, `desktop`, `docs`, `www`)
    - **Core Desktop Download Endpoint (`apps/api/src/app/core/downloads/app/route.ts`, `apps/api/AGENTS.md`)**:
        - Moved `GET /secure/downloads/app` to `GET /core/downloads/app` so public desktop release metadata and installer asset lookups reside under `/core` while keeping `/secure/*` strictly locked down.
    - **Desktop Auto-Updater & Consumer Updates (`clients/desktop/src/updater.ts`, `clients/desktop/src/main.ts`, `clients/desktop/src/preload.cts`, `packages/components/src/VersionTracker.tsx`, `apps/www/src/app/download/page.tsx`)**:
        - Updated all desktop release metadata consumers (`updater.ts`, `VersionTracker.tsx`, `www/download`) to query `/core/downloads/app?channel=...` and forward resolved `targetInfo` through `installUpdate` IPC.
    - **API Documentation Sync (`apps/docs/src/components/api/CoreEndpoints.tsx`, `apps/docs/src/components/api/SecureEndpoints.tsx`)**:
        - Documented `GET /core/downloads/app?channel=stable|canary` under `CoreEndpoints` and removed the legacy `/secure/downloads/app` entry from `SecureEndpoints`.
    - **GitHub Release Workflow Asset Deduplication (`.github/workflows/release.yml`, `.github/workflows/canary.yml`)**:
        - Scoped `.yml` artifact glob patterns to `latest*.yml` (`latest.yml`, `latest-mac.yml`, `latest-linux.yml`) to exclude duplicate `builder-debug.yml` files across the 3 OS matrix runners that caused `softprops/action-gh-release@v2` concurrent upload `404 Not Found` collisions.

- Updated dependencies
    - @xernerx/components@0.12.2

## 0.19.7

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.12.1

## 0.19.6

### Patch Changes

- ### Landing Page (`www`), Documentation (`docs`) & Discord Bot Catalogs (`@xernerx/app`, `bot`)
    - **Showcase Package Discovery & Fallback Seeding (`apps/www/src/app/page.tsx`)**:
        - Added `@xernerx/hooks` and `@xernerx/extension-builder` to `FALLBACK_SHOWCASE_PACKAGES` and updated the `xernerx` all-in-one SDK description.
        - Seeded `packagesMap` inside `fetchShowcasePackagesFromRemote()` with all `FALLBACK_SHOWCASE_PACKAGES` names and mapped fallback descriptions (`FALLBACK_PACKAGE_DESC_MAP`) so first-party packages always render both during the initial 150ms SSR race and after remote GitHub/NPM refreshes.
    - **Docs Package Catalog Seeding (`apps/docs/src/app/packages/page.tsx`)**:
        - Seeded `packagesMap` with all keys from `FALLBACK_PACKAGE_DESCRIPTIONS` so `@xernerx/hooks` and `@xernerx/extension-builder` always appear in the package explorer even before a remote `docs.json` tree entry is fetched.
    - **Discord Bot Docs Catalog Fallbacks (`services/app/src/lib/catalogFallbacks.ts`, `services/bot/src/lib/catalogFallbacks.ts`)**:
        - Added `@xernerx/hooks` and `@xernerx/extension-builder` fallback entries and updated the `xernerx` SDK bundle description.

## 0.19.5

### Patch Changes

- ### Haste Studio Overhaul, Viewport-Relative `--page-width` Slider & Suite Documentation Alignment

    #### 1. `haste` (`haste.xernerx.com`, `:4011`) — `minor`
    - **Cohesive Single-Card Studio (`HasteStudioClient.tsx`):** Consolidated the studio header, metadata controls (`Title`, `Language`, `Privacy`, `Expiration`), and monospace code editor into a single clean glassmorphic card (`max-w-(--page-width) mx-auto w-full`). Removed the duplicate in-page mode switcher pills and the drop-in CLI/Bot code integration card.
    - **Sidebar-Only Navigation & Personal Explorer (`HasteExplorerList.tsx`):** Navigation between **New Paste** (`editor`) and **My Hastes** (`mine`) now lives strictly in the global Sidebar (`useSidebar()`). Removed the public paste list mode.
    - **Authentication Redirect vs. Direct Code Viewing & 404 (`HasteStudioClient.tsx` & `HasteDocumentViewer.tsx`):**
        - Visiting `/` while unauthenticated immediately redirects to `account.xernerx.com/login?redirect=...`.
        - Visiting `/[id]` with a valid `public` or `limited` code displays the document directly (hiding the sidebar for unauthenticated viewers and showing `New Paste` / `My Hastes` for authenticated users).
        - Visiting `/[id]` with an invalid, deleted, or expired code renders `<NotFound />` (`404`) directly on `/[id]` without redirecting.
    - **API Payload & Author Parsing Fixes (`HasteDocumentViewer.tsx`, `HasteStudioClient.tsx`, `HasteExplorerList.tsx`, `hasteConstants.ts`):** Fixed unwrapping of top-level `GET /v1/haste/[id]` and `PATCH /v1/haste/[id]` JSON payloads as well as `GET /v1/haste` array payloads and author display names (`globalName` / `username` / `name`).
    - **Documentation & Types (`README.md`, `AGENTS.md`, `next-env.d.ts`):** Rewrote `apps/haste/README.md` and `apps/haste/AGENTS.md` to match the canonical Xernerx Suite documentation template and added `next-env.d.ts`.

    #### 2. Viewport-Relative `--page-width` Slider (`60%–100%`, Default `90%`)
    - **`@xernerx/styles` (`minor`):** Changed default `--page-width` token in `packages/styles/globals.css` from fixed `96rem` (`1536px`) to viewport-relative `90%` so layouts scale naturally on 21:9 / 32:9 ultra-wide and 4K monitors. Documented `--page-width` in `packages/styles/AGENTS.md` and root `AGENTS.md`.
    - **`account` (`minor`):** Replaced the fixed-rem Page Content Width preset dropdown in `Appearance.tsx` and `AppearanceScalingCards.tsx` with a continuous `60%–100%` `<Slider />` (step `5%`, default `90%`), matching the UI Zoom Level slider.
    - **`@xernerx/providers` (`minor`) & `@xernerx/components` (`minor`):** Added `parsePageWidthPercent` in `ThemeProvider.tsx` and `ThemeScript.tsx` to apply `--page-width` as `${pct}%` (`60%–100%`, default `90%`) while automatically migrating any legacy stored preset values (`compact` -> `75%`, `default` -> `90%`, `wide` -> `95%`, `full` -> `100%`). Added `max-w-(--page-width) mx-auto` to `MediaManager.tsx`.
    - **`@xernerx/lib` (`patch`):** Updated `packages/lib/src/models/xernerx/users/Appearance.ts` so `pageWidth` defaults to `'90'` without a restrictive enum, added `'haste'` to `uiPreferences.headerSubdomains`, and bumped the Mongoose model cache key (`__models_v26`) in `database.ts`.
    - **`www`, `app`, `info` (`patch`):** Replaced hardcoded `max-w-7xl` / `max-w-6xl` / `max-w-[1400px]` widths and unconstrained containers with `max-w-(--page-width) mx-auto` across `apps/www` (`/`, `/download`, `/applications`, `/contact`, `/invites`, `/terms`, `/privacy`, `/cookies`), `apps/app` (`/bots`, `/bots/[id]`, `/servers`, `/servers/[id]`, `/users/[id]`, `/organization/[id]`), and `apps/info` (`/roadmap`).

    #### 3. API, Docs & README Alignment (`api`, `docs`, `portal`, `hosting` — `patch`)
    - **`api` (`patch`):** Updated `GET /v1/haste` (`apps/api/src/app/v1/haste/route.ts`) to require `viewerUserId` and strictly return the requesting user's own pastes.
    - **`docs` (`patch`):** Standardized `/v1/haste/[id]`, `/v1/haste/[id]/raw`, and `https://haste.xernerx.com/documents/[userId]` route path notation in `apps/docs/src/components/api/V1PlatformEndpoints.tsx`.
    - **`portal` & `hosting` (`patch`):** Standardized `apps/portal/README.md` and `apps/hosting/README.md` to match the suite README format.

- Updated dependencies
    - @xernerx/components@0.12.0
    - @xernerx/providers@0.18.0
    - @xernerx/styles@0.2.0
    - @xernerx/lib@1.16.2
    - @xernerx/feedback@0.4.5
    - @xernerx/ui@0.7.10

## 0.19.4

### Patch Changes

- Fixed a push error
- Updated dependencies
    - @xernerx/components@0.11.1
    - @xernerx/feedback@0.4.4
    - @xernerx/lib@1.16.1
    - @xernerx/providers@0.17.1
    - @xernerx/styles@0.1.17
    - @xernerx/ui@0.7.9

## 0.19.3

### Patch Changes

- ### 🚀 Xernerx Haste (`apps/haste` — `haste.xernerx.com`, Port `4011`)
    - **First-Party Code Pastebin & Studio (`apps/haste`)**: Added the `apps/haste` workspace on dev port `4011` (`haste.xernerx.com`) with `HasteStudioClient`, `HasteExplorerList`, and `HasteDocumentViewer` featuring syntax language selection, TTL expirations (`1h`, `24h`, `7d`, `30d`, `never`), Universal 3-Tier Privacy (`public`, `limited`, `private`), `?fork=[id]` preloading, `Ctrl + S` shortcut publishing, raw streaming (`/raw/[id]`), and owner management controls.
    - **Hastebin Protocol & REST v1 Endpoints (`apps/haste`, `apps/api`)**: Added `POST /documents/[userId]`, `POST /documents`, `GET /raw/[id]`, `GET & POST /v1/haste`, `GET, PATCH & DELETE /v1/haste/[id]`, and `GET /v1/haste/[id]/raw` with lightweight Xernerx `userId` verification against `models.users.User` and automatic outer Discord triple-backtick code-fence unwrapping.
    - **Dedicated `MONGO_HASTE` Cluster & TTL Model (`@xernerx/lib/server`)**: Added `packages/lib/src/models/haste/documents/Document.ts` with a MongoDB TTL index (`{ expiresAt: 1 }, { expireAfterSeconds: 0 }`) and bound `database('haste')` strictly to `process.env.MONGO_HASTE` with no fallback.

    ### 📦 `@xernerx/*` Ecosystem & Engagement Updates
    - **Bot User Engagement Endpoint & Signed Webhooks (`apps/api`, `apps/portal`, `apps/docs`)**: Added `GET /v1/bots/[id]/users/[userId]` returning `voted`, `lastVotedAt`, `nextVoteAt`, `reviewed`, `rating`, and `tipped` status, HMAC-SHA256 webhook signature headers (`x-xernerx-signature`), and real-time webhook triggers for votes, reviews, and credit tips.
    - **Updated `@xernerx/*` Package Dependencies (`services/*`, `apps/*`, `packages/*`, `.xernerx/cli`, `clients/desktop`)**: Bumped `@xernerx/terminal` to `^1.1.15` workspace-wide, updated `services/app` and `services/bot` to `@xernerx/commands@^0.2.6`, `@xernerx/framework@^1.1.1`, and `@xernerx/stats@^1.0.14`, and registered `XernerxStats` via `extensionHandler.loadExtensions`.
    - **Developer Documentation & Catalog Sync (`apps/docs`, `apps/info`, `apps/api`)**: Documented `/v1/haste`, `/v1/bots/[id]/users/[userId]`, `@xernerx/hooks`, and `@xernerx/extension-builder`, updated `@xernerx/stats` (`get`, `post`, `update`, `delete`) and `@xernerx/commands` (`get`, `post`, `delete`, `clear`) SDK examples, and added the Xernerx Haste FAQ entry.
    - **Suite CLI, Desktop & Branding Polish (`.xernerx/cli`, `clients/desktop`, `packages/public`)**: Added lazy port proxy (`lazyProxy.ts`), `@xernerx/terminal` logging integration (`terminal.ts`), draggable desktop loader bar (`loading.html`), and environment-specific Canary/Dev branding assets across all 13 applications.

- Updated dependencies
    - @xernerx/lib@1.16.0
    - @xernerx/providers@0.17.0
    - @xernerx/components@0.11.0
    - @xernerx/feedback@0.4.3
    - @xernerx/ui@0.7.8

## 0.19.2

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.15.0
    - @xernerx/components@0.10.1
    - @xernerx/providers@0.16.1
    - @xernerx/feedback@0.4.2
    - @xernerx/ui@0.7.7

## 0.19.1

### Patch Changes

- ### Summary of Changes
    - **Standalone Developer Portal (`apps/portal` — `portal.xernerx.com`, Port `4009`)**:
        - Extracted the Developer Portal from `apps/app/src/app/portal` into its own dedicated Next.js application (`apps/portal`) with personal and organization workspaces, bot publishing, vanity slug configuration, release publishing, slash & context command editor (`BotReleasesAndCommandsManager`), token management, and webhook testing.
        - Added automatic redirects on `apps/app/src/app/portal/**` to seamlessly forward legacy URLs to `portal.xernerx.com`.

    - **Staff Infrastructure & Multi-Node Hosting Console (`apps/hosting` — `hosting.xernerx.com`, Port `4010`)**:
        - Created the staff-only `hosting` console (`apps/hosting`) and `POST /secure/hosting/ssh` API route for managing multi-node server infrastructure (`one-dummi`, `two-dummi`), Easypanel projects/services, container telemetry, and WebSSH command execution.
        - Added the `hosting` RBAC permission in `@xernerx/lib` (`permissions.ts`), `apps/admin` (`Roles.tsx`, `page.tsx`), and `EasypanelConnectionCard` in `apps/account` (`Connections.tsx`).

    - **Virtue Level Roles, Live Discord Channel/Role Sync & Infinite Fetch Loop Fix (`apps/app`, `apps/api`, `@xernerx/lib`, `services/websocket`)**:
        - Added `LevelRolesSection` (`apps/app/src/components/dashboard/virtue/LevelRolesSection.tsx`) and `GET /core/guilds/[id]/discord/channels` to link Discord roles to level milestones and select live server channels/roles with automatic Virtue database fallback.
        - Added the `virtue` `Level` Mongoose model (`packages/lib/src/models/virtue/levels/Level.ts`) and synced `services/websocket/src/app/virtue/server.ts`, `/secure/guilds/[id]/leaderboard`, and `/secure/users/[id]/virtue`.
        - Fixed an infinite `GET /core/users/[id]/discord/guilds` request loop in `ConfigPortabilityCard.tsx` caused by an inline default `managedGuilds = []` array reference in `useEffect` dependencies, forwarded pre-fetched `managedGuilds` from `DashboardPage`, and stabilized `useSession` `useEffect` dependencies across `SupportProvider.tsx`, `dashboard/page.tsx`, `servers/[id]/page.tsx`, and `portal/src/app/page.tsx`.

    - **WebSocket Pre-Auth Race Condition Fix & Docs Sync (`services/websocket`, `apps/docs`, `apps/api`)**:
        - Eliminated a pre-authentication message race condition in `services/websocket/src/main.ts` by queuing incoming WebSocket frames until `authenticateConnection` resolves.
        - Synced `apps/docs` (`WebsocketServicesSection`, `WebsocketConnectingSection`, `WebsocketPlayground`, `WebsocketClientSection`, `CoreEndpoints`, `SecureEndpoints`, `PackageInstallBar`) and `docsBlueprints*.ts` / `faqBlueprints*.ts` with all WebSocket actions, `GET /core/guilds/[id]/discord/channels`, `POST /secure/hosting/ssh`, and `portal.xernerx.com` / `hosting.xernerx.com` endpoints.

    - **Desktop Client & Shared Suite Shell (`clients/desktop`, `@xernerx/components`, `@xernerx/providers`, `services/app`, `services/bot`)**:
        - Added native local bot runner and network telemetry hooks (`botNetHook.ts`, `nativeSuite.ts`, `OverlayBotRunnerCard.tsx`) in `clients/desktop` and `@xernerx/components`.
        - Enforced canonical Xernerx dot-matrix watermarks on `www`, `api`, and `docs` in `Page.tsx` so user-configured watermarks only apply to personal dashboard/account views.
        - Updated `EnvironmentProvider`, `SidebarSuite`, `CommandPaletteModal`, `services/app`, and `services/bot` (`milestoneEmojis.ts`) across the entire suite.

- Updated dependencies
    - @xernerx/components@0.10.0
    - @xernerx/lib@1.14.0
    - @xernerx/providers@0.16.0
    - @xernerx/styles@0.1.16
    - @xernerx/feedback@0.4.1
    - @xernerx/ui@0.7.6

## 0.19.0

### Minor Changes

- ### Canonical Xernerx Watermark Enforcement & `chronos` / `vortex` Landing Stage Transitions (`@xernerx/feedback`, `@xernerx/providers`, `@xernerx/components`, `www`, `api`)
    - **Canonical Xernerx Watermark on `www`, `api` & `docs` (`packages/components/src/Page.tsx`, `packages/providers/src/LoadingProvider.tsx`, `apps/api/src/app/page.tsx`)**:
        - Added `isFixedWatermarkApp` detection in `Page.tsx` for `www` (`4000`), `api` (`4001`), and `docs` (`4005`) so user-customized `uiPreferences.dotMatrixType`, `dotMatrixStage`, and `dotMatrixAnimation` settings never override the canonical Xernerx watermark or the landing page scroll transitions.
        - Enabled `sticky-ripple` background mode for `docs` (`4005` / `docs.xernerx.com`) in `LoadingProvider.tsx` and set `setDotVariant('icon')` on `apps/api/src/app/page.tsx` so both `api` and `docs` always display the centered Xernerx `icon` dot-matrix watermark.
    - **`chronos` Temporal Astrolabe Variant & Section-Aware Landing Transitions (`packages/feedback/src/dotLogoPaths.ts`, `packages/feedback/src/XernerxDotLogo.tsx`, `apps/www/src/components/HomeClient.tsx`, `apps/www/src/components/PlatformHighlights.tsx`)**:
        - Added the procedural `chronos` dot-matrix variant in `dotLogoPaths.ts` featuring a pulsing temporal core, outer dial ring with 12 milestone ticks, counter-rotating inner astrolabe gear ring, sweeping minute/hour clockwork hands, and an orbiting milestone node.
        - Created `dotLogoMorph.ts` (`createDotMorphBuffer` & `beginDotRearrangeMorph`) and wired it into `XernerxDotLogo.tsx` so switching between any two dot-matrix variants (both from the global loading state to the user's selected shape and across landing page scroll sections) physically rearranges the lit dots along 1.95-second cubic ease-in-out curved flight paths while keeping stationary ambient grid dots rendered at every matrix cell so the background lattice never develops holes.
        - Updated `HomeClient.tsx` to transition the background dot-matrix stage using live DOM section scroll positions across all 8 landing page stages:
            - **Hero**: `full` (Upper-stage `XERNERX` wordmark + crest)
            - **Selling Points & Consumer Services (`#services`)**: `icon` (Xernerx crest logo)
            - **Developer Software (`#software`)**: `prism` (Hexagonal rotating prism)
            - **About Us (`#about`)**: `infinity` (Twin-core Lemniscate of Bernoulli ribbon)
            - **Ecosystem Pillars (`#about` lower)**: `helix` (3D spinning DNA double-helix)
            - **Platform Highlights (`#highlights`)**: `orbit` (Multi-axis 3D orbital rings with revolving satellites)
            - **The Journey So Far (`#timeline`)**: `chronos` (Animated Chrono-Astrolabe clockwork dial)
            - **Closing Call to Action (`#cta`)**: `vortex` (Spiraling 3-arm galaxy portal with counter-rotating star halo)

### Patch Changes

- Updated dependencies
    - @xernerx/feedback@0.4.0
    - @xernerx/providers@0.15.0
    - @xernerx/components@0.9.5
    - @xernerx/ui@0.7.5

## 0.18.0

### Minor Changes

- ### Canonical Xernerx Watermark Enforcement & `chronos` / `vortex` Landing Stage Transitions (`@xernerx/feedback`, `@xernerx/providers`, `@xernerx/components`, `www`, `api`)
    - **Canonical Xernerx Watermark on `www`, `api` & `docs` (`packages/components/src/Page.tsx`, `packages/providers/src/LoadingProvider.tsx`, `apps/api/src/app/page.tsx`)**:
        - Added `isFixedWatermarkApp` detection in `Page.tsx` for `www` (`4000`), `api` (`4001`), and `docs` (`4005`) so user-customized `uiPreferences.dotMatrixType`, `dotMatrixStage`, and `dotMatrixAnimation` settings never override the canonical Xernerx watermark or the landing page scroll transitions.
        - Enabled `sticky-ripple` background mode for `docs` (`4005` / `docs.xernerx.com`) in `LoadingProvider.tsx` and set `setDotVariant('icon')` on `apps/api/src/app/page.tsx` so both `api` and `docs` always display the centered Xernerx `icon` dot-matrix watermark.
    - **`chronos` Temporal Astrolabe Variant & Section-Aware Landing Transitions (`packages/feedback/src/dotLogoPaths.ts`, `packages/feedback/src/XernerxDotLogo.tsx`, `apps/www/src/components/HomeClient.tsx`, `apps/www/src/components/PlatformHighlights.tsx`)**:
        - Added the procedural `chronos` dot-matrix variant in `dotLogoPaths.ts` featuring a pulsing temporal core, outer dial ring with 12 milestone ticks, counter-rotating inner astrolabe gear ring, sweeping minute/hour clockwork hands, and an orbiting milestone node.
        - Created `dotLogoMorph.ts` (`createDotMorphBuffer` & `beginDotRearrangeMorph`) and wired it into `XernerxDotLogo.tsx` so switching between any two dot-matrix variants (both from the global loading state to the user's selected shape and across landing page scroll sections) physically rearranges the lit dots along 1.95-second cubic ease-in-out curved flight paths while keeping stationary ambient grid dots rendered at every matrix cell so the background lattice never develops holes.
        - Updated `HomeClient.tsx` to transition the background dot-matrix stage using live DOM section scroll positions across all 8 landing page stages:
            - **Hero**: `full` (Upper-stage `XERNERX` wordmark + crest)
            - **Selling Points & Consumer Services (`#services`)**: `icon` (Xernerx crest logo)
            - **Developer Software (`#software`)**: `prism` (Hexagonal rotating prism)
            - **About Us (`#about`)**: `infinity` (Twin-core Lemniscate of Bernoulli ribbon)
            - **Ecosystem Pillars (`#about` lower)**: `helix` (3D spinning DNA double-helix)
            - **Platform Highlights (`#highlights`)**: `orbit` (Multi-axis 3D orbital rings with revolving satellites)
            - **The Journey So Far (`#timeline`)**: `chronos` (Animated Chrono-Astrolabe clockwork dial)
            - **Closing Call to Action (`#cta`)**: `vortex` (Spiraling 3-arm galaxy portal with counter-rotating star halo)

### Patch Changes

- Updated dependencies
    - @xernerx/feedback@0.3.0
    - @xernerx/providers@0.14.0
    - @xernerx/components@0.9.4
    - @xernerx/ui@0.7.4

## 0.17.0

### Minor Changes

- ### Landing Page Dot-Matrix Construction Stage, Live Bot Service Cards & 21-Milestone Studio Timeline (`www`, `@xernerx/feedback`, `@xernerx/lib`, `@xernerx/components`, `@xernerx/providers`)
    - **3-Act On-Grid Dot-Matrix Construction Engine (`packages/feedback/src/XernerxDotLogo.tsx`, `packages/feedback/src/dotLogoPaths.ts`, `packages/components/src/Page.tsx`)**:
        - Implemented a 3.4-second 3-act dot-matrix construction sequence on the landing page (`backgroundMode` + `xernerx:construct-logo`):
            - **Act 1 (`0.0s – 0.9s`, Matrix Lattice Scanwave)**: Dots materialize directly on their matrix grid cells (`homeX`, `homeY`) in a radial scanwave from the upper-center stage with a crisp `--accent` activation glint.
            - **Act 2 (`0.75s – 2.85s`, `XERNERX` Crest & Wordmark Ignition)**: Across the active matrix grid, a left-to-right `--accent` construction wavefront sweeps through the crest and letters of `XERNERX`, smoothly expanding and locking each logo dot into full coverage.
            - **Act 3 (`2.85s – 3.4s`, Completion Shockwave & Content Reveal)**: Fires a radial completion shockwave from the upper-stage logo across the ambient matrix lattice and dispatches `xernerx:construct-complete` so the landing page content glides up from the bottom of the screen to sit cleanly beneath the constructed `XERNERX` logo.
        - Positioned the `full` dot-matrix logo in the upper stage (`offY = Math.max(activeH * 0.05, (activeH - boxH) * 0.14)`) so the constructed wordmark remains permanently visible above the Hero card.
        - Prevented mid-animation canvas teardowns by storing construction state (`constructStartRef`, `constructPulseRef`) and theme synchronization (`resolvedThemeRef`, `colorSyncRef`) in component-level refs, ignoring minor scrollbar width deltas (`<= 24px`) in `ResizeObserver` commits, and locking `targetVariant` and `overflow-hidden` in `Page.tsx` while `stagePreview` is active.
    - **Restructured Glassmorphic Hero, Live Bot Profile Showcases & Bento Cards (`apps/www/src/components/HomeClient.tsx`, `apps/www/src/components/LandingServiceCards.tsx`, `apps/www/src/components/PlatformHighlights.tsx`, `apps/www/src/components/WwwDeepSearch.tsx`)**:
        - Replaced the legacy 2-column SVG hero layout with a full-width (`max-w-7xl`) centered glassmorphic Hero card (`pt-[52vh] sm:pt-[54vh]`) positioned cleanly beneath the constructed `XERNERX` dot-matrix stage, complete with a dot-matrix micro-grid backdrop, widened deep search bar (`max-w-2xl`), and quick-navigation pills.
        - Created `LandingServiceCards.tsx` (`ServiceProfileCard` & `DeveloperSoftwareCard`) to enrich Consumer Services cards (`Virtue`, `Xernerx Bot`, `Xernerx App`, `Dashboard`, `Store`, `Identity`) with live bot profile banners, avatars, real-time online status indicators, Discord activity strings, and live server/member telemetry fetched from `GET /info/status/bots`.
        - Upgraded Selling Point cards, About Us pillars, Platform Highlights, and the bottom CTA (`PlatformHighlights.tsx`) with subtle dot-matrix radial grid overlays and glassmorphic accents matching the fluid background canvas.
    - **Chronological 21-Milestone Journey Timeline & Accurate Virtue Leveling Copy (`apps/www/src/components/Timeline.tsx`, `packages/lib/src/dictionaries/en-GB.json`)**:
        - Expanded `www.timeline.events` into 21 strictly chronological milestones (`2021` – `2026`) covering the whole studio journey—from initial Discord bot experiments (`2021`) and early utility prototypes (`2022`) to the `@xernerx/framework` & stats engines (`2023`), `api.xernerx.com` & `app.xernerx.com` (`2024`), `account`/`docs`/`info`/`store` & Virtue (`2025`), and the Electron desktop companion, CDN media vault, and interactive dot-matrix identity (`2026`).
        - Updated `Timeline.tsx` with year badges, milestone step counters (`#01` – `#21`), and interactive dot-matrix card surfaces.
        - Updated Virtue descriptions across `en-GB.json` (`www.applications.virtue.desc`, `www.about.pillars.communities.description`, `www.timeline.events.18.description`) to accurately describe Virtue as a dedicated Discord leveling bot for text and voice XP progression, and pruned stale keys across non-`en-GB` locale dictionaries.
    - **Resilient `useTheme()` Fallback for Global Error Boundaries (`packages/providers/src/ThemeProvider.tsx`)**:
        - Added `FALLBACK_THEME_CONTEXT` to `useTheme()` so `<XernerxDotLogo />` inside `global-error.tsx` renders safely even when mounted outside `ThemeProvider`.

### Patch Changes

- Updated dependencies
    - @xernerx/feedback@0.2.0
    - @xernerx/lib@1.13.0
    - @xernerx/components@0.9.3
    - @xernerx/providers@0.13.1
    - @xernerx/ui@0.7.3

## 0.16.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.9.2
    - @xernerx/lib@1.12.0
    - @xernerx/providers@0.13.0
    - @xernerx/feedback@0.1.2
    - @xernerx/ui@0.7.2

## 0.16.1

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.11.1
    - @xernerx/components@0.9.1
    - @xernerx/providers@0.12.1
    - @xernerx/feedback@0.1.1
    - @xernerx/ui@0.7.1

## 0.16.0

### Minor Changes

- ### Interactive Dot-Matrix Profile Header, Badge & Customization Studio (`@xernerx/feedback`, `@xernerx/lib`, `apps/store`, `apps/account`, `apps/app`, `apps/api`, `@xernerx/components`)
    - **Full-Bleed Reactive Canvas Engine (`packages/feedback/src/XernerxDotLogo.tsx`, `packages/feedback/src/dotLogoPaths.ts`)**:
        - Built the interactive HTML5 Canvas Dot-Matrix lattice renderer supporting `logo`, `banner`, and `ambient` layouts with real-time pointer-repulsion physics, spring-back velocity damping, traveling sine waves, and 5 color variants (`classic`, `prism`, `cyber`, `aurora`, and `ember`).
        - Fixed `banner` coordinate scaling so the background lattice spans 100% of wide banner containers while centering the `XERNERX` wordmark in the upper focal band so it is never occluded by bottom-left profile avatars.
        - Added `vivid` high-contrast rendering mode (`vivid={true}`) boosting background lattice visibility, center wordmark luminance, and ambient radial glow across both Light and Dark themes.
    - **5-Theme Persistence & API Serialization (`packages/lib/src/models/xernerx/users/Credit.ts`, `apps/api/src/app/secure/users/[id]/route.ts`, `apps/api/src/app/core/users/[id]/route.ts`)**:
        - Added `dotMatrixVariant` (`'classic' | 'prism' | 'cyber' | 'aurora' | 'ember'`, default `'classic'`) to `models.users.Credit` (bumping Mongoose model cache to `__models_v19` in `packages/lib/src/database.ts`).
        - Extended `GET / PATCH /secure/users/[id]` and `GET /core/users/[id]` to validate, persist, and expose `dotMatrixVariant` alongside `unlockedBadges` and `activeBadges`.
    - **Interactive Store Preview & Account Studio (`apps/store/src/components/DotMatrixPerkPreview.tsx`, `apps/account/src/components/DotMatrixBannerStudio.tsx`)**:
        - Embedded `DotMatrixPerkPreview.tsx` directly inside the `3,500`-credit `dot_matrix_banner` card in `CreditStoreView.tsx` so shoppers can test pointer repulsion and switch between all 5 color themes before redeeming.
        - Built `DotMatrixBannerStudio.tsx` and `DotMatrixSettingsCard.tsx` in `apps/account` (`Profile.tsx` & `ProfileShowcases.tsx`), giving owners of `dot_matrix_banner` a live interactive header preview, 1-click active banner toggle, and 5-theme preset selector.
    - **Public Profile Header, Sidebar Card, Hover Popover & SVG Embed Widget (`apps/app/src/components/users/Header.tsx`, `packages/components/src/cards/SidebarUser.tsx`, `packages/components/src/cards/UserProfilePopover.tsx`, `apps/api/src/lib/widgetRenderer.ts`)**:
        - Upgraded public user profile headers (`Header.tsx`) to render the interactive `XernerxDotLogo` (`variant="banner"`, `vivid={true}`, `colorVariant={dotMatrixVariant}`) with pointer event forwarding and an animated `Dot-Matrix` HUD pill badge.
        - Upgraded `SidebarUser.tsx` and `UserProfilePopover.tsx` to render an interactive mini Dot-Matrix banner header and HUD badge when `dot_matrix_banner` is active.
        - Upgraded `widgetRenderer.ts` (`GET /core/users/[id]?widget=svg`) to render a vector SVG dot-matrix header grid and `DOT-MATRIX` pill badge using the user's selected `dotMatrixVariant` palette.

    ### Bot Milestones, Biggest Bot Profile Showcases & Official Milestone SVGs (`@xernerx/lib`, `packages/public`, `apps/app`, `apps/api`, `services/bot`)
    - **Canonical Milestone Engine (`packages/lib/src/milestones.ts`)**:
        - Created `MILESTONE_TIERS` (`10`, `25`, `50`, `100`, `250`, `500`, `1,000`, `2,500`, `5,000`, `10,000`, `25,000`, `50,000`, `100,000`), `evaluateMilestones()`, `getHighestMilestoneBadge()`, and `getMilestoneProgress()` mapped to `/servers/Servers*.svg` and `/members/Members*.svg` static assets synced across all apps via `pnpm suite initialize`.
    - **Bot Milestones View & Next-Tier Progress Queue (`apps/app/src/components/bots/Milestones.tsx`, `apps/app/src/components/bots/Profile.tsx`)**:
        - Built the dedicated **Milestones** tab and overview showcase on bot profiles displaying unlocked Server and Member milestone SVG badges, unlock timestamps, and queued progress bars toward the next milestone tier.
    - **Biggest Bot Milestones on User Profiles (`apps/app/src/components/users/BiggestBotMilestonesCard.tsx`, `apps/api/src/app/core/users/[id]/route.ts`, `apps/api/src/lib/widgetRenderer.ts`)**:
        - Automatically resolves a bot owner's largest bot in `GET /core/users/[id]`, computes its highest Server and Member milestone badges plus next-tier progress, and displays them on public user profiles (`BiggestBotMilestonesCard.tsx`) and user SVG widgets (`widgetRenderer.ts`).

    ### Universal 3-Tier Privacy Truth (`public` | `limited` | `private`) Across Web Apps, API, CDN & Bots (`AGENTS.md`, `@xernerx/lib`, `apps/api`, `apps/app`, `apps/account`, `apps/cdn`, `services/bot`)
    - **3-Tier Privacy Enforcement (`@xernerx/lib`, `apps/api`, `apps/cdn`, `services/bot`)**:
        - Standardized privacy across User Profiles, Bots, Servers/Guilds, Organizations, and CDN Media into three tiers:
            - `public`: Listed in public directories, explorers, leaderboards, and search results, and accessible by anyone.
            - `limited`: Unlisted (hidden from public directories, explorers, leaderboards, and search results) but accessible via direct link or ID.
            - `private`: Strictly owner-only (never listed and inaccessible even with a direct link or ID unless authenticated as the owner or an authorized organization/co-owner member).
        - Updated `services/bot` multi-instance daemon (`services/bot/src/instances/*`, `services/bot/src/lib/botUtils.ts`) and all `apps/api` and `apps/cdn` routes to enforce `public | limited | private` visibility boundaries.

    ### Credit Ecosystem Expansion: Tipping, Organization Treasuries, Spotlight Boosts, Daily Streak Ladder & Ledger (`apps/store`, `apps/account`, `apps/app`, `apps/admin`, `apps/api`, `@xernerx/lib`)
    - **Peer-to-Peer Credit Tipping (`apps/app/src/components/users/TipCreditsModal.tsx`, `apps/api/src/app/secure/store/credits/tip/route.ts`, `apps/api/src/app/secure/users/[id]/credits/tip/route.ts`)**:
        - Enabled users to send direct credit tips with custom notes to bot developers and community members from public user profiles, recording paired debit/credit ledger entries.
    - **Organization Credit Treasuries (`apps/app/src/components/portal/OrganizationTreasuryCard.tsx`, `apps/api/src/app/secure/organizations/[id]/treasury/route.ts`)**:
        - Added pooled organization credit treasuries allowing members to contribute credits and fund organization-owned bot/server spotlight boosts.
    - **Bot & Server Spotlight Boosts (`apps/app/src/components/SpotlightBoostModal.tsx`, `apps/api/src/app/secure/bots/[id]/boost/route.ts`, `apps/api/src/app/secure/guilds/[id]/boost/route.ts`)**:
        - Added credit-powered Spotlight Boosts to feature bots and servers in explorer spotlight carousels.
    - **Daily Streak Ladder, Transaction Ledger, Achievements & Referrals (`apps/store/src/components/DailyStreakLadder.tsx`, `apps/store/src/components/CreditLedgerCard.tsx`, `apps/account/src/components/CreditLedgerCard.tsx`, `apps/account/src/components/AchievementsReferralCard.tsx`, `apps/admin/src/components/AdminUserCreditsModal.tsx`)**:
        - Added the 7-day progressive reward streak ladder in `apps/store`, full credit transaction history ledgers in `apps/store` and `apps/account`, user achievements & referral code claiming (`/secure/users/[id]/achievements`, `/secure/users/[id]/referrals`), and an Admin User Credit & Perk Manager (`AdminUserCreditsModal.tsx`) in `apps/admin`.

    ### Developer Portal, Public API Versioning Policy (`/v1/*` → `/v2/*`), Bot Releases & Living Documentation (`apps/api`, `apps/docs`, `apps/info`, `apps/app`)
    - **Public API Versioning & Breaking-Change Policy (`AGENTS.md`, `apps/api/AGENTS.md`, `apps/docs/src/components/api/ApiOverviewAndAuth.tsx`)**:
        - Established and documented the non-breaking (`/v1/*`) vs breaking (`/v2/*` with `X-API-Version`, `Deprecation`, and `Sunset` adapter headers) public API versioning standard.
    - **Bot Releases, Webhook Delivery Replay & Growth Telemetry (`apps/api/src/app/v1/bots/[id]/releases/route.ts`, `apps/app/src/components/bots/Releases.tsx`, `apps/app/src/components/portal/BotReleasesAndCommandsManager.tsx`, `apps/app/src/components/portal/WebhookDeliveriesCard.tsx`, `apps/app/src/components/portal/bot/GrowthTelemetryTab.tsx`)**:
        - Added public (`GET / POST /v1/bots/[id]/releases`) and portal (`/secure/bots/[id]/releases`) bot release notes management, webhook delivery history inspection & 1-click payload replay (`/secure/bots/[id]/hooks/replay`), 1-click API token rolling (`/secure/tokens/[id]/roll`), and historical bot growth telemetry charts.
    - **Interactive WebSocket Playground, API Docs Sync & FAQ Expansion (`apps/docs/src/components/websocket/WebsocketPlayground.tsx`, `apps/docs/src/components/api/*.tsx`, `apps/info/src/components/faq/*.tsx`, `apps/api/src/lib/docsBlueprints*.ts`, `apps/api/src/lib/faqBlueprints*.ts`)**:
        - Added an interactive WebSocket testing playground on `docs.xernerx.com/websocket`, documented 100% of `/v1/*`, `/secure/*`, `/core/*`, and `/info/*` API routes, and expanded the `info.xernerx.com/faq` knowledgebank and public `/core/faq` & `/core/docs` blueprints.

    ### Desktop Companion v2.3, UI Primitives (`<Check />` vs `<Toggle />`) & Strict `AGENTS.md` Architecture Compliance (`clients/desktop`, `apps/www`, `@xernerx/ui`, `@xernerx/components`, `@xernerx/providers`, `@xernerx/cli`)
    - **Desktop Companion Enhancements & `/download` Parity (`clients/desktop`, `apps/www/src/components/DesktopInteractivePreview.tsx`, `apps/www/src/components/DesktopPerksBento.tsx`, `apps/www/src/components/DesktopPowerPerksRow.tsx`)**:
        - Added CDN Watch Folder auto-upload (`desktopExtras.ts`), Quick Screen Capture, Streamer Mode auto-detection, and Battery Saver power monitoring in `clients/desktop`, and synced `xernerx.com/download` interactive previews.
    - **Selection Primitive `<Check />` vs Boolean `<Toggle />` (`packages/ui/src/Check.tsx`, `packages/components/src/media/MediaGridCard.tsx`)**:
        - Introduced `<Check />` in `@xernerx/ui` strictly for item/option selection (such as multi-selecting media cards in `MediaManager.tsx`, token scopes, and role permissions) while reserving `<Toggle />` strictly for boolean On/Off state switches.
    - **Strict `AGENTS.md` Compliance & Automated Suite Linter (`.xernerx/cli/commands/lint.ts`)**:
        - Modularized all large pages and components across `apps/*` and `packages/*` so every source file strictly obeys the 500-line cap after Prettier formatting, `src/components/` placement rule, 3-route local `/api` rule, `useDictionary()` `t()` localization completeness in `en-GB.json`, and zero ESLint errors across all 19 workspace projects.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.9.0
    - @xernerx/feedback@0.1.0
    - @xernerx/lib@1.11.0
    - @xernerx/providers@0.12.0
    - @xernerx/ui@0.7.0

## 0.15.3

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.8.2
    - @xernerx/lib@1.10.0
    - @xernerx/providers@0.11.2
    - @xernerx/feedback@0.0.42
    - @xernerx/ui@0.6.2

## 0.15.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.8.1
    - @xernerx/lib@1.9.0
    - @xernerx/providers@0.11.1
    - @xernerx/feedback@0.0.41
    - @xernerx/ui@0.6.1

## 0.15.1

### Patch Changes

- Fixed windows download not being available

## 0.15.0

### Minor Changes

- ### Encrypted QR Code & 6-Character Pairing Code Cross-Device Sign-In (`apps/account`, `apps/api`, `@xernerx/lib`)
    - **Passwordless Cross-Device Authentication (`/login/qr` & `/login/approve`)**: Introduced end-to-end encrypted QR Code and 6-character manual pairing code sign-in (`QrLoginPanel.tsx`, `QrApproveView.tsx`, `DevicePairingCard.tsx`, `qrMatrix.ts`) allowing users to authenticate desktop or secondary browser sessions from an already-signed-in mobile or desktop device without re-entering credentials.
    - **AES-256-GCM Ticket Exchange (`apps/api/src/app/secure/auth/qr/route.ts`)**: Built a dedicated ticket lifecycle endpoint (`PENDING` -> `APPROVED` -> `CONSUMED`) backed by AES-256-GCM encrypted session handoff payloads, 3-minute TTL expiration, and one-time consumption guards.
    - **NextAuth `xernerx-qr` Provider (`@xernerx/lib/src/auth.ts`)**: Added a dedicated NextAuth credentials provider to verify and exchange approved QR/pairing tickets directly into authenticated suite sessions.

    ### Native Desktop Client Companion v2.2, Multi-Account Switcher & Live Overlay (`clients/desktop`, `apps/app`, `apps/www`, `@xernerx/components`)
    - **Isolated Multi-Account Chromium Partitions (`clients/desktop`)**: Added native multi-account session management (`persist:xernerx-<slot>`) in `main.ts`, `metadata.ts`, and `preload.cts`, enabling instant switching between up to 5 independent Discord accounts (`DesktopAccountSwitcher.tsx`) without signing out.
    - **Always-on-Top Live Overlay Monitor (`clients/desktop/src/overlay.ts`, `apps/app/src/app/overlay/page.tsx`)**: Added a translucent, frameless Always-on-Top companion overlay window (`OverlayMonitor.tsx`) displaying live API latency, real-time WebSocket event streams, server & bot metrics, and quick navigation triggers.
    - **Custom Window Controls & Global Summon Hotkey (`HeaderWindowControls.tsx`, `clients/desktop/src/rpc.ts`)**: Added customizable desktop titlebar controls (`System`, `Windows Classic`, `macOS Traffic Lights`, and `Xernerx Glass Pills`), global summon shortcut (`Ctrl + Shift + X`), rich Discord RPC activity presence, and an integrated runtime debug log viewer (`DesktopLogsModal.tsx`).
    - **Interactive `/download` Showcase (`apps/www/src/app/download/page.tsx`)**: Rebuilt the desktop download showcase with `DesktopInteractivePreview.tsx` and `DesktopPerksBento.tsx` featuring interactive previews of multi-account switching, Discord Rich Presence, mini-overlay telemetry, QR phone pairing, and global summon hotkeys.

    ### Comprehensive Interactive FAQ Knowledgebank & Public Bot API (`apps/info`, `apps/api`, `services/bot`)
    - **9-Category, 54-Card Interactive FAQ Hub (`apps/info/src/app/faq/page.tsx`)**: Overhauled the FAQ knowledgebank across 9 domain modules (`EcosystemAndNavigation.tsx`, `DesktopAndOverlay.tsx`, `Bots.tsx`, `ServersAndOrganizations.tsx`, `AccountAndSecurity.tsx`, `BillingAndStore.tsx`, `ApiAndDevelopers.tsx`, `Translations.tsx`, `Environments.tsx`) with deep explanations of every suite app, clickable quick links, vanity URLs, copyable route badges, and interactive UI triggers (`Command Palette`, `App Drawer`, `URL Omnibar`, `Shortcuts Modal`).
    - **Public `/core/faq/**` REST API (`apps/api/src/app/core/faq/**`)**: Exposed the entire localized FAQ catalog via `GET /core/faq`, `GET /core/faq/categories`, `GET /core/faq/search`, `GET /core/faq/[category]`, and `GET /core/faq/[category]/[id]` (`faqCatalog.ts`, `faqBlueprints.ts`, `faqBlueprintsPlatform.ts`) complete with pre-built `discordEmbed` objects, quick links, and multi-locale resolution (`?lang=`).
    - **Public `/core/docs/**` Catalog API & Discord Bot `/faq` + `/docs` Slash Commands (`apps/api/src/app/core/docs/**`, `services/bot`)**: Added `GET /core/docs` and `GET /core/docs/[id]` (`docsCatalog.ts`, `docsBlueprints.ts`, `docsBlueprintsApi.ts`) and wired interactive `/faq` and `/docs` slash commands in `services/bot` with live autocomplete, category browsing, and localized embeds.

    ### Developer Documentation Portal Overhaul & Token-Gated Access (`apps/docs`)
    - **REST API Reference Redesign (`/api/[version]`)**: Added `ApiOverviewAndAuth.tsx` (copyable Base URLs for `v1`, `core`, and `secure`, visual 3-step Token Lifecycle `Pending -> Active -> Scoped`, and clickable Namespace Switcher) and `V1PlatformEndpoints.tsx` (`/v1/leaderboard`, `/v1/changelog/rss.xml`, `/api/version`, `/api/changelog`). Reorganized the sidebar into logical domain groups with live `Ctrl + K` filtering, HTTP method filter pills, `Expand All` / `Collapse All` controls, auth scope badges, 1-click Copy Full URL buttons, and `Test` in Playground triggers.
    - **CDN, WebSocket & NPM Package Docs Upgrade (`/cdn`, `/websocket`, `/packages`)**: Unified all documentation portals with `CdnOverviewAndAuth.tsx`, `CdnEndpoints.tsx`, interactive RPC service & action filtering in `WebsocketServicesSection.tsx`, 1-click `pnpm add` copy bars, symbol kind filter tabs (`ALL`, `Classes`, `Interfaces`, `Functions`), and `Ctrl + K` search bars.
    - **Dynamic Token-Gated Access (`useDocsAccess.ts`)**: Added `useDocsAccess()` to inspect the active user's personal API tokens (`permissions.websocket`, `permissions.secure`) alongside admin roles to conditionally unlock and render the `/websocket` and `/api/secure` documentation views and homepage cards.

    ### Live Status Telemetry, Dynamic SVG Shields, Analytics Charts & Daily Credit Gifts (`apps/info`, `apps/api`, `apps/app`, `apps/account`)
    - **24-Hour Service Uptime Bars & Bot Shard Telemetry (`apps/info`, `apps/api/src/app/info/status/**`)**: Added `Status24hBar.tsx` and `StatusBotsSection.tsx` backed by `/info/status/history` and `/info/status/bots` plus live bot shard telemetry reporting (`services/bot/src/events/presenceUpdate.ts`).
    - **Dynamic SVG Shields & Embeddable Widgets (`apps/api/src/app/v1/**/badge.svg`, `WidgetSettingsCard.tsx`)**: Added dynamic SVG status/metric badges for bots, servers, organizations, and users (`badgeRenderer.ts`) and a shared `WidgetSettingsCard` component in `@xernerx/components`.
    - **Unified `MetricsChart` Time-Series Analytics (`apps/app/src/components/MetricsChart.tsx`)**: Built an interactive SVG time-series analytics chart used across Bot Stats (`bots/Stats.tsx`), Server Stats (`servers/ServerStatsView.tsx`), and Dashboard Statistics (`dashboard/Statistics.tsx`).
    - **Daily Credit Mystery Gift & 48h Streak System (`SidebarUser.tsx`, `Billing.tsx`, `apps/api/src/app/secure/users/[id]/credits/claim`)**: Added daily credit mystery gift claiming with a 24-hour cooldown and 48-hour streak retention window, surfaced in both `SidebarUser.tsx` and `apps/account` Billing.

    ### Workspace Preferences, Translation Studio & Strict `AGENTS.md` Architecture Compliance (`packages/*`, `apps/*`)
    - **Workspace & Appearance Customizer (`Preferences.tsx`, `ThemeProvider.tsx`, `@xernerx/styles`)**: Added granular workspace toggles for Header/Sidebar visibility, left/right layout alignment, reduced motion, shortcut hints, Discord avatar decorations/nameplates, and developer mode persisted via `pref_*` functional cookies and user settings.
    - **Community Translation Studio (`apps/admin/src/components/translations/*`, `apps/api/src/app/secure/dictionary/[language]`)**: Modularized the Translation Studio with community submission review workflows, auto-translate batching, and progress tracking.
    - **Shared Primitives & Media Manager (`@xernerx/ui`, `@xernerx/components`, `@xernerx/feedback`)**: Added `Badge`, `CopyButton`, and `EmptyState` to `@xernerx/ui`; extracted shared `MediaManager`, `AsyncUserMultiSelector`, and `BotProfilePreview` into `@xernerx/components`; and upgraded `@xernerx/feedback` error boundaries with collapsible stack traces and 1-click error diagnostics.
    - **Full Monorepo `AGENTS.md` Audit & Localization (`packages/lib/src/dictionaries/*`)**: Modularized all large views under the 500-line inline code cap, moved all co-located components into `src/components/`, enforced the strict 3-route local `/api` rule, added SEO metadata (`opengraph-image.tsx`, `sitemap.ts`, `robots.ts`) and vanity redirects across apps, updated Terms of Service, Privacy Policy, and Cookie Policy (`2026-10-21`), and added 1,200+ localization keys across `en-GB` and supported locales.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.8.0
    - @xernerx/feedback@0.0.40
    - @xernerx/lib@1.8.0
    - @xernerx/providers@0.11.0
    - @xernerx/ui@0.6.0

## 0.14.2

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.7.0
    - @xernerx/providers@0.10.0
    - @xernerx/components@0.7.2
    - @xernerx/feedback@0.0.39
    - @xernerx/ui@0.5.2

## 0.14.1

### Patch Changes

- <!-- @format -->

    ### Ecosystem Leaderboards, Dynamic OpenGraph Embeds & Suite Enhancements

    #### `app` (`minor`)
    - **Ecosystem Leaderboards (`/leaderboard`)**: Added a dedicated leaderboard hub featuring Top Bots, Top Servers, and Daily Streaks with a stepped `2 - 1 - 3` Olympic podium showcase, live Discord profile resolution via `/core/users/[id]/discord`, a unified category switcher, `Ctrl + K` search bar, and `@xernerx/ui` metric `<Selector />`.
    - **Rich OpenGraph & Discord Unfurl Cards**: Added `users/[id]/layout.tsx` and upgraded `bots/[id]/layout.tsx`, `servers/[id]/layout.tsx`, `organization/[id]/layout.tsx`, and `leaderboard/page.tsx` with `siteName: 'Xernerx Studios'` and high-DPI `840×360` dynamic OpenGraph card images.
    - **Profile Privacy Enforcement**: Enforced `privacy === 'private'` guards on `/bots/[id]` and `/servers/[id]` for non-owners/non-managers and loaded live Discord data for bots and owners via `/core/users/[id]/discord`.
    - **Embeddable SVG Badges & Webhook Testing**: Added an Embed Badges modal (`Markdown` & `HTML` snippets for votes, servers, users, and status badges) on Bot profiles and a "Send Test Ping" webhook button in the Developer Portal (`WebhooksTab.tsx`).
    - **SEO & PWA Metadata**: Added `manifest.ts`, `opengraph-image.tsx`, `robots.ts`, and `sitemap.ts`.

    #### `api` (`minor`)
    - **Public Leaderboard Endpoint (`/v1/leaderboard`)**: Added aggregation pipelines for public bots, public guilds, and public user credit streaks, strictly enforcing `{ privacy: 'public' }`.
    - **User OpenGraph & Widget Endpoint (`/core/users/[id]`) & `widgetRenderer.ts`**: Added `/core/users/[id]` and upgraded `renderWidgetPng` to render `840×360` retina cards with Discord/guild banner backgrounds, rounded avatars, `VERIFIED` pills, `@handle`, and stat boxes across `bot`, `guild`, `organization`, and `user` profiles.
    - **Live SVG Badges (`/v1/bots/[id]/badge.svg` & `/v1/status/badge.svg`)**: Added dynamic Shields-style SVG badge endpoints for bot metrics and system status.
    - **Daily Credit Claim (`/secure/users/[id]/credits/claim`) & Webhook Test Ping (`/secure/bots/[id]/hooks/test`)**: Added endpoints for 24-hour daily credit streak rewards and signed `ping.test` webhook verification.
    - **Roadmap Interactions (`/info/roadmap/[id]/interact`) & Audit/Email Dispatch (`auditAndNotify.ts`)**: Added roadmap upvoting and release-watcher toggling with automatic Postmark email and in-app notification dispatch when watched roadmap items are released.
    - **Unified Status, Changelog & Audit Endpoints**: Added `/v1/status`, `/v1/changelog`, `/secure/core/audit`, and `/secure/users/[id]/activity`.

    #### `account` (`minor`)
    - **OAuth2 / OpenID Connections (`/api/connections/[provider]`)**: Added dedicated OAuth2/OpenID linking routes (`github`, `twitch`, `twitter`, `youtube`, `steam`, `roblox`, `reddit`, `spotify`) and updated `Connections.tsx` with provider cards and profile visibility toggles.
    - **Daily Credit Rewards & Activity Feed**: Added the Daily Reward & Streak claim card in `Billing.tsx`, `ActivityView.tsx` for account history, and granular notification toggles (including Roadmap Releases) in `Notifications.tsx`.
    - **Navigation Cleanup & PWA Manifest**: Removed the redundant Store sidebar item from `account` and added `manifest.ts`.

    #### `info` (`minor`)
    - **Roadmap Upvoting & Release Watcher (`RoadmapActionBar.tsx`)**: Added interactive upvoting and "Notify on Release" watcher buttons to roadmap items.
    - **Live System Status (`/status`)**: Added `StatusClient.tsx` and `/status` route plus SEO/PWA metadata (`manifest.ts`, `opengraph-image.tsx`, `robots.ts`, `sitemap.ts`).

    #### `admin` (`minor`)
    - **Staff Audit Logs & Live Subdomain Health**: Added `AuditLogs.tsx` and `OverviewSubdomainCard.tsx` for monitoring staff actions, service latency, and versions across the suite.

    #### `docs` (`minor`)
    - **Interactive API Playground (`ApiPlayground.tsx`)**: Added an interactive HTTP request tester in the API documentation viewer along with SEO/PWA metadata routes.

    #### `@xernerx/lib` (`minor`)
    - **Models, Postmark Dispatch & Localization**: Added `AuditLog` model, updated `RoadmapItem` (`upvotes`, `watchers`) and `User` (`connections`) schemas, added `dispatchUserNotification` with Postmark HTML email delivery in `dispatch.ts`, and expanded `en-GB.json` and `nl.json` dictionaries.

    #### `@xernerx/providers` (`patch`)
    - **`PermissionProvider` Stability & Command Palette**: Fixed `TypeError: Failed to fetch` in `PermissionProvider.tsx` by normalizing role IDs, including credentials, and gracefully handling aborted fetches during navigation/HMR; updated `CommandPaletteModal.tsx` shortcuts.

    #### `@xernerx/components`, `@xernerx/cli`, `store`, `www` (`patch`)
    - Updated ecosystem links in `Footer.tsx`, environment initialization in `@xernerx/cli`, and added `manifest.ts`, `opengraph-image.tsx`, `robots.ts`, and `sitemap.ts` to `store` and `www`.

- Updated dependencies
    - @xernerx/lib@1.6.0
    - @xernerx/components@0.7.1
    - @xernerx/providers@0.9.1
    - @xernerx/feedback@0.0.38
    - @xernerx/ui@0.5.1

## 0.14.0

### Minor Changes

- ### Public User Profiles & Cross-Suite Entity Parity (`app`, `account`, `admin`, `@xernerx/components`)
    - **Public User Profile Route (`apps/app/src/app/users/[id]/page.tsx`, `apps/app/src/components/users/Header.tsx`, `apps/app/src/components/users/Profile.tsx`)**: Added public user profile pages at `/users/[id]` displaying Discord avatar, banner, clan badge, live status dot, Markdown bio (`info`), level & daily streak stats, published bots, and organizations, with `public` / `limited` / `private` privacy gating and dynamic sidebar navigation.
    - **Copy ID & Share / View Public Profile Parity (`app`, `account`, `admin`, `@xernerx/components`)**:
        - Added one-click **Copy ID** pills and **Share Profile** / **View Public Profile** buttons across **Organizations** (`organization/Header.tsx`, `OrgWorkspaceHeader.tsx`, `OrgMembersTab.tsx`), **Bots** (`bots/Header.tsx`, `portal/bots/[id]/page.tsx`), **Servers** (`servers/[id]/page.tsx`, `dashboard/page.tsx`), and **Users** (`users/Header.tsx`, `PersonalWorkspace.tsx`, `Account.tsx`, `Profile.tsx`, `SidebarUser.tsx`, `UserProfilePreview.tsx`).
        - Linked developer/owner badges on `/bots/[id]` and member rows in `OrgMembersTab.tsx` directly to `/users/[id]`.

    ### Global Command Palette, Search Standardization & Support Popover (`@xernerx/providers`, `@xernerx/components`, `info`, `docs`, `store`)
    - **Global Command Palette (`packages/providers/src/CommandPaletteModal.tsx`, `ShortcutsProvider.tsx`)**: Added a suite-wide Command Palette (`Ctrl + K` when no page search is mounted, or `Ctrl + Shift + K` anywhere) indexing current page sidebar views, quick actions (theme toggle, sidebar toggle, App Drawer, URL Omnibar, copy URL, shortcuts), suite applications, account/developer settings, support routes, and staff admin tools.
    - **Standardized `Ctrl + K` Search Inputs (`@xernerx/ui`, `account`, `admin`, `app`, `docs`, `info`, `store`, `www`)**: Upgraded all page-level search bars across `account` (`Media`, `Tokens`), `admin` (`Announcements`, `Media`, `Tokens`), `app` (`ExploreSearchBar`, `bots`, `servers`, `Commands`), `docs`, `info` (`Support Hub`, `Issues`, `Suggestions`, `Roadmap`, `Changelog`, `FAQ`), `store`, and `www` (`/invites`) to use `<Input variant="search" shortcut={true} />`.
    - **Support Quick-Links Popover (`packages/providers/src/SupportProvider.tsx`)**: Upgraded the floating support button to open a quick-links popover (**Support Hub**, **Report an Issue**, **Suggest a Feature**, **FAQ**, and **Join Support Server**) with a localized Discord server auto-join confirmation modal.
    - **Notifications Drawer & Header Omnibar (`packages/components/src/cards/SidebarNotifications.tsx`, `Header.tsx`, `Sidebar.tsx`)**: Added **All / Unread** filter tabs and localized relative timestamps to the Notifications drawer, auto-focus/select when opening the URL Omnibar (`Ctrl + .`), and automatic mobile sidebar closing on navigation.

    ### Discovery Controls, Interactive Bot Commands & Deep-Linking (`app`, `account`, `admin`, `info`, `www`)
    - **Explore Bots & Servers Discovery (`apps/app/src/app/page.tsx`, `bots/page.tsx`, `servers/page.tsx`)**: Added a hero search bar on `/`, sort selectors (**Most Popular**, **Most Users**, **Most Upvotes**, **Top Rated**, **Newest**), a **Verified Only** toggle, interactive tag filter pills, and clickable tag pills on Bot cards.
    - **Interactive Bot Commands & Review Sorting (`apps/app/src/components/bots/Commands.tsx`, `Reviews.tsx`)**: Added `Ctrl + K` command search, category filter pills, one-click **Copy `/command`** with toast feedback, and review sorting (**Newest**, **Highest Rated**, **Lowest Rated**).
    - **URL Query Deep-Linking & Tab Persistence (`apps/account/src/app/page.tsx`, `apps/admin/src/app/page.tsx`, `apps/app/src/app/portal/page.tsx`, `apps/app/src/app/organization/[id]/page.tsx`)**: Synchronized active sidebar views and tabs with `?tab=` and `?org=` URL parameters across Account, Admin Panel, and the Developer Portal, and added **Write / Preview** Markdown toggles to Server Dashboard General (`General.tsx`) and Account Profile (`Profile.tsx`).
    - **API Tokens & Official Invites Enhancements (`account`, `admin`, `www`)**: Added status filter pills (**All**, **Active**, **Inactive**, **Suspended**, **Pending**) and exterior **Copy Token ID** badges to Account and Admin Tokens (`Tokens.tsx`, `TokenCard.tsx`), and added `Ctrl + K` search plus one-click **Copy Invite Link** / **Open Invite** actions to `/invites` (`www`) and Admin Invites (`Invites.tsx`).

    ### Type-to-Confirm Destructive Action Protection (`@xernerx/ui`, `app`, `account`, `admin`)
    - **Enhanced `<Confirm />` Modal (`packages/ui/src/Confirm.tsx`)**: Added `confirmKeyword` type-to-confirm validation (`<Input />` matching + `Enter` submission) and a `'warning'` (orange) variant.
    - **Reset Data & Delete Entity Modals (`Account.tsx`, `OrgSettingsTab.tsx`, `bot/SettingsTab.tsx`, `dashboard/Settings.tsx`, `portal/page.tsx`, `portal/bots/[id]/page.tsx`, `dashboard/page.tsx`)**: Protected all **Reset Data** actions with `confirmKeyword="RESET"` (`variant="warning"`) and all **Delete** actions (Account, Organization, Bot, Server) with entity-name `confirmKeyword` verification.
    - **Custom Modal Prompts in Admin Store (`StoreCategoriesTab.tsx`, `StoreItemsTab.tsx`)**: Replaced native browser `prompt()` dialogs with `<Modal />` + `<Input />` components.

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.9.0
    - @xernerx/ui@0.5.0
    - @xernerx/components@0.7.0
    - @xernerx/lib@1.5.4
    - @xernerx/feedback@0.0.37

## 0.13.4

### Patch Changes

- Streamlined UI
- Updated dependencies
    - @xernerx/providers@0.8.0
    - @xernerx/components@0.6.5
    - @xernerx/lib@1.5.3
    - @xernerx/ui@0.4.3
    - @xernerx/feedback@0.0.36

## 0.13.3

### Patch Changes

- Streamlined UI
- Updated dependencies
    - @xernerx/providers@0.7.0
    - @xernerx/components@0.6.4
    - @xernerx/lib@1.5.2
    - @xernerx/ui@0.4.2
    - @xernerx/feedback@0.0.35

## 0.13.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.6.3
    - @xernerx/lib@1.5.1
    - @xernerx/providers@0.6.6
    - @xernerx/feedback@0.0.34
    - @xernerx/ui@0.4.1

## 0.13.1

### Patch Changes

- Fixed cors policy issues

## 0.13.0

### Minor Changes

- ### Public Profile Widgets & Embeds (`api`, `app`, `@xernerx/lib`, `@xernerx/ui`, `docs`)
    - **Profile Schema & Persistence (`@xernerx/lib`, `api`)**: Added `widgets: { type: Boolean, default: false }` to the Bot, Organization, and Guild Mongoose schemas (`packages/lib/src/models/xernerx/*/Profile.ts`) and wired `GET`/`PATCH` persistence across `/secure/bots/[id]/profile`, `/secure/organizations/[id]`, and `/secure/guilds/[id]`.
    - **Public Core Widget Renderer (`apps/api/src/lib/widgetRenderer.ts`, `/core/{bots,organizations,guilds}/[id]`)**: Added public widget endpoints gated on `widgets: true` that dynamically render profile status cards as `image/svg+xml` (`?type=svg`), `image/png` via `next/og` `ImageResponse` (`?type=png` / `?type=image` and automatic `Discordbot`/`Twitterbot`/`Slackbot` unfurling), `text/html` (`?type=iframe`), or `application/json`.
    - **Settings Toggle & Tabbed Embed Modal (`apps/app/src/components/WidgetSettingsCard.tsx`)**: Added the **Public Embed Widget** settings card with a `Toggle` (`@xernerx/ui`) and an **Embed Code** modal across Bot Settings (`SettingsTab.tsx`), Organization Settings (`OrgSettingsTab.tsx`), and Server Settings (`Settings.tsx`).
    - **Enhanced `CodeBlock` Component (`@xernerx/ui`)**: Added a built-in one-click **Copy** button and syntax highlighting/icons for `html`, `iframe`, `markdown`, `svg`, and `url` tabs (`HTML Iframe`, `Markdown`, `HTML Image`, `Image`, `SVG Image`, `Raw SVG`, and `Direct JSON Endpoint`).
    - **Dynamic OpenGraph Metadata (`apps/app`)**: Added dynamic server-rendered OpenGraph and Twitter metadata layouts for `/bots/[id]`, `/organization/[id]`, and `/servers/[id]`.

    ### Admin Overview, Service Telemetry & Lighthouse Audits (`admin`, `api`)
    - **Admin Overview Dashboard (`apps/admin/src/components/Overview.tsx`, `OverviewSummaryCards.tsx`)**: Added a dedicated **Overview** tab displaying service health, Production/Canary/Dev version sync status, live latency pings, Seobility score badges, on-demand Chrome Lighthouse audits (SEO, Performance, Accessibility, Best Practices), and issue resolution metrics.
    - **Secure Versions & Lighthouse Endpoints (`apps/api/src/app/secure/core/versions`, `/secure/core/lighthouse`, `suiteVersions.ts`)**: Moved suite version discovery under `/secure/core/versions` with server-side latency measurement and added an on-demand Google PageSpeed Insights / Lighthouse audit proxy at `/secure/core/lighthouse`.

    ### Marketing Showcase & Desktop Highlights (`www`)
    - **Expanded Landing Page Content (`HomeClient.tsx`, `Timeline.tsx`, `PlatformHighlights.tsx`)**: Added `PlatformHighlights` and `LandingCta` sections, expanded ecosystem and bot overview copy (Virtue, Metamorphosis, Zodiac), emphasized the open HTTP JSON REST API, filtered internal `@xernerx/websocket` from public package cards, and hid the `/download` CTA when running inside the Electron desktop client (`usePlatform().type === 'application'`).
    - **Desktop Client Feature Showcase (`apps/www/src/app/download/page.tsx`)**: Added a 3-card feature highlight grid detailing the native Electron desktop experience on `/download`.

    ### SEO, Accessibility & Localization (`@xernerx/components`, `@xernerx/lib`, `account`, `cdn`, `docs`, `info`, `store`, `www`)
    - **SSR Metadata & Streaming Cleanup (`next.config.ts`, `layout.tsx`, `loading.tsx`)**: Removed root `app/loading.tsx` boundaries that caused Next.js to stream blank loading skeletons to SEO crawlers, configured `htmlLimitedBots: /.*/` across public apps, and added `robots: { index: false, follow: false }` to `admin`, `api`, and `cdn`.
    - **Localized Route Metadata (`getMetaDictionary`, `layout.tsx`)**: Added server-side `getMetaDictionary()` in `@xernerx/lib` with distinct, localized page titles and descriptions (140–160 characters) across all routes in `www`, `app`, `docs`, `info`, `account`, and `store`.
    - **Semantic Heading & Header Accessibility (`Footer.tsx`, `Header.tsx`)**: Replaced `<h2>` footer column headings with semantic `<p>` labels so page `<h1>`/`<h2>` hierarchy remains clean for SEO crawlers, and added explicit `aria-label` attributes to icon-only header controls.

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.5.0
    - @xernerx/ui@0.4.0
    - @xernerx/components@0.6.2
    - @xernerx/providers@0.6.5
    - @xernerx/feedback@0.0.33

## 0.12.1

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.6.1

## 0.12.0

### Minor Changes

- ### Marketing Showcase (`www`)
    - **Canonical Metadata & OpenGraph (`layout.tsx`)**: Updated `metadataBase` and `openGraph.url` from `https://xernerx.com` to `https://www.xernerx.com`, added `alternates.canonical: './'`, and enabled `<AppLayout enableAds>`.
    - **SSR-Visible Animations & Static Doc Cards (`page.tsx`, `Timeline.tsx`)**: Set Framer Motion `initial` states to `opacity: 1` so SSR HTML is immediately visible to crawlers inside `#main-scroll-container`, and seeded the Developer Software carousel with static links to `docs.xernerx.com` (`/api`, `/packages`, `/websocket`, `/cdn`).
    - **Changelog Route Redirect (`next.config.ts`)**: Migrated `/changelog` to `info.xernerx.com/changelog` and added a permanent redirect on `www`.

    ### Info & Support Hub (`info`)
    - **Changelog Hub Migration (`/changelog`)**: Relocated `/changelog` (`ChangelogClient.tsx`, `SidebarTrigger.tsx`) from `www` to `apps/info`, added a Changelog card to the `info` landing page, and updated workspace documentation.
    - **Roadmap Component Extraction (`src/components/roadmap/`)**: Extracted `RoadmapDetailModal`, `RoadmapFormModal`, and `RoadmapTypes` into `src/components/roadmap/` and cleaned up unused legacy files (`Timeline.tsx` and default SVG assets).
    - **Canonical Metadata & AdSense (`layout.tsx`)**: Added `alternates.canonical: './'` and enabled `<AppLayout enableAds>`.

    ### Developer Documentation (`docs`) & User Dashboard (`app`)
    - **Canonical Metadata & AdSense (`layout.tsx`, `docs/src/app/page.tsx`)**: Configured `alternates.canonical: './'` and `<AppLayout enableAds>` across `docs` and `app`, and updated `docs` home page motion blocks to render with `opacity: 1` on SSR.
    - **Proxy Canonical Redirect Guard (`apps/app/src/proxy.ts`)**: Skipped Next.js prefetch requests and verified hostname/protocol mismatches before redirecting.

    ### Shared Application Shell (`@xernerx/components`)
    - **Selective AdSense Script Injection (`AppLayout.tsx`)**: Added an `enableAds` prop so the Google AdSense script loads only on content-rich public apps (`www`, `docs`, `info`, `app`) and stays excluded from `account`, `admin`, `store`, `cdn`, and `api`.
    - **Header Store Icon (`Header.tsx`)**: Added an icon-only Store link (`https://store.xernerx.com`) with native hover tooltip (`components.header.store`) to the global header.
    - **Footer Canonical Links & SSR Visibility (`Footer.tsx`)**: Updated `www` footer links to `https://www.xernerx.com/...`, pointed Changelog to `https://info.xernerx.com/changelog`, preserved SSR `href` attributes prior to client mount, and set `initial={{ opacity: 1, y: 0 }}`.
    - **Version Tracker Reload Guard (`VersionTracker.tsx`)**: Validated `/api/version` payloads and added a `sessionStorage` cooldown before triggering hard reloads.

    ### Shared Libraries, Next.js Config & Static Assets (`@xernerx/lib`, `packages/public`, `account`, `admin`, `api`, `cdn`, `store`, `desktop`)
    - **Turbopack Dev Cache Fix (`packages/lib/next.config.ts`)**: Disabled `experimental.turbopackFileSystemCacheForDev` to resolve a Next.js `16.4.1` Turbopack filesystem cache mismatch that caused infinite HMR `restart` reload loops in browser and Electron (`desktop`) dev sessions.
    - **Cross-Domain Sitemap (`packages/public/sitemap.xml`)**: Added a unified cross-domain `sitemap.xml` covering `www`, `app`, `store`, `docs`, and `info`, synced across all app `public/` directories.
    - **Canonical Metadata & Localization (`account`, `admin`, `api`, `cdn`, `store`, `en-GB.json`)**: Standardized `metadataBase` and `alternates.canonical: './'` across all remaining app layouts and added `components.header.store` localization keys.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.6.0
    - @xernerx/lib@1.4.1
    - @xernerx/providers@0.6.4
    - @xernerx/feedback@0.0.32
    - @xernerx/ui@0.3.15

## 0.11.3

### Patch Changes

- ### Info & Support (`info`)
    - **Issues Module Rename & Route Migration**: Renamed the Bugs / Bugtracker module to **Issues**, added `/issues` (`apps/info/src/app/issues/page.tsx`), and configured `/bugs` to redirect to `/issues`.
    - **Unified Create & Search Card Flow**: Consolidated the Suggestions and Issues pages into a single centered view that transitions between the search + list view and the creation form card, returning to the list upon submission or cancellation.
    - **Login Redirect & Draft Persistence**: Added a direct Login button when unauthenticated users search for a new suggestion or issue, persisting their typed draft in `sessionStorage` and redirecting back to the originating page after authentication.
    - **Search Prompt & Product Validation**: Added helper text beneath the search input (`Start typing for a new suggestion/issue`) and enforced required product selection with toast feedback.
    - **Canary vs. Production Fix Badges**: Added live release channel badges (`Live (Prod & Canary)`, `Canary Only`, `Queued`) with tooltips on `/roadmap` and `/issues` for resolved Suite issues.

    ### Backend API (`api`)
    - **Suite Version Discovery & Canary/Prod Comparison (`GET /info/versions`)**: Added `suiteVersions.ts` and `/info/versions` to read available versions from each of the 9 Suite apps' `package.json` and `CHANGELOG.md` files and compare against live Canary and Production `/api/version` endpoints.
    - **Version-Aware Issue Resolution (`GET /info/issues`, `GET /secure/core/issues`)**: Enriched resolved Suite issues with live `releaseStatus` (`production`, `canary`, `pending`) and kept Canary-only fixes visible on `/issues` until deployed to Production.
    - **Default `App` Product (`GET /info/roadmap/products`)**: Guaranteed `'App'` is always included in the product list.
    - **Organization Bot Webhook Authorization (`POST /secure/bots/[id]/hooks`)**: Allowed organization owners and members to update bot webhooks alongside direct bot owners.

    ### Admin Portal (`admin`)
    - **Resolve App Issue Version Modal (`Issues.tsx`)**: Added a resolution modal for Suite (`App`) issues to select the target subdomain/service (`app`, `www`, `account`, `store`, `info`, `docs`, `admin`, `api`, `cdn`) and fixed release version (defaulting to the latest version and displaying live Canary & Production versions), plus clickable status badges on resolved issues.
    - **Login Callback Preservation (`ReturnPage.tsx`)**: Updated login redirects to pass `callbackUrl`.

    ### Portal & Dashboard (`app`)
    - **Organization Bots Visibility (`/portal`, `/portal/bots/[id]`)**: Updated the Portal overview, `OrgBotsTab`, and bot management sidebar to fetch and display all bots belonging to an organization (`?organization=<orgId>`) rather than only bots directly owned by the logged-in user.
    - **Login Callback Preservation**: Updated `/dashboard` and `/portal` login redirects to preserve `callbackUrl`.

    ### Shared Packages & Cross-App Auth (`@xernerx/lib`, `@xernerx/ui`, `@xernerx/components`, `account`, `cdn`, `store`, `www`)
    - **`@xernerx/lib`**: Added `resolvedApp` and `resolvedVersion` fields to the `Issue` Mongoose schema, updated `auth.ts` `redirect` callback to allow cross-subdomain `*.xernerx.com` and localhost `callbackUrl` redirects, and added English (`en-GB.json`) and Dutch (`nl.json`) translations.
    - **`@xernerx/ui`**: Added `required` prop support to `Selector.tsx`.
    - **`@xernerx/components`**: Updated `Footer.tsx` to link to `/issues` and `Sidebar.tsx` to include `callbackUrl` when redirecting to login.
    - **`account`, `cdn`, `store`, `www`**: Updated login flows and unauthenticated prompts to preserve and redirect back to `callbackUrl`.

- Updated dependencies
    - @xernerx/lib@1.4.0
    - @xernerx/ui@0.3.14
    - @xernerx/components@0.5.1
    - @xernerx/providers@0.6.3
    - @xernerx/feedback@0.0.31

## 0.11.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.5.0
    - @xernerx/lib@1.3.0
    - @xernerx/providers@0.6.2
    - @xernerx/feedback@0.0.30
    - @xernerx/ui@0.3.13

## 0.11.1

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.6.1
    - @xernerx/components@0.4.1
    - @xernerx/feedback@0.0.29
    - @xernerx/ui@0.3.12

## 0.11.0

### Minor Changes

- ### 🚀 Major & Minor Features

    #### Dedicated Storefront Application (`store`, `account` [BREAKING], `api`, `admin`, `@xernerx/lib`)
    - **Extracted `apps/store` (`store.xernerx.com`, port `4008`) [BREAKING for `account`]:** Migrated `/store` and `/store/[id]/cancel` out of `apps/account` into a dedicated Next.js storefront application (`apps/store`) with `DynamicCategoryView`, `DynamicFeaturedCard`, `DynamicItemCard`, and subscription cancellation routes.
    - **Centralized Store Backend API (`apps/api`):** Moved all Stripe store endpoints out of frontend apps into `apps/api/src/app/secure/store/*` (`catalog`, `categories`, `categories/[id]`, `items`, `items/[id]`, `checkout`, `[id]/product`, `[id]/cancel`).
    - **Database-Driven Store Catalog (`@xernerx/lib`, `apps/admin`):**
        - Added `store.Category` and `store.Item` Mongoose models to `@xernerx/lib` (`registry.ts`) and added the `manageStore` RBAC permission (`permissions.ts`).
        - Built the `StoreManagement` admin console (`StoreCategoriesTab`, `StoreItemsTab`, `CategoryModal`, `ItemModal`) in `apps/admin` to manage store categories, Stripe-linked products/prices, feature lists, badges, and discounts.

    #### Cookie Policy & Consent Versioning (`www`, `@xernerx/providers`, `@xernerx/components`, `@xernerx/cli`)
    - **Dedicated Cookie Policy Page (`apps/www`):** Added `/cookies` (`apps/www/src/app/cookies/page.tsx`) and updated `/privacy` with expanded data sharing, rights, and children's privacy sections.
    - **Consent Versioning & Re-Prompting (`@xernerx/providers`, `@xernerx/components`):** Added `COOKIES_VERSION` timestamp validation (`agreedAt`), `isPromptOpen`, `openPrompt()`, and `closePrompt()` to `CookieProvider`, and added a Cookie Policy link and interactive "Cookie Preferences" trigger to `Footer` and `CookiePrompt`.
    - **Automated Policy Version Bumping (`@xernerx/cli`):** Updated `suite commit` (`commands/commit.ts`) to detect changes to `/cookies` or cookie dictionary keys and prompt to bump `COOKIES_VERSION` alongside `TERMS_VERSION` and `PRIVACY_VERSION`.

    #### Hierarchical `AGENTS.md` System & Automated CLI Architecture Linter (`@xernerx/cli`, all workspaces)
    - **Per-Workspace `AGENTS.md` Guidelines:** Added 24 hierarchical `AGENTS.md` files (root `AGENTS.md`, `apps/AGENTS.md`, and individual `AGENTS.md` files across every `apps/*`, `packages/*`, `services/*`, `clients/*`, and `.xernerx/*` workspace).
    - **Automated Architecture & i18n Linter (`@xernerx/cli`):** Upgraded `pnpm suite lint` (`commands/lint.ts`) with `runSuiteArchitectureLint()` to automatically enforce:
        1. **500-Line Inline Code Cap** across all `.ts`/`.tsx` files in `apps/*/src`.
        2. **Strict `src/components/` Placement** (no non-route files inside `apps/*/src/app`).
        3. **Strict 3-Route Local `/api` Rule** in frontend apps (`/api/auth/[...nextauth]`, `/api/changelog`, `/api/version`).
        4. **`DictionaryProvider` `t(path, variables?)` Signature Validation** (blocking invalid 2nd/3rd fallback string arguments).
        5. **100% `en-GB.json` Key Resolution** across all static `t('...')` calls in `apps/*` and `packages/*`.

    #### Provider & Localization Expansion (`@xernerx/lib`, `@xernerx/providers`)
    - **Complete Suite Localization (`@xernerx/lib`):** Added 900+ localization keys to `packages/lib/src/dictionaries/en-GB.json` (and synced locale dictionaries + `i18n.config.ts`) so every component and page across `apps/*` and `packages/components` consumes `useDictionary()`.
    - **`UserProvider` & `EnvironmentProvider` Improvements (`@xernerx/providers`):**
        - Optimized `UserProvider` to fetch Discord and Xernerx user profiles in parallel (`Promise.allSettled`) with in-flight request deduplication (`inFlightRef`) and `mutate()` support.
        - Updated `EnvironmentProvider` with `store.xernerx.com` (`4008`) port mapping and improved local hostname/IP resolution.

    ***

    ### 🛠️ Patches, Refactors & Bug Fixes (`app`, `admin`, `account`, `docs`, `cdn`, `desktop`, `info`, `@xernerx/ui`, `@xernerx/feedback`, `@xernerx/styles`, `bot`, `websocket`)
    - **500-Line Component Decomposition:**
        - **`apps/account`:** Decomposed `Tokens.tsx` (885 $\rightarrow$ 134 lines) into `src/components/tokens/*` (`TokenCard`, `BotProfilePreview`, `AsyncUserMultiSelector`, `CreateTokenModal`, `ManageTokenModal`).
        - **`apps/admin`:** Decomposed `Announcements.tsx`, `ApplicationConfigs.tsx`, `Roles.tsx`, `Tokens.tsx`, `Translations.tsx`, and `Users.tsx` into modular sub-components under `src/components/{announcements,applications,roles,tokens,translations,users}/*`.
        - **`apps/app`:** Decomposed `dashboard/page.tsx`, `portal/page.tsx`, `portal/bots/[id]/page.tsx`, `dashboard/General.tsx`, and `portal/Bots.tsx` into focused sub-components under `src/components/{dashboard,portal}/*`, and removed unused legacy `src/components/{account,admin}/*` directories.
        - **`apps/docs`:** Decomposed `V1Endpoints.tsx` and `websocket/page.tsx` into modular sub-components under `src/components/{api,websocket}/*`.
    - **Strict `src/components/` & `src/lib/` Relocation:**
        - Moved co-located route components out of `src/app/` into `src/components/` across `apps/app` (`bots/*`, `organization/*`), `apps/docs` (`api/*`, `packages/*`), and `apps/www` (`changelog/*`).
        - Moved non-route sync helpers out of `apps/api/src/app/secure/core/**` into `apps/api/src/lib/sync/{settings,users}.ts`.
    - **3-Route Local `/api` Cleanup & Desktop Health Check (`apps/app`, `clients/desktop`):**
        - Updated `clients/desktop/src/main.ts` to ping `${WEB_URL}/api/version` instead of `/api/status` and removed `apps/app/src/app/api/status/route.ts`.
    - **CDN Viewer Localization (`apps/cdn`):**
        - Extracted `UnauthorizedView` and `MediaFileDownload` into `apps/cdn/src/components/` and localized `MediaActions` tooltips.
    - **Dependencies & Tooling Alignment:**
        - Upgraded Next.js (`^16.4.1`), React (`^19.3.1`), Mongoose (`^9.11.2`), Framer Motion (`^14.2.0`), Lucide React (`^1.57.0`), Electron (`44.7.2`), and TypeScript (`^6.0.3`) across workspaces.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.4.0
    - @xernerx/lib@1.2.0
    - @xernerx/providers@0.6.0
    - @xernerx/feedback@0.0.28
    - @xernerx/ui@0.3.11

## 0.10.0

### Minor Changes

- ### 🚀 Major & Minor Features

    #### Dedicated Storefront Application (`store`, `account` [BREAKING], `api`, `admin`, `@xernerx/lib`)
    - **Extracted `apps/store` (`store.xernerx.com`, port `4008`) [BREAKING for `account`]:** Migrated `/store` and `/store/[id]/cancel` out of `apps/account` into a dedicated Next.js storefront application (`apps/store`) with `DynamicCategoryView`, `DynamicFeaturedCard`, `DynamicItemCard`, and subscription cancellation routes.
    - **Centralized Store Backend API (`apps/api`):** Moved all Stripe store endpoints out of frontend apps into `apps/api/src/app/secure/store/*` (`catalog`, `categories`, `categories/[id]`, `items`, `items/[id]`, `checkout`, `[id]/product`, `[id]/cancel`).
    - **Database-Driven Store Catalog (`@xernerx/lib`, `apps/admin`):**
        - Added `store.Category` and `store.Item` Mongoose models to `@xernerx/lib` (`registry.ts`) and added the `manageStore` RBAC permission (`permissions.ts`).
        - Built the `StoreManagement` admin console (`StoreCategoriesTab`, `StoreItemsTab`, `CategoryModal`, `ItemModal`) in `apps/admin` to manage store categories, Stripe-linked products/prices, feature lists, badges, and discounts.

    #### Cookie Policy & Consent Versioning (`www`, `@xernerx/providers`, `@xernerx/components`, `@xernerx/cli`)
    - **Dedicated Cookie Policy Page (`apps/www`):** Added `/cookies` (`apps/www/src/app/cookies/page.tsx`) and updated `/privacy` with expanded data sharing, rights, and children's privacy sections.
    - **Consent Versioning & Re-Prompting (`@xernerx/providers`, `@xernerx/components`):** Added `COOKIES_VERSION` timestamp validation (`agreedAt`), `isPromptOpen`, `openPrompt()`, and `closePrompt()` to `CookieProvider`, and added a Cookie Policy link and interactive "Cookie Preferences" trigger to `Footer` and `CookiePrompt`.
    - **Automated Policy Version Bumping (`@xernerx/cli`):** Updated `suite commit` (`commands/commit.ts`) to detect changes to `/cookies` or cookie dictionary keys and prompt to bump `COOKIES_VERSION` alongside `TERMS_VERSION` and `PRIVACY_VERSION`.

    #### Hierarchical `AGENTS.md` System & Automated CLI Architecture Linter (`@xernerx/cli`, all workspaces)
    - **Per-Workspace `AGENTS.md` Guidelines:** Added 24 hierarchical `AGENTS.md` files (root `AGENTS.md`, `apps/AGENTS.md`, and individual `AGENTS.md` files across every `apps/*`, `packages/*`, `services/*`, `clients/*`, and `.xernerx/*` workspace).
    - **Automated Architecture & i18n Linter (`@xernerx/cli`):** Upgraded `pnpm suite lint` (`commands/lint.ts`) with `runSuiteArchitectureLint()` to automatically enforce:
        1. **500-Line Inline Code Cap** across all `.ts`/`.tsx` files in `apps/*/src`.
        2. **Strict `src/components/` Placement** (no non-route files inside `apps/*/src/app`).
        3. **Strict 3-Route Local `/api` Rule** in frontend apps (`/api/auth/[...nextauth]`, `/api/changelog`, `/api/version`).
        4. **`DictionaryProvider` `t(path, variables?)` Signature Validation** (blocking invalid 2nd/3rd fallback string arguments).
        5. **100% `en-GB.json` Key Resolution** across all static `t('...')` calls in `apps/*` and `packages/*`.

    #### Provider & Localization Expansion (`@xernerx/lib`, `@xernerx/providers`)
    - **Complete Suite Localization (`@xernerx/lib`):** Added 900+ localization keys to `packages/lib/src/dictionaries/en-GB.json` (and synced locale dictionaries + `i18n.config.ts`) so every component and page across `apps/*` and `packages/components` consumes `useDictionary()`.
    - **`UserProvider` & `EnvironmentProvider` Improvements (`@xernerx/providers`):**
        - Optimized `UserProvider` to fetch Discord and Xernerx user profiles in parallel (`Promise.allSettled`) with in-flight request deduplication (`inFlightRef`) and `mutate()` support.
        - Updated `EnvironmentProvider` with `store.xernerx.com` (`4008`) port mapping and improved local hostname/IP resolution.

    ***

    ### 🛠️ Patches, Refactors & Bug Fixes (`app`, `admin`, `account`, `docs`, `cdn`, `desktop`, `info`, `@xernerx/ui`, `@xernerx/feedback`, `@xernerx/styles`, `bot`, `websocket`)
    - **500-Line Component Decomposition:**
        - **`apps/account`:** Decomposed `Tokens.tsx` (885 $\rightarrow$ 134 lines) into `src/components/tokens/*` (`TokenCard`, `BotProfilePreview`, `AsyncUserMultiSelector`, `CreateTokenModal`, `ManageTokenModal`).
        - **`apps/admin`:** Decomposed `Announcements.tsx`, `ApplicationConfigs.tsx`, `Roles.tsx`, `Tokens.tsx`, `Translations.tsx`, and `Users.tsx` into modular sub-components under `src/components/{announcements,applications,roles,tokens,translations,users}/*`.
        - **`apps/app`:** Decomposed `dashboard/page.tsx`, `portal/page.tsx`, `portal/bots/[id]/page.tsx`, `dashboard/General.tsx`, and `portal/Bots.tsx` into focused sub-components under `src/components/{dashboard,portal}/*`, and removed unused legacy `src/components/{account,admin}/*` directories.
        - **`apps/docs`:** Decomposed `V1Endpoints.tsx` and `websocket/page.tsx` into modular sub-components under `src/components/{api,websocket}/*`.
    - **Strict `src/components/` & `src/lib/` Relocation:**
        - Moved co-located route components out of `src/app/` into `src/components/` across `apps/app` (`bots/*`, `organization/*`), `apps/docs` (`api/*`, `packages/*`), and `apps/www` (`changelog/*`).
        - Moved non-route sync helpers out of `apps/api/src/app/secure/core/**` into `apps/api/src/lib/sync/{settings,users}.ts`.
    - **3-Route Local `/api` Cleanup & Desktop Health Check (`apps/app`, `clients/desktop`):**
        - Updated `clients/desktop/src/main.ts` to ping `${WEB_URL}/api/version` instead of `/api/status` and removed `apps/app/src/app/api/status/route.ts`.
    - **CDN Viewer Localization (`apps/cdn`):**
        - Extracted `UnauthorizedView` and `MediaFileDownload` into `apps/cdn/src/components/` and localized `MediaActions` tooltips.
    - **Dependencies & Tooling Alignment:**
        - Upgraded Next.js (`^16.4.1`), React (`^19.3.1`), Mongoose (`^9.11.2`), Framer Motion (`^14.2.0`), Lucide React (`^1.57.0`), Electron (`44.7.2`), and TypeScript (`^6.0.3`) across workspaces.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.3.0
    - @xernerx/lib@1.1.0
    - @xernerx/providers@0.5.0
    - @xernerx/feedback@0.0.27
    - @xernerx/ui@0.3.10

## 0.9.1

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.0.0
    - @xernerx/components@0.2.25
    - @xernerx/providers@0.4.1
    - @xernerx/feedback@0.0.26
    - @xernerx/ui@0.3.9

## 0.9.0

### Minor Changes

- Added a new subdomain for info and moved roadmap, suggestions, bug reports as well as faq to info.xernerx.com

## 0.8.5

### Patch Changes

- Changed UI elements on the roadmap

## 0.8.4

### Patch Changes

- Fixed UI elements on the roadmap page

## 0.8.3

### Patch Changes

- Fixed some UI issues and make the roadmap look cleaner

## 0.8.2

### Patch Changes

- Fixed interaction issues and product listing

## 0.8.1

### Patch Changes

- Fixed UI issues

## 0.8.0

### Minor Changes

- Added a new roadmap and suggestions feature

## 0.7.4

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.4.0
    - @xernerx/components@0.2.24
    - @xernerx/feedback@0.0.25
    - @xernerx/ui@0.3.8

## 0.7.3

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.6.0
    - @xernerx/components@0.2.23
    - @xernerx/providers@0.3.16
    - @xernerx/feedback@0.0.24
    - @xernerx/ui@0.3.7

## 0.7.2

### Patch Changes

- Fixed an issue where only public environments would show version changes, also added a quicklink to the changelog page to quickly reference versions

## 0.7.1

### Patch Changes

- Fixed an issue where changelogs were not being pushed as entries
- Updated dependencies
    - @xernerx/components@0.2.22
    - @xernerx/feedback@0.0.23
    - @xernerx/lib@0.5.4
    - @xernerx/providers@0.3.15
    - @xernerx/ui@0.3.6

## 0.7.0

### Minor Changes

- Added a new page for changelogs

## 0.6.10

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.2.21
    - @xernerx/feedback@0.0.22
    - @xernerx/lib@0.5.3
    - @xernerx/providers@0.3.14
    - @xernerx/ui@0.3.5

## 0.6.9

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.2.20
    - @xernerx/providers@0.3.13
    - @xernerx/feedback@0.0.21
    - @xernerx/ui@0.3.4

## 0.6.8

### Patch Changes

- Added valuation and faq

## 0.6.7

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.5.2
    - @xernerx/components@0.2.19
    - @xernerx/providers@0.3.12
    - @xernerx/feedback@0.0.20
    - @xernerx/ui@0.3.3

## 0.6.6

### Patch Changes

- Comprehensive Russian & English Ecosystem Localization Phase 2

    - **Ecosystem-wide Localization Wrappers:** Swept `admin`, `account`, `docs`, `cdn`, and `www` applications, systematically replacing hardcoded English strings with `@xernerx/providers` `useDictionary` hooks.
    - **Deep Dictionary Integrations:** Centralized hundreds of new configuration keys into `@xernerx/lib` (`ru.json` and `en-GB.json`), including complex nested objects for the Admin dashboard matrix, application package documentation, Account Media Library, and dynamic notification settings (`api`, `billing`, `apps`, `virtue`).
    - **Server/Client Boundary Separation:** Resolved React boundary crashes by explicitly splitting async data-fetching Server Components (like `PackageDetails`) away from new `'use client'` components strictly dedicated to translation contexts.
    - **Turbopack Cache Busting:** Mitigated Next.js 16 caching glitches by introducing manual invalidation markers (`// Force recompile`) when heavily rewriting ASTs with new context hooks.
    - **Interpolation Identifier Fixes:** Audited and resolved deep dictionary mapping bugs where the localization parser crashed because interpolation variables (e.g. `{current}`, `{error}`) were incorrectly translated into literal Cyrillic identifiers in the JSON tree.
    - **Widget Translation Parity:** Restored and translated hidden edge-cases in `@xernerx/components`, including the `SidebarUser` daily gift claiming states and success/error notification toasts.
    - **Cross-App Deep Linking:** Upgraded inter-app navigation URLs (like `Switch to Admin` and `Go to Translations` from the Account app) to support `?view=` query parameters, landing users securely into explicit Admin views (`?view=media`, `?view=translations`).

- Updated dependencies
    - @xernerx/components@0.2.18
    - @xernerx/providers@0.3.11
    - @xernerx/feedback@0.0.19
    - @xernerx/lib@0.5.1
    - @xernerx/ui@0.3.2

## 0.6.5

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.5.0
    - @xernerx/components@0.2.17
    - @xernerx/providers@0.3.10
    - @xernerx/feedback@0.0.18
    - @xernerx/ui@0.3.1

## 0.6.4

### Patch Changes

- ## Feature Updates & UI Polish
    - **Store Overhaul**: Redesigned the Consumer tab ecosystem in the Account Store to feature a side-by-side comparison of the new `Free` plan and the `Ultra` plan.
    - **Dynamic Store Discounts**: The store's annual billing toggle now dynamically calculates exact savings margins based directly on live Stripe prices. The discount percentage natively responds to whichever ecosystem tab (Consumers vs Developers) is active.
    - **Checkout Subtext**: Added a global disclaimer on the store page clarifying that locale prices and taxes are securely calculated at checkout.

    ## Core Backend & Authorization
    - **CDN Storage Quota Engine**: The `/upload` endpoint now strictly enforces dynamic storage quotas. Free tier users are hard-capped at 10 media uploads, while users with active subscriptions via Stripe bypass this constraint (up to 1,000).
    - **Media Dashboard Isolation**: Heavily scoped the media query logic. The personal library view now completely filters out global public media, only returning media explicitly uploaded by or shared directly with the current user.

    ## Bug Fixes
    - **Upload Permissions Patch**: Changed the fallback default value of `uploadMedia` to `false` inside the permissions library, fixing a dangerous bug where zero-role accounts were mistakenly granted UI access to the upload buttons.
    - **Typo Fixes**: Resolved an interpolation issue in the store rendering that caused `/mo` and `/yr` suffixes to double-slash in the Developer API tab.
    - **CDN Crashing Fix**: Resolved a critical Turbopack compilation crash caused by variable redeclaration in the upload route that brought down the entire CDN server.
    - **Unauthorized State**: Polished the 404 unauthorized fallback inside the CDN file viewer to intelligently handle login/redirect loops vs simple permission denials.

- Updated dependencies
    - @xernerx/lib@0.4.0
    - @xernerx/ui@0.3.0
    - @xernerx/components@0.2.16
    - @xernerx/providers@0.3.9
    - @xernerx/feedback@0.0.17

## 0.6.3

### Patch Changes

- Updated ToS and Privacy Policy to better include developer terms, and fixed permissions in admin panel

## 0.6.2

### Patch Changes

- Added announcements and update privacy policy and terms of service

## 0.6.1

### Patch Changes

- fix build
- Updated dependencies
    - @xernerx/components@0.2.15
    - @xernerx/providers@0.3.8
    - @xernerx/feedback@0.0.16
    - @xernerx/lib@0.3.7
    - @xernerx/ui@0.2.11

## 0.6.0

### Minor Changes

- ## New Features & Enhancements
    - **Invites Matrix System Added**: Added a comprehensive `/invites` matrix system allowing admins to manage official Discord bot invites across the Xernerx network.
    - **Dynamic Discord Profiles (API & Frontend)**: The public Invites listing page (`www`) and Admin dashboard cards now dynamically fetch and display live Discord `global_name`/`username` and `avatarUrl` metadata directly from the Discord API. This ensures that bot branding is always up-to-date.
    - **Admin Dashboard UI Upgrades**:
        - The Invites view is fully integrated into the Admin sidebar layout under the `Administrator` category.
        - The Invites management modal now utilizes the sleek `@xernerx/ui` `Toggle` component for the 53-item Discord Permission matrix.
        - Modals were scaled up to support robust scrolling configurations (`maxWidth="max-w-4xl"`).
    - **Public Timeline Overhaul**: Upgraded the Xernerx landing page timeline to a 2035 "editorial" layout featuring sticky typography headers on the left and seamlessly scrolling bento glass cards on the right.

    ## Bug Fixes
    - Fixed `database` import errors by correctly awaiting the server connection and passing the appropriate `xernerx` project configuration payload across API routes.
    - Resolved build-time dependency leakage by properly scoping `discord-api-types` exclusively to the `admin` app.
    - Corrected React context collisions in the Admin `Settings` page by ensuring `useSession` is imported directly from `@xernerx/providers` rather than raw `next-auth/react`.
    - Next.js 15+ Compatibility: Implemented Promise resolutions for dynamic routing parameters `await params` in OAuth2 routing paths.
    - Prevented cross-environment failures by switching hardcoded API paths in Server Components to properly evaluate `ENV.ENVIRONMENT` domains for local proxying versus production calls.

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.3.6
    - @xernerx/components@0.2.14
    - @xernerx/providers@0.3.7
    - @xernerx/feedback@0.0.15
    - @xernerx/ui@0.2.10

## 0.5.7

### Patch Changes

- Xerple and Crean
- Xerple and Crean
- Updated dependencies
    - @xernerx/components@0.2.13
    - @xernerx/providers@0.3.6
    - @xernerx/feedback@0.0.14
    - @xernerx/lib@0.3.5
    - @xernerx/ui@0.2.9

## 0.5.6

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.3.4
    - @xernerx/components@0.2.12
    - @xernerx/providers@0.3.5
    - @xernerx/feedback@0.0.13
    - @xernerx/ui@0.2.8

## 0.5.5

### Patch Changes

- Resolve token modal issues, fix auth user IDs, apply custom ui, and trigger vercel builds.

## 0.5.4

### Patch Changes

- Updated dependencies
    - @xernerx/ui@0.2.7
    - @xernerx/providers@0.3.4
    - @xernerx/components@0.2.11
    - @xernerx/feedback@0.0.12

## 0.5.3

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.2.10
    - @xernerx/providers@0.3.3
    - @xernerx/ui@0.2.6
    - @xernerx/feedback@0.0.11

## 0.5.2

### Patch Changes

- Updated dependencies
    - @xernerx/ui@0.2.5
    - @xernerx/providers@0.3.2
    - @xernerx/lib@0.3.3
    - @xernerx/components@0.2.9
    - @xernerx/feedback@0.0.10

## 0.5.1

### Patch Changes

- Added a 4th question

## 0.5.0

### Minor Changes

- Added Notifications to the sidebar, added Request for Translator, added FaQ page

## 0.4.7

### Patch Changes

- Updated dependencies and added Translation page

## 0.4.6

### Patch Changes

- Added permissions to admin and master control to all required items
- Updated dependencies
    - @xernerx/components@0.2.8
    - @xernerx/providers@0.3.1
    - @xernerx/feedback@0.0.9
    - @xernerx/lib@0.3.2

## 0.4.5

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.3.0
    - @xernerx/components@0.2.7
    - @xernerx/feedback@0.0.8
    - @xernerx/lib@0.3.1

## 0.4.4

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.3.0
    - @xernerx/components@0.2.6
    - @xernerx/providers@0.2.6

## 0.4.3

### Patch Changes

- linted prettier
- Updated dependencies
    - @xernerx/components@0.2.5
    - @xernerx/providers@0.2.5
    - @xernerx/feedback@0.0.7
    - @xernerx/lib@0.2.2

## 0.4.2

### Patch Changes

- deps update
- Updated dependencies
    - @xernerx/components@0.2.4
    - @xernerx/providers@0.2.4
    - @xernerx/feedback@0.0.6
    - @xernerx/lib@0.2.1

## 0.4.1

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.2.3
    - @xernerx/components@0.2.3

## 0.4.0

### Minor Changes

- Added Database rendering and UI changes

    ## @xernerx/lib
    - Added Database
    - Updated en-GB, en-US and nl

    ## @xernerx/ui
    - Added Confirm
    - Added Slider

    ## auth
    - Added Profile
    - Fixed an issue where deleting user data would just log an error
    - Added client sync to appearance
    - Added ui zoom to appearance
    - Added ui spacing to appearance
    - Added text size to appearance
    - Added visual language indicator to Language
    - Added notification togglers in Notifications (Actual notifications will be implemented later)
    - Added Tokens
    - Added docs and api route

    ## www
    - Updated appearance rendering

    ## api
    - Added a new api routing, this is now the core api experience

    ## docs
    - Added a new docs renderer, this is now the core docs experience

    ## @xernerx/components
    - Updated UI elements and logic

    ## @xernerx/providers
    - Updated UI elements and logic

    ## @xernerx/feedback
    - Updated UI elements

    ## @xernerx/styles
    - Updated UI variables
    - Added highlight accent coloring

### Patch Changes

- Updated dependencies
    - @xernerx/lib@0.2.0
    - @xernerx/components@0.2.2
    - @xernerx/providers@0.2.2
    - @xernerx/feedback@0.0.5

## 0.3.1

### Patch Changes

- Fixed an issue where gitignore ignored too much
- Updated dependencies
    - @xernerx/components@0.2.1
    - @xernerx/providers@0.2.1
    - @xernerx/feedback@0.0.4
    - @xernerx/lib@0.1.1

## 0.3.0

### Minor Changes

- <!-- @format -->

    Added language support and changed some UI

    ## @xernerx/components
    - Updated all components with language support
    - Added ThemeScript to prevent accent flashing due to loading times

    ## @xernerx/lib
    - Added server support for languages
    - Added Languages en-US, en-GB, fr, es, nl
    - Added proxy for language detection
    - Added locales script to generate config file for languages

    ## @xernerx/providers
    - Added DictionaryProvider for language support
    - Changed toast duration to 3000ms

    ## @xernerx/ui
    - Added Selector UI element

    ## auth
    - Updated the whole app to support localization

    ## www
    - Updated the whole app to support localization

    ## cdn
    - Updated the whole app to support localization

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.2.0
    - @xernerx/providers@0.2.0
    - @xernerx/lib@0.1.0
    - @xernerx/feedback@0.0.3

## 0.2.31

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.1.2
    - @xernerx/components@0.1.2

## 0.2.30

### Patch Changes

- Updated dependencies
    - @xernerx/providers@0.1.1
    - @xernerx/components@0.1.1

## 0.2.29

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.1.0
    - @xernerx/providers@0.1.0
    - @xernerx/lib@0.0.2
    - @xernerx/feedback@0.0.2

## 0.2.28

### Patch Changes

- <!-- @format -->

    Updated UI

    ## @xernerx/components
    - Fixed an issue where sidebar was incorrectly shown on mobile
    - Changed the way the banner is positioned on mobile
    - Fixed an issue where suite navigation on mobile didn't show on mobile
    - Fixed an issue where user was hidden under the viewport on the sidebar
    - Added a button on the header for navigation when sidebar is hidden
    - Added a top load animation to the top of the pages

    ## @xernerx/providers
    - Added an EnvironmentProvider, allowing for dev, canary and public distinction
    - Added a ShortcutProvider allowing shortcuts to be used
    - Fixed an issue where SidebarProvider no longer showed categories
    - Fixed an issue where ToastProvider didn't use the center on mobile

    ## @xernerx/feedback
    - Added Loading
    - Added Error
    - Added GlobalError
    - Added NotFound

    ## @xernerx/lib
    - Added navigation for url endpoints of suite services

    ## auth
    - Updated UI based on packages

    ## cdn
    - Updated UI based on packages

    ## www
    - Updated UI based on packages
    - Completely rewritten all pages

- Updated dependencies
    - @xernerx/components@0.0.1
    - @xernerx/providers@0.0.1
    - @xernerx/feedback@0.0.1
    - @xernerx/lib@0.0.1

## 0.2.27

### Patch Changes

-   - test 2

## 0.2.26

### Patch Changes

- 62b09e4: test
