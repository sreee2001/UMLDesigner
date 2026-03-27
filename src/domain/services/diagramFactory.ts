import { type Edge, type Node } from "@xyflow/react";
import { APP_CONFIG } from "../../config/constants";
import type {
  DiagramDocument,
  DiagramTemplate,
  DiagramNodeData,
  ConnectorType,
  DiagramEdgeData,
} from "../models/diagram";
import { getEdgeVisuals } from "../../presentation/utils/edgeVisuals";
import { getNodeDimensionsForElementType } from "./nodeDimensions";

const createUtcTimestamp = (): string => new Date().toISOString();

const createIdentifier = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

const toNode = (
  diagramId: string,
  index: number,
  seed: Pick<Node<DiagramNodeData>, "position" | "data">,
): Node<DiagramNodeData> => {
  const { width, height } = getNodeDimensionsForElementType(seed.data.elementType);
  return {
    id: `${diagramId}-node-${index + 1}`,
    type: "umlNode",
    position: seed.position,
    data: seed.data,
    width,
    height,
  };
};

const toEdge = (
  diagramId: string,
  index: number,
  source: string,
  target: string,
  label: Edge["label"],
  connectorType: ConnectorType,
): Edge<DiagramEdgeData> => ({
  id: `${diagramId}-edge-${index + 1}`,
  source,
  target,
  ...getEdgeVisuals(connectorType, typeof label === "string" ? label : ""),
});

export const createDiagram = (
  name: string,
  category: DiagramDocument["category"],
  template?: DiagramTemplate,
): DiagramDocument => {
  const diagramId = createIdentifier();
  const timestamp = createUtcTimestamp();
  const seedNodes = template?.seedNodes ?? [];
  const seedEdges = template?.seedEdges ?? [];
  const nodes = seedNodes.map((seed, index) => toNode(diagramId, index, seed));
  const nodeIdentifierLookup = new Map<string, string>(
    nodes.map((node, index) => [`placeholder-${index + 1}`, node.id]),
  );

  return {
    id: diagramId,
    name,
    category,
    family: template?.family ?? (category === "workflow" ? "workflow" : "class"),
    createdAtUtc: timestamp,
    updatedAtUtc: timestamp,
    lastOpenedAtUtc: timestamp,
    nodes,
    edges: seedEdges.map((seed, index) =>
      toEdge(
        diagramId,
        index,
        nodeIdentifierLookup.get(seed.source) ?? seed.source,
        nodeIdentifierLookup.get(seed.target) ?? seed.target,
        seed.label ?? "",
        seed.connectorType,
      ),
    ),
    viewport: {
      x: 0,
      y: 0,
      zoom: APP_CONFIG.diagram.defaultZoom,
    },
  };
};

export const touchDiagram = (document: DiagramDocument): DiagramDocument => ({
  ...document,
  updatedAtUtc: createUtcTimestamp(),
});

export const markDiagramOpened = (
  document: DiagramDocument,
): DiagramDocument => ({
  ...document,
  lastOpenedAtUtc: createUtcTimestamp(),
});

export const withEdgeType = (
  document: DiagramDocument,
  edgeId: string,
  connectorType: ConnectorType,
): DiagramDocument =>
  touchDiagram({
    ...document,
    edges: document.edges.map((edge) =>
      edge.id === edgeId
        ? {
            ...edge,
            data: {
              ...(edge.data ?? { label: "", connectorType }),
              connectorType,
            },
          }
        : edge,
    ),
  });
