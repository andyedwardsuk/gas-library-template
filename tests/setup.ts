// Test setup: mock console and minimal GAS services
const mockConsole = { ...console, log: jest.fn(), warn: jest.fn(), error: jest.fn(), info: jest.fn(), debug: jest.fn() };
(global as any).console = mockConsole;

(global as any).PropertiesService = {
  getScriptProperties: jest.fn(() => ({
    getProperty: jest.fn(),
    setProperty: jest.fn()
  }))
} as any;

