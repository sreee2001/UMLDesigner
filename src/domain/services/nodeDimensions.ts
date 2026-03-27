import { APP_CONFIG } from "../../config/constants";

const { defaultNodeWidth, defaultNodeHeight } = APP_CONFIG.diagram;

/** Pixel size of the rendered frame for React Flow (handles sit on this box). */
export const getNodeDimensionsForElementType = (
  elementType: string | undefined,
): { width: number; height: number } => {
  switch (elementType) {
    case "actor":
      return { width: 120, height: 118 };
    case "lifeline":
      return { width: 140, height: 200 };
    case "activation":
      return { width: 28, height: 120 };
    default:
      return { width: defaultNodeWidth, height: defaultNodeHeight };
  }
};

/** True when a node still has the generic factory size but should use sequence-specific bounds. */
export const shouldUpgradeSequenceNodeDimensions = (
  elementType: string | undefined,
  _width: number | undefined,
  _height: number | undefined,
): boolean => {
  void _width;
  void _height;
  return elementType === "actor" || elementType === "lifeline" || elementType === "activation";
};
