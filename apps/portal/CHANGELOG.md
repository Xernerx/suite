<!-- @format -->

# Changelog — `portal` (`portal.xernerx.com`)

## 1.7.12

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.22.1
  - @xernerx/lib@1.33.0
  - @xernerx/providers@0.26.2
  - @xernerx/feedback@0.7.7
  - @xernerx/ui@0.11.2

## 1.7.11

### Patch Changes

- ## Scoped Vercel Deployment Installs
  
  Configured scoped pnpm workspace installation for Xernerx Portal deployments so Vercel builds only install `portal` and its direct workspace dependencies.
  
  ### Changed
  
  - **Vercel Deployment Configuration (`apps/portal/vercel.json`)**: Added `"installCommand": "pnpm install --filter portal..."` to prevent unrelated workspace packages from being installed during Xernerx Portal deployments.
- Updated dependencies
  - @xernerx/components@0.22.0
  - @xernerx/lib@1.32.0
  - @xernerx/providers@0.26.1
  - @xernerx/ui@0.11.1
  - @xernerx/feedback@0.7.6

## 1.7.10

### Patch Changes

- ## Environment-Aware Developer Portal Routing
  
  Keep developer portal authentication and cross-subdomain links aligned with the active Canary or Production host.
  
  ### Changed
  
  - **Host-Matched Environment Routing**: Resolve active Suite environment links directly from the incoming request hostname.
- Updated dependencies
  - @xernerx/components@0.21.0
  - @xernerx/lib@1.31.0
  - @xernerx/providers@0.26.0
  - @xernerx/ui@0.11.0
  - @xernerx/feedback@0.7.5

## 1.7.9

### Patch Changes

- ## Updated Dependencies
  
  Updated Dependencies
  
  ### Added
  
  - Updated Dependencies

## 1.7.8

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.30.1
  - @xernerx/components@0.20.1
  - @xernerx/providers@0.25.1
  - @xernerx/feedback@0.7.4
  - @xernerx/ui@0.10.4

## 1.7.7

### Patch Changes

- ## Developer Portal Overview Polish & Brand Asset Sync
  
  Refined the Developer Portal dashboard overview and synchronized the 26-accent brand asset suite.
  
  ### Changed
  
  - **Portal Dashboard & Brand Assets**: Polished the portal landing page and updated `public/` with the 26-color SVG and PNG banner, icon, and logo kit.
- Updated dependencies
  - @xernerx/components@0.20.0
  - @xernerx/feedback@0.7.3
  - @xernerx/lib@1.30.0
  - @xernerx/providers@0.25.0
  - @xernerx/styles@0.4.5
  - @xernerx/ui@0.10.3

## 1.7.6

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.29.1
  - @xernerx/components@0.19.2
  - @xernerx/providers@0.24.4
  - @xernerx/feedback@0.7.2
  - @xernerx/ui@0.10.2

## 1.7.5

### Patch Changes

- ## Portal IME Safety & Config Cloning Improvements
  
  Improved international keyboard input on bot tag fields and modernized configuration snapshots.
  
  ### Changed
  
  - **IME-Safe Tag Entry**: Guarded `Enter` keydown handling on the bot tag input against active IME composition.
  - **Structured State Snapshots**: Replaced `JSON.parse(JSON.stringify(...))` deep copies across bot, organization, command, and release editors with native `structuredClone()`.
- Updated dependencies
  - @xernerx/components@0.19.1
  - @xernerx/lib@1.29.0
  - @xernerx/providers@0.24.3
  - @xernerx/styles@0.4.4
  - @xernerx/ui@0.10.1
  - @xernerx/feedback@0.7.1

## 1.7.4

### Patch Changes

- ## Managed Guild Counter, Active Organization Sync & Avatar Fallbacks
  
  Fixed managed Discord guild counting, reactive `?org=` sidebar highlighting, and resilient bot/org media rendering in the Developer Portal.
  
  ### Changed
  
  - **Managed Discord Guilds & Sidebar State**: Passed session credentials when fetching `/core/users/:id/discord/guilds`, supported `BigInt` permission bitfields + owner checks, and synced active sidebar state reactively with `?org=`.
  - **Media Fallbacks & Environment Vanity Previews**: Added `PortalSafeAvatar` / `PortalSafeBanner` `onError` fallbacks, theme-aware upload overlays, un-nested action links, and environment-aware vanity URL previews.
