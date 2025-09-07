# WARP.md

This file provides guidance to WARP (warp.dev) when working with this template.

Commands
- npm install / npm ci
- npm run validate  # typecheck + lint + spell + test
- npm run build     # dist/LibraryBundle.js

Architecture
- src/core.ts     — core logic with DI
- src/index.ts    — facade; exposes createLibrary, quickSetup, initializeGlobal, version
- scripts/build.js — tsc build, post-process, version injection, bundle
- tests/setup.ts  — GAS mocks

CI
- Formatting, lint, spell, typecheck, tests, build
- Bundle validation: no export statements, no 'use strict'
- Version injection check in build script

Gotchas
- GAS runtime has no modules — always deploy single-file bundle
- If no external IDs configured, library should run in console-only mode gracefully

