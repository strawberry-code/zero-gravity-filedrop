# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.1] - 2025-12-16

### Added

- Color customization props: `accentColor`, `borderColor`, `textColor`, `particleColors`
- `style` prop for inline style customization
- `ref` forwarding support via `forwardRef`
- Drag event callbacks: `onDragStart`, `onDragEnd`
- File validation: `maxFiles`, `maxSize` props with `onError` callback
- Accessibility: `aria-label`, `aria-describedby` props, `role="button"`, keyboard navigation (Enter/Space)
- New exported types: `DropzoneError`, `DropzoneErrorCode`

### Changed

- Reduced particle sizes for a more refined effect (0.4-1.9px)
- Particle trail now drawn as a smooth gradient ray instead of discrete dots
- Optimized npm package size from 123KB to 44KB by excluding source maps

### Removed

- Removed confetti effect and `canvas-confetti` dependency (use `zeroGravityEffect` instead)
- Switched from pnpm to bun as package manager
- Removed demo folders and internal docs from repository

## [0.1.0] - 2025-12-16

### Added

- `AnimatedDropzone` component with visual effects during drag & drop
- Zero gravity effect: colored particles float around cursor during drag
- Implosion effect: on file release, particles converge with colored trail
- Variable particle speed based on size (smaller = faster, larger = slower)
- `ZeroGravityParticles` canvas-based component for particle rendering
- `ShineBorder` component for animated glowing border
- Glow and star effects during drag
- Icon animation (Upload/Download) with rotation
- Configurable props: `idleText`, `activeText`, `subtitle`, `zeroGravityEffect`
- Demo app with hot reload for development

[Unreleased]: https://github.com/strawberry-code/zero-gravity-filedrop/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/strawberry-code/zero-gravity-filedrop/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/strawberry-code/zero-gravity-filedrop/releases/tag/v0.1.0
