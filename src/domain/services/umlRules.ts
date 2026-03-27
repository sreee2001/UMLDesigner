import type { DiagramDocument } from "../models/diagram";

export interface DiagramWarning {
  id: string;
  severity: "warning";
  message: string;
  nodeId?: string;
  edgeId?: string;
}

const hasElementType = (document: DiagramDocument, elementType: string): boolean =>
  document.nodes.some((node) => node.data.elementType === elementType);
const countElementType = (document: DiagramDocument, elementType: string): number =>
  document.nodes.filter((node) => node.data.elementType === elementType).length;

export const evaluateFamilyRules = (document: DiagramDocument): DiagramWarning[] => {
  const warnings: DiagramWarning[] = [];

  if (document.nodes.length === 0) {
    warnings.push({
      id: `${document.id}-no-nodes`,
      severity: "warning",
      message: "Diagram has no elements. Add at least one node.",
    });
  }

  if (document.edges.length === 0) {
    warnings.push({
      id: `${document.id}-no-edges`,
      severity: "warning",
      message: "No connectors defined yet. Add at least one relationship.",
    });
  }

  if (document.family === "activity" || document.family === "workflow") {
    if (!hasElementType(document, "start")) {
      warnings.push({
        id: `${document.id}-missing-start`,
        severity: "warning",
        message: "Start node is missing.",
      });
    }
    if (!hasElementType(document, "end")) {
      warnings.push({
        id: `${document.id}-missing-end`,
        severity: "warning",
        message: "End node is missing.",
      });
    }
  }

  if (document.family === "sequence") {
    if (countElementType(document, "actor") === 0) {
      warnings.push({
        id: `${document.id}-missing-actor`,
        severity: "warning",
        message: "Sequence diagram should contain at least one actor.",
      });
    }
    if (countElementType(document, "lifeline") < 2) {
      warnings.push({
        id: `${document.id}-few-lifelines`,
        severity: "warning",
        message: "Sequence diagram works best with at least two lifelines.",
      });
    }
  }

  if (document.family === "class") {
    if (countElementType(document, "class") + countElementType(document, "interface") < 2) {
      warnings.push({
        id: `${document.id}-few-classifiers`,
        severity: "warning",
        message: "Class diagram should contain at least two classifiers.",
      });
    }
  }

  if (document.family === "usecase") {
    if (!hasElementType(document, "actor")) {
      warnings.push({
        id: `${document.id}-usecase-actor`,
        severity: "warning",
        message: "Use case diagram should include at least one actor.",
      });
    }
    if (!hasElementType(document, "usecase")) {
      warnings.push({
        id: `${document.id}-usecase-node`,
        severity: "warning",
        message: "Use case diagram should include at least one use case node.",
      });
    }
  }

  if (document.family === "deployment") {
    if (!hasElementType(document, "node")) {
      warnings.push({
        id: `${document.id}-deployment-node`,
        severity: "warning",
        message: "Deployment diagram should include at least one runtime node.",
      });
    }
    if (!hasElementType(document, "artifact")) {
      warnings.push({
        id: `${document.id}-deployment-artifact`,
        severity: "warning",
        message: "Consider adding artifacts to show deployable units.",
      });
    }
  }

  if (document.family === "state") {
    if (!hasElementType(document, "initial")) {
      warnings.push({
        id: `${document.id}-state-initial`,
        severity: "warning",
        message: "State diagram should start with an initial pseudo-state.",
      });
    }
    if (!hasElementType(document, "final")) {
      warnings.push({
        id: `${document.id}-state-final`,
        severity: "warning",
        message: "State diagram should include a final state.",
      });
    }
  }

  if (document.edges.length > 0) {
    const unlabeledEdges = document.edges.filter(
      (edge) => ((edge.data?.label as string | undefined) ?? "").trim().length === 0,
    );
    if (unlabeledEdges.length > 0) {
      warnings.push({
        id: `${document.id}-unlabeled-edges`,
        severity: "warning",
        message: `${unlabeledEdges.length} connector(s) have no label.`,
      });
    }
  }

  return warnings;
};