- Updated dependencies
  - @xernerx/components@0.19.0
  - @xernerx/feedback@0.7.0
  - @xernerx/lib@1.28.0
  - @xernerx/providers@0.24.2
  - @xernerx/styles@0.4.3
  - @xernerx/ui@0.10.0

## 1.7.3

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.27.1
  - @xernerx/components@0.18.1
  - @xernerx/providers@0.24.1
  - @xernerx/feedback@0.6.3
  - @xernerx/ui@0.9.2

## 1.7.2

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.18.0
  - @xernerx/feedback@0.6.2
  - @xernerx/lib@1.27.0
  - @xernerx/providers@0.24.0
  - @xernerx/ui@0.9.1

## 1.7.1

### Patch Changes

- Updated dependencies
  - @xernerx/lib@1.26.0
  - @xernerx/ui@0.9.0
  - @xernerx/components@0.17.1
  - @xernerx/providers@0.23.1
  - @xernerx/feedback@0.6.1

## 1.7.0

### Minor Changes

- ## Developer Portal Guided Tour & Quick-Action Onboarding
  
  Added contextual onboarding tour support and quick-action navigation hooks to the Developer Portal personal workspace.
  
  ### Added
  
  - **Personal Workspace Tour Targets**: Added spotlight tour anchors for bot creation, organization management, and API credential configuration in `PersonalWorkspace`.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.17.0
  - @xernerx/feedback@0.6.0
  - @xernerx/lib@1.25.0
  - @xernerx/providers@0.23.0
  - @xernerx/ui@0.8.9

## 1.6.0

### Minor Changes

- ## `WARN shard` Webhook Trigger & Discord 2.5k Shard Capacity Diagnostics
  
  Added a dedicated `WARN shard` (`2k+ / Shard`) webhook event toggle in Bot Webhooks alongside per-shard 2,500-guild capacity diagnostics in Growth & Telemetry.
  
  ### Added
  
  - **`WARN shard` Webhook Event Toggle**: Added a dedicated `WARN shard` (`2k+ / Shard`) trigger in the Bot Webhooks tab so developers can subscribe to HMAC-signed shard capacity alerts without enabling noisy `POST stat` webhooks.
  - **Discord 2.5k Shard Capacity Card**: Added per-instance `2,500`-guild utilization bars, Close Code `4011` scaling callouts, and recommended shard count pills to Bot Growth & Telemetry.
  - **Snapshot Log Load Badges**: Highlighted historical telemetry snapshots approaching `2,000+` guilds per shard in the Daily Telemetry Snapshot Log.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.16.2
  - @xernerx/lib@1.24.0
  - @xernerx/ui@0.8.8
  - @xernerx/providers@0.22.7
  - @xernerx/feedback@0.5.9

## 1.5.6

### Patch Changes

- ## `app.xernerx.com` Vanity URL Previews & Batch Organization Role Lookup
  
  Updated Bot and Organization vanity URL previews to show `app.xernerx.com` and switched Organization member role checks to a single catalog fetch.
  
  ### Changed
  
  - **Bot & Organization Vanity URL Prefixes**: Updated Custom Vanity URL Slug displays in Bot General settings and Organization settings to show `app.xernerx.com/bots/...` and `app.xernerx.com/orgs/...`.
  - **Organization Member Role Lookup**: Replaced per-role `/secure/core/{id}` fetches in `OrgMembersTab` with a single `GET /secure/core` lookup.
- Updated dependencies
  - @xernerx/lib@1.23.1
  - @xernerx/providers@0.22.6
  - @xernerx/ui@0.8.7
  - @xernerx/components@0.16.1
  - @xernerx/feedback@0.5.8

## 1.5.5

### Patch Changes

- ## Bot Growth Telemetry Credentials Fix
  
  Included credentials when fetching bot growth telemetry history in the Developer Portal.
  
  ### Changed
  
  - Updated `GrowthTelemetryTab.tsx` to pass `credentials: 'include'` when querying `/secure/bots/[id]/stats`
