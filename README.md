# GAS Library Template (TypeScript + Jest)

This is a minimal template for building Google Apps Script libraries with TypeScript and Jest, producing a single-file bundle for deployment.

Quick Start
- npm install
- npm run validate  # typecheck + lint + spell + tests
- npm run build     # creates dist/LibraryBundle.js

Use in GAS (as Library)
1. In Apps Script, open Libraries > Add a library
2. Paste your published Script ID (once you publish this library)
3. Set Identifier (alias), for example: MyLib
4. In your code:
```javascript
function SanityCheck() {
  const lib = MyLib.quickSetup();
  lib.info?.('Template library is working');
}
```

Versioning
- The bundle injects the package version at build time via __LIB_VERSION__
- The index facade exposes it as global version for easy verification

Notes
- Tests mock minimal GAS services (PropertiesService, console)
- CI validates no export statements or 'use strict' in the GAS bundle

