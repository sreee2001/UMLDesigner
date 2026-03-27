import type { Edge, Node, Viewport } from "@xyflow/react";

export const DIAGRAM_CATEGORIES = ["uml", "workflow", "architecture"] as const;
export type DiagramCategory = (typeof DIAGRAM_CATEGORIES)[number];
export const DIAGRAM_FAMILIES = [
  "class",
  "sequence",
  "activity",
  "state",
  "usecase",
  "component",
  "deployment",
  "workflow",
] as const;
export type DiagramFamily = (typeof DIAGRAM_FAMILIES)[number];

export const CONNECTOR_TYPES = [
  "association",
  "aggregation",
  "composition",
  "inheritance",
  "dependency",
  "messageSync",
  "messageAsync",
  "transition",
  "include",
  "extend",
  "workflowFlow",
  "deploymentLink",
] as const;
export type ConnectorType = (typeof CONNECTOR_TYPES)[number];

export interface DiagramNodeData extends Record<string, unknown> {
  title: string;
  details: string;
  stereotype: string;
  elementType: string;
}

export interface DiagramEdgeData extends Record<string, unknown> {
  connectorType: ConnectorType;
  label: string;
}

export interface DiagramDocument {
  id: string;
  name: string;
  category: DiagramCategory;
  family: DiagramFamily;
  createdAtUtc: string;
  updatedAtUtc: string;
  lastOpenedAtUtc?: string;
  nodes: Node<DiagramNodeData>[];
  edges: Edge<DiagramEdgeData>[];
  viewport: Viewport;
}

export interface DiagramTemplate {
  id: string;
  name: string;
  category: DiagramCategory;
  family: DiagramFamily;
  seedNodes: Array<Pick<Node<DiagramNodeData>, "position" | "data">>;
  seedEdges: Array<
    Pick<Edge<DiagramEdgeData>, "source" | "target"> & {
      label?: string;
      connectorType: ConnectorType;
    }
  >;
}

export interface DiagramAppState {
  documents: DiagramDocument[];
  currentDocumentId: string | null;
}