- Updated dependencies
  - @xernerx/components@0.16.0
  - @xernerx/lib@1.23.0
  - @xernerx/providers@0.22.5
  - @xernerx/feedback@0.5.7
  - @xernerx/ui@0.8.6

## 1.5.4

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.15.5
  - @xernerx/lib@1.22.2
  - @xernerx/providers@0.22.4
  - @xernerx/styles@0.4.2
  - @xernerx/ui@0.8.5
  - @xernerx/feedback@0.5.6

## 1.5.3

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.15.4
  - @xernerx/lib@1.22.1
  - @xernerx/providers@0.22.3
  - @xernerx/feedback@0.5.5
  - @xernerx/ui@0.8.4

## 1.5.2

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.3
    - @xernerx/lib@1.22.0
    - @xernerx/providers@0.22.2
    - @xernerx/ui@0.8.3
    - @xernerx/feedback@0.5.4

## 1.5.1

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.2
    - @xernerx/lib@1.21.1
    - @xernerx/providers@0.22.1
    - @xernerx/feedback@0.5.3
    - @xernerx/ui@0.8.2

## 1.5.0

### Minor Changes

- ## Real-Time Bot Online & Offline Webhooks in Developer Portal

    Added `POST online` and `POST offline` webhook triggers, API-tier upgrade callouts, and shared-server guidance to the Bot Webhooks studio on `portal.xernerx.com`.

    ### Added
    - **`POST online` & `POST offline` Webhook Triggers**: Added real-time bot online and offline status transition triggers to the Outbound Webhooks configuration studio on `portal.xernerx.com/bots/[id]` for Developer API (`Developer Pro` and `Ultra`) subscribers.
    - **Shared Server & API Tier Guidance Callouts**: Added clear callouts explaining the Developer API tier requirement and the 1-shared-server requirement with the Xernerx Bot for live Discord Gateway presence detection.

    ### Changed
    - **Workspace Headers & Bot Studio Navigation**: Polished personal and organization workspace headers and bot studio tab layouts.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.15.1
    - @xernerx/feedback@0.5.2
    - @xernerx/lib@1.21.0
    - @xernerx/providers@0.22.0
    - @xernerx/styles@0.4.1
    - @xernerx/ui@0.8.1

## 1.4.1

### Patch Changes

- ## Unified Write / Split / Preview Markdown Editors Across Developer Portal

    Upgraded all bot and organization Markdown editors in the Developer Portal to use the shared `<Markdown />` component with side-by-side Split preview.

    ### Changed
    - **Bot Overview Split Markdown Editor (`GeneralTab`)**: Upgraded the Bot Long Description editor to the unified `@xernerx/ui` `<Markdown />` component with **Write**, side-by-side **Split**, and **Preview** modes.
    - **Bot Releases Markdown Editor & Renderer (`ReleasesTab`)**: Upgraded Bot Release Notes creation and version history rendering to use the unified `<Markdown />` component.
    - **Organization Description Split Markdown Editor (`OrgInfoTab`)**: Upgraded the Organization Description editor to use the unified `<Markdown />` component with side-by-side Split preview.

- Updated dependencies
    - @xernerx/components@0.15.0
    - @xernerx/lib@1.20.0
    - @xernerx/providers@0.21.0
    - @xernerx/styles@0.4.0
    - @xernerx/ui@0.8.0
    - @xernerx/feedback@0.5.1

## 1.4.0

### Minor Changes

- Separated Bot Releases and Slash Commands into dedicated `ReleasesTab` and `CommandsTab` management views in the Developer Portal, and refined bot and organization vanity URL slug settings.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.14.0
    - @xernerx/feedback@0.5.0
    - @xernerx/lib@1.19.0
    - @xernerx/providers@0.20.0
    - @xernerx/styles@0.3.0
    - @xernerx/ui@0.7.17

## 1.3.0

### Minor Changes

