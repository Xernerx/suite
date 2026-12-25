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
  
  Configured scoped pnpm workspace installation for Xernerx Panel deployments so Vercel builds only install `panel` and its direct workspace dependencies.
  
  ### Changed
  
  - **Vercel Deployment Configuration (`apps/panel/vercel.json`)**: Added `"installCommand": "pnpm install --filter panel..."` to prevent unrelated workspace packages from being installed during Xernerx Panel deployments.
- Updated dependencies
  - @xernerx/components@0.22.0
  - @xernerx/lib@1.32.0
  - @xernerx/providers@0.26.1
  - @xernerx/ui@0.11.1
  - @xernerx/feedback@0.7.6

## 0.2.0

### Minor Changes

- ## Staff Multi-Server Docker Control Plane
  
  Introduce the internal staff Docker control plane for managing server nodes, GitHub repository deployments, and persistent container volumes.
  
  ### Added
  
  - **Projects, Containers & GitHub Integration**: Manage multi-node Docker containers, live logs, file trees, persistent host/volume mounts, SSH keys, and authenticated GitHub repository deployments.

### Patch Changes

- Updated dependencies
  - @xernerx/components@0.21.0
  - @xernerx/lib@1.31.0
  - @xernerx/providers@0.26.0
  - @xernerx/ui@0.11.0
  - @xernerx/feedback@0.7.5

# panel
