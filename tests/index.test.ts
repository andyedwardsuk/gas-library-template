// Inject version for tests so src/index.ts picks it up
// eslint-disable-next-line @typescript-eslint/no-var-requires
const pkg = require('../package.json');
(globalThis as any).__LIB_VERSION__ = pkg.version;

// Mock createCore before importing index
const mockCreateCore = jest.fn(() => ({ initialise: jest.fn(), info: jest.fn() }));
(global as any).createCore = mockCreateCore;

import '../src/index';

describe('Template Library', () => {
  beforeEach(() => mockCreateCore.mockClear());

  test('exports globals', () => {
    expect((globalThis as any).createLibrary).toBeDefined();
    expect((globalThis as any).quickSetup).toBeDefined();
    expect((globalThis as any).initializeGlobal).toBeDefined();
  });

  test('version is injected', () => {
    expect((globalThis as any).version).toBe(pkg.version);
  });
});