-   - **Personal Workspace Server Hub & 4-Card KPI Strip**: Added a `My Managed Servers` tab and a 4-card ecosystem summary (`My Bots`, `Managed Servers`, `Total Reach`, `Total Votes`) to `PersonalWorkspace`.
    - **Organization Bots, Servers & Members Management**: Added 1-click linking and unlinking of personal bots (`OrgBotsTab`) and managed servers (`OrgServersTab`) to organizations, plus a member search bar, role filter selector, and live member count badge in `OrgMembersTab`.
    - **Bot Growth Telemetry Time-Range Selector (`7D` / `14D` / `30D`)**: Added a range switcher to dynamically recalculate metric delta cards and chart buckets in `GrowthTelemetryTab`.
    - **Webhooks & Vanity URL Tooling**: Added `All` / `2xx OK` / `Failed` delivery filters, a live `Success Rate %` badge, and 1-click payload JSON copy in `WebhookDeliveriesCard`; added bulk event selection (`Select All` / `Clear All`) and an `X-Xernerx-Signature` HMAC-SHA256 verification snippet in `WebhooksTab`; and added 1-click Vanity URL copy/open actions in `SettingsTab`.

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.13.0
    - @xernerx/lib@1.18.0
    - @xernerx/providers@0.19.0
    - @xernerx/ui@0.7.16
    - @xernerx/feedback@0.4.11

## 1.2.11

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.17.0
    - @xernerx/components@0.12.7
    - @xernerx/styles@0.2.2
    - @xernerx/providers@0.18.5
    - @xernerx/feedback@0.4.10
    - @xernerx/ui@0.7.15

## 1.2.10

### Patch Changes

- seo

## 1.2.9

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.16.6
    - @xernerx/components@0.12.6
    - @xernerx/providers@0.18.4
    - @xernerx/feedback@0.4.9
    - @xernerx/ui@0.7.14

## 1.2.8

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.16.5
    - @xernerx/components@0.12.5
    - @xernerx/providers@0.18.3
    - @xernerx/feedback@0.4.8
    - @xernerx/ui@0.7.13

## 1.2.7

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

## 1.2.6

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.12.3
    - @xernerx/lib@1.16.3
    - @xernerx/providers@0.18.1
    - @xernerx/feedback@0.4.6
    - @xernerx/ui@0.7.11

## 1.2.5

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.12.2

## 1.2.4

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.12.1

## 1.2.3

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

## 1.2.2

### Patch Changes

- Fixed a push error
- Updated dependencies
    - @xernerx/components@0.11.1
    - @xernerx/feedback@0.4.4
    - @xernerx/lib@1.16.1
    - @xernerx/providers@0.17.1
    - @xernerx/styles@0.1.17
    - @xernerx/ui@0.7.9

## 1.2.1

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

## 1.2.0

### Minor Changes

