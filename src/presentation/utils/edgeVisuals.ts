import { MarkerType, type Edge } from "@xyflow/react";
import type { ConnectorType, DiagramEdgeData } from "../../domain/models/diagram";

export const getEdgeVisuals = (
  connectorType: ConnectorType,
  label: string,
): Partial<Edge<DiagramEdgeData>> => {
  const strokeColor = "#cbd5e1";
  const strokeWidth = 2;
  const arrowOpen = { type: MarkerType.Arrow, width: 18, height: 18, color: strokeColor } as const;
  const arrowClosed = {
    type: MarkerType.ArrowClosed,
    width: 18,
    height: 18,
    color: strokeColor,
  } as const;

  const common = {
    label,
    data: {
      connectorType,
      label,
    },
    style: {
      stroke: strokeColor,
      strokeWidth,
    },
  };

  switch (connectorType) {
    case "association":
      // UML association is a plain line (no arrow head).
      return {
        ...common,
      };
    case "inheritance":
      return {
        ...common,
        markerEnd: arrowOpen,
      };
    case "dependency":
    case "include":
    case "extend":
      return {
        ...common,
        markerEnd: arrowOpen,
        style: { ...(common.style ?? {}), strokeDasharray: "6 4" },
      };
    case "deploymentLink":
      return {
        ...common,
        markerEnd: arrowClosed,
      };
    case "messageAsync":
      return {
        ...common,
        markerEnd: arrowOpen,
      };
    case "messageSync":
      return {
        ...common,
        markerEnd: arrowClosed,
      };
    case "workflowFlow":
    case "transition":
      return {
        ...common,
        markerEnd: arrowClosed,
      };
    case "aggregation":
      return {
        ...common,
        // Approximated: keep plain line and prefix label with diamond.
        label: `◇ ${label}`,
      };
    case "composition":
      return {
        ...common,
        // Approximated: keep plain line and prefix label with filled diamond.
        label: `◆ ${label}`,
      };
    default:
      return {
        ...common,
      };
  }
};
