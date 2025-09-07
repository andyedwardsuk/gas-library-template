// src/index.ts façade — exposes globals and reads version injected at build time
// @ts-nocheck

declare function createCore(deps?: any): any;

function createLibrary(deps?: any): any {
  return createCore(deps);
}

function quickSetup(config?: any): any {
  const lib = createCore();
  lib.initialise?.(config);
  return lib;
}

function initializeGlobal(config?: any): any {
  const lib = createCore();
  lib.initialise?.({ ...(config || {}), forceReplaceGlobal: true });
  return lib;
}

// Build-time version injection fallback
const injectedVersion = (globalThis as any).__LIB_VERSION__;
const version = typeof injectedVersion === 'string' ? injectedVersion : '0.0.0-DEV';

(globalThis as any).createLibrary = createLibrary;
(globalThis as any).quickSetup = quickSetup;
(globalThis as any).initializeGlobal = initializeGlobal;
(globalThis as any).version = version;

