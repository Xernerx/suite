<!-- @format -->

## 0.2.2

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.22.1
  - @xernerx/lib@1.33.0
  - @xernerx/providers@0.26.2
  - @xernerx/feedback@0.7.7
  - @xernerx/ui@0.11.2

## 0.2.1

### Patch Changes

- ## Scoped Vercel Deployment Installs
  
  Configured scoped pnpm workspace installation for Xernerx Translate deployments so Vercel builds only install `translate` and its direct workspace dependencies.
  
  ### Changed
  
  - **Vercel Deployment Configuration (`apps/translate/vercel.json`)**: Added `"installCommand": "pnpm install --filter translate..."` to prevent unrelated workspace packages from being installed during Xernerx Translate deployments.
- Updated dependencies
  - @xernerx/components@0.22.0
  - @xernerx/lib@1.32.0
  - @xernerx/providers@0.26.1
  - @xernerx/ui@0.11.1
  - @xernerx/feedback@0.7.6

## 0.2.0

### Minor Changes

- ## Xernerx Translate Workspace & 200+ Language Neural Engine
  
  Launch the Xernerx Translate web workspace with instant keyless translations, Premium tier perks, and persistent language preferences.
  
  ### Added
  
  - **200+ Language Neural Workspace**: Translate text instantly across more than 200 languages with automatic language detection, searchable language pickers, swap controls, and one-click clipboard copy.
  - **Free & Premium Translation Tiers**: Enjoy keyless Free translations up to 2,500 characters logged out, or unlock 25,000-character translations, alternative phrasings, and HTML tag preservation automatically with any active Xernerx Premium subscription.
  - **Recent Language Memory**: Automatically restores your latest source and target languages and pins your 5 most recently used languages to the top of the language selector.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.21.0
  - @xernerx/lib@1.31.0
  - @xernerx/providers@0.26.0
  - @xernerx/ui@0.11.0
  - @xernerx/feedback@0.7.5

# translate
