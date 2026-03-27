export const APP_CONFIG = {
  applicationName: "UML Designer",
  features: {
    authEnabled: false,
  },
  storage: {
    databaseName: "uml-designer-db",
    storeName: "application-state",
    stateKey: "uml-designer-state",
    version: 1,
  },
  tutorial: {
    localStorageKey: "uml-designer-tutorial-dismissed",
  },
  diagram: {
    defaultZoom: 1,
    fitViewPadding: 0.2,
    defaultCanvasPosition: { x: 150, y: 120 },
    defaultNodeWidth: 220,
    defaultNodeHeight: 80,
  },
  file: {
    extension: ".uml.json",
    mimeType: "application/json",
  },
} as const;

export const UI_LIMITS = {
  maxDiagramNameLength: 64,
  minDiagramNameLength: 2,
} as const;
