/**
 * Minimal core implementation with DI and graceful degradation.
 */

export interface CoreDependencies {
  PropertiesService?: GoogleAppsScript.Properties.PropertiesService;
  console?: Console;
}

export interface CoreApi {
  initialise(config?: Record<string, unknown>): boolean;
  info(message: string, context?: Record<string, unknown>): void;
  getConfig(): Record<string, unknown>;
}

export function createCore(deps?: CoreDependencies): CoreApi {
  const d: CoreDependencies = {
    PropertiesService: typeof PropertiesService !== 'undefined' ? PropertiesService : undefined,
    console,
    ...(deps || {})
  };

  let config: Record<string, unknown> = {};

  return {
    initialise(c?: Record<string, unknown>) {
      try {
        // Load script properties as baseline
        const props = d.PropertiesService?.getScriptProperties();
        const spCfg = props ? props.getProperty('lib_config') : undefined;
        config = { ...(spCfg ? JSON.parse(spCfg) : {}), ...(c || {}) };
        d.console?.info?.('Initialised', config);
        return true;
      } catch (e) {
        d.console?.error?.('Initialisation failed', e);
        return false;
      }
    },
    info(message: string, context?: Record<string, unknown>) {
      try {
        const ctx = context ? ` | ${JSON.stringify(context)}` : '';
        d.console?.log?.(`[INFO] ${message}${ctx}`);
      } catch { /* noop */ }
    },
    getConfig() { return { ...config }; }
  };
}

