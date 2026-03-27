import type { Edge } from "@xyflow/react";
import type { DiagramEdgeData } from "../../domain/models/diagram";

const EDGE_LANE_SPACING = 26;
const BASE_STROKE_WIDTH = 1.8;

const normalizeEdgeKey = (edge: Edge<DiagramEdgeData>): string => {
  const left = edge.source < edge.target ? edge.source : edge.target;
  const right = edge.source < edge.target ? edge.target : edge.source;
  return `${left}::${right}`;
};

export const applyEdgePresentationLayout = (
  edges: Edge<DiagramEdgeData>[],
): Edge<DiagramEdgeData>[] => {
  const grouped = new Map<string, Edge<DiagramEdgeData>[]>();

  edges.forEach((edge) => {
    const key = normalizeEdgeKey(edge);
    const list = grouped.get(key) ?? [];
    list.push(edge);
    grouped.set(key, list);
  });

  return edges.map((edge) => {
    const siblings = grouped.get(normalizeEdgeKey(edge)) ?? [edge];
    const index = siblings.findIndex((candidate) => candidate.id === edge.id);
    const centeredLane = index - (siblings.length - 1) / 2;
    const offset = centeredLane * EDGE_LANE_SPACING;

    return {
      ...edge,
      type: "umlEdge",
      pathOptions: {
        offset,
        borderRadius: 12,
      },
      style: {
        strokeWidth: BASE_STROKE_WIDTH,
        ...(edge.style ?? {}),
      },
      labelStyle: {
        fontWeight: 600,
        ...(edge.labelStyle ?? {}),
      },
    };
  });
};
