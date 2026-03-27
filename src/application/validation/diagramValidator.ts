import type { DiagramDocument } from "../../domain/models/diagram";
import { evaluateFamilyRules, type DiagramWarning } from "../../domain/services/umlRules";

export interface DiagramValidationResult {
  warnings: DiagramWarning[];
}

export const validateDiagram = (document: DiagramDocument | null): DiagramValidationResult => {
  if (!document) {
    return { warnings: [] };
  }

  return {
    warnings: evaluateFamilyRules(document),
  };
};
