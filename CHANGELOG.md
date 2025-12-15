# Changelog

Tutte le modifiche rilevanti a questo progetto saranno documentate in questo file.

Il formato è basato su [Keep a Changelog](https://keepachangelog.com/it/1.1.0/),
e questo progetto aderisce a [Semantic Versioning](https://semver.org/lang/it/).

## [Unreleased]

### Changed

- Ridotte dimensioni particelle per effetto più raffinato (0.4-1.9px)
- Scia particelle ora disegnata come raggio fluido con gradiente invece di palline discrete

## [0.1.0] - 2025-12-16

### Added

- Componente `AnimatedDropzone` con effetti visivi durante il drag & drop
- Effetto zero gravity: particelle colorate fluttuano intorno al cursore durante il drag
- Effetto implosione: al rilascio del file le particelle convergono con scia colorata
- Particelle con velocità variabile in base alla dimensione (piccole = veloci, grandi = lente)
- Componente `ZeroGravityParticles` basato su canvas per rendering particelle
- Componente `ShineBorder` per bordo animato luminoso
- Effetti glow e stelle durante il drag
- Animazione icona (Upload/Download) con rotazione
- Supporto confetti legacy (deprecato, usare `zeroGravityEffect`)
- Props configurabili: `idleText`, `activeText`, `subtitle`, `zeroGravityEffect`
- Demo app con hot reload per sviluppo

[Unreleased]: https://github.com/strawberry-code/zero-gravity-filedrop/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/strawberry-code/zero-gravity-filedrop/releases/tag/v0.1.0