- ### Comprehensive Suite Update — Admin Bots & Servers Management, Portal Webhook Signing Secrets, Store Promo Codes, Staff Subscription 1,000 CDN Slots Fix, API Playground & Hosting Console Upgrades

    #### 1. Admin Portal (`apps/admin` — `minor`)
    - **Dedicated Bots & Servers Management Views (`Bots.tsx`, `BotCard.tsx`, `EditBotModal.tsx`, `Servers.tsx`, `ServerCard.tsx`, `EditServerModal.tsx`)**:
        - Added full administrative management tabs for **Bots** and **Servers** matching the **Users** management experience.
        - Added search by name, Discord snowflake ID, owner ID, or vanity slug; status filters (`All`, `Verified`, `Public`, `Private`, plus `Bot Installed` on Servers); and multi-metric sorting (`A - Z`, `Z - A`, `Servers` / `Members`, `Votes`).
        - Added `EditBotModal` and `EditServerModal` to inspect/override `verified`, `vanityUnlocked`, `vanitySlug`, `privacy`, `organizationId`, `coOwners`, `description`, or permanently delete a listing with confirmation and audit logging.
    - **Unified Single-Keyword Notation**:
        - Standardized all entity and management labels across `apps/admin`, `HomeOverview.tsx`, `buildHomeOverviewCards.ts`, and `@xernerx/lib` permissions to concise single-keyword notation (`Users`, `Bots`, `Servers`, `Roles`, `Tokens`, `Store`, `Settings`, `Translations`).
    - **Scroll-Container Aware Infinite Scroll (`useInfiniteScroll.ts`)**:
        - Replaced premature `IntersectionObserver` triggers with `useInfiniteScroll`, which listens directly to `#main-scroll-container` scroll and wheel events and only loads the next page when the user scrolls within `16px` of the bottom (`scrollTop > 0`).
    - **Audit Logs (`AuditLogs.tsx`)**:
        - Added `Bot` (`bot.update`, `bot.delete`) and `Server` (`server.update`, `server.delete`) category filters, icons, and color badges.
    - **Store Coupons & Promo Links (`StoreManagement.tsx`)**:
        - Added 1-click **Copy Promo Link** (`https://store.xernerx.com/?promo=CODE`) and visual redemptions progress bars to coupon rows.
    - **Support Tickets & Checklists (`SupportTicketsTab.tsx`, `SupportConfigTabs.tsx`)**:
        - Added **Export CSV** and **Export JSON** actions plus bot-name search matching to Support Tickets.
        - Added unsaved-changes reminder toast (`useToast().remind`) with `Ctrl + S` save and `<Confirm variant="danger" />` reset protection when editing troubleshooting checklists.

    #### 2. Developer Portal (`apps/portal` — `minor`)
    - **End-to-End Webhook Signing Secrets (`WebhooksTab.tsx`)**:
        - Added a **Signing Secret** (`whsec_...`) field to every webhook card with **Reveal / Hide** (`Eye` / `EyeOff`), **Roll Secret** (`generateWebhookSecret()` generating a 32-hex cryptographic secret), and **Copy Secret** controls.
        - Automatically pre-populates a fresh `whsec_...` signing secret when adding a new webhook and passes unsaved secrets directly to `POST /secure/bots/[id]/hooks/test` during live **Test Ping** checks.

    #### 3. Core Backend Gateway (`apps/api` — `minor`)
    - **Webhook Signing Secrets & HMAC-SHA256 Dispatch (`hooks/route.ts`, `hooks/test/route.ts`, `webhookDispatcher.ts`)**:
        - Preserved per-webhook `secret` across `PUT / PATCH /secure/bots/[id]/hooks` syncs.
        - Updated `dispatchBotWebhook` to sign outgoing webhook payloads (`X-Xernerx-Signature: sha256=<hmac>`) using the webhook's configured `secret` (resolving saved secrets from MongoDB automatically on vote, review, and release events, or using the request `secret` on test pings).
    - **Admin Bots & Servers Endpoints (`secure/bots/route.ts`, `secure/bots/[id]/profile/route.ts`, `secure/guilds/route.ts`, `secure/guilds/[id]/route.ts`)**:
        - Added paginated `?admin=true` directory queries with search, privacy/verified/connected filters, and multi-metric sorting (`az`, `za`, `servers`/`members`, `votes`).
        - Allowed staff with `bots` / `servers` permissions to toggle `verified` and `vanityUnlocked` overrides and recorded immutable `AuditLog` entries (`bot.update`, `bot.delete`, `server.update`, `server.delete`).
    - **Staff Infinite Subscription Synchronization (`secure/users/[id]/route.ts`, `secure/store/[id]/product/route.ts`, `secure/store/[id]/cancel/route.ts`, `vanityUnlock.ts`)**:
        - Synchronized `staffSubscription` on `models.users.User` with `staff_infinite_sub` in `models.users.Subscription` so toggling Staff Subscription in Admin immediately grants all premium perks, vanity unlocks, and billing status across the suite.
    - **Public Promo Code Validation & Checkout (`secure/store/coupons/route.ts`, `secure/store/checkout/route.ts`)**:
        - Added public `GET /secure/store/coupons?code=CODE` validation (checking active state, expiration, and max redemptions) and applied validated coupons to Stripe Checkout sessions.

    #### 4. Media CDN (`apps/cdn` — `patch`)
    - **Staff & Subscriber `1,000` Base CDN Slots Fix (`media/route.ts`, `upload/[id]/route.ts`)**:
        - Updated `/media` and `/upload/[id]` to check `userDoc?.staffSubscription`, `user?.staffSubscription`, `canManage`, and active `models.users.Subscription` records so staff members and subscribers reliably receive `1,000` base CDN slots (+ credit store slot upgrades).

    #### 5. Web Store (`apps/store` — `minor`)
    - **Interactive Promo Code Bar & Live Discount Previews (`page.tsx`, `DynamicCategoryView.tsx`, `DynamicFeaturedCard.tsx`, `DynamicItemCard.tsx`)**:
        - Added a glassmorphic promo code bar on `store.xernerx.com` with live validation, active discount badge (`-X%` or `-€X`), strikethrough original pricing across all product cards, automatic `?promo=CODE` / `?code=CODE` URL parameter application, and `sessionStorage` persistence across login redirects.
        - Updated active subscription detection to honor `user.staffSubscription` and `user.subscriptions`.

    #### 6. Developer Documentation (`apps/docs` — `minor`)
    - **Interactive API Playground Enhancements (`ApiPlayground.tsx`)**:
        - Added 1-click **Copy `cURL`** and **Copy `fetch()`** snippet buttons, JSON request body **Format JSON** and context-aware **Sample** payload generator, live JSON syntax validation badge, and a **Recent Requests** bar (`last 8` calls).

    #### 7. Server Hosting Console (`apps/hosting` — `minor`)
    - **Node Search, Status Filters & SSH Command Presets (`HostingConsole.tsx`, `HostingNodeConfigModal.tsx`, `HostingSshModal.tsx`)**:
        - Extracted `HostingNodeConfigModal.tsx` to keep all files strictly under the 500-line cap.
        - Added node search (`Ctrl + K`), status filter pills (`All`, `Online`, `Degraded`, `Offline`), and 1-click SSH command presets (`docker ps`, `df -h & free -m`, `uptime & load`, `easypanel logs`, `docker stats --no-stream`).

    #### 8. Shared Libraries & Discord App Service (`@xernerx/lib`, `@xernerx/app`, `account`, `app`, `info`)
    - **`@xernerx/lib` (`minor`)**: Added `bots` and `servers` permissions to `permissions.ts`, added `staffSubscription` and `stripeCustomerId` to `Profile.ts` (`User` schema), added `secret` to `Hook.ts` (`Hook` schema), added all new localization keys in `en-GB.json`, pruned modified keys from non-`en-GB` locales, and regenerated `i18n.config.ts`.
    - **`@xernerx/app` (`minor`)**: Upgraded Discord support ticket transcripts (`supportTickets.ts`) with detailed header metadata, per-participant message counts, embed/reaction/attachment logs, and rich closure summary embeds.
    - **`account` (`patch`)**: Updated `Tokens.tsx` to recognize `user.staffSubscription` and `user.subscriptions` for elevated token controls.
    - **`app` (`patch`)**: Updated `LevelRolesSection.tsx` in the Virtue dashboard to sort level roles ascending by level and automatically reassign duplicate roles with a toast notification.
    - **`info` (`patch`)**: Updated FAQ documentation for Bot Webhook Signing Secrets, Store Promo Codes, Media CDN `1,000`-slot quotas, and Admin Portal features.

### Patch Changes

- Updated dependencies
    - @xernerx/lib@1.15.0
    - @xernerx/components@0.10.1
    - @xernerx/providers@0.16.1
    - @xernerx/feedback@0.4.2
    - @xernerx/ui@0.7.7

## 1.1.0

### Minor Changes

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

### Patch Changes

- Updated dependencies
    - @xernerx/components@0.10.0
    - @xernerx/lib@1.14.0
    - @xernerx/providers@0.16.0
    - @xernerx/styles@0.1.16
    - @xernerx/feedback@0.4.1
    - @xernerx/ui@0.7.6

## 1.0.0

### Major Changes

- **Dedicated Developer & Organization Portal (`portal.xernerx.com`, port `4009`):** Extracted `/portal` and `/portal/bots/[id]` from `apps/app` into a standalone Next.js application (`apps/portal`) for long-term scalability, native sidebar navigation, and dedicated creator/developer tooling.
