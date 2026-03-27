import { z } from "zod";
import type { DiagramDocument } from "../../domain/models/diagram";
import { APP_CONFIG } from "../../config/constants";

const positionSchema = z.object({
  x: z.number(),
  y: z.number(),
});

const viewportSchema = z.object({
  x: z.number(),
  y: z.number(),
  zoom: z.number(),
});

const diagramSchema: z.ZodType<DiagramDocument> = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(["uml", "workflow", "architecture"]),
  family: z.enum([
    "class",
    "sequence",
    "activity",
    "state",
    "usecase",
    "component",
    "deployment",
    "workflow",
  ]),
  createdAtUtc: z.string(),
  updatedAtUtc: z.string(),
  nodes: z.array(
    z.object({
      id: z.string(),
      type: z.string().optional(),
      position: positionSchema,
      data: z.object({
        title: z.string(),
        details: z.string(),
        stereotype: z.string(),
        elementType: z.string(),
      }),
      width: z.number().optional(),
      height: z.number().optional(),
    }),
  ),
  edges: z.array(
    z.object({
      id: z.string(),
      source: z.string(),
      target: z.string(),
      label: z.string().optional(),
      data: z
        .object({
          connectorType: z.enum([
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
          ]),
          label: z.string(),
        })
        .optional(),
    }),
  ),
  viewport: viewportSchema,
});

export const downloadDiagramJson = (diagram: DiagramDocument): void => {
  const json = JSON.stringify(diagram, null, 2);
  const blob = new Blob([json], { type: APP_CONFIG.file.mimeType });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = `${diagram.name}${APP_CONFIG.file.extension}`;
  anchor.click();
  URL.revokeObjectURL(objectUrl);
};

export const loadDiagramFromJsonFile = async (
  file: File,
): Promise<DiagramDocument> => {
  const content = await file.text();
  const parsed = JSON.parse(content) as unknown;
  return diagramSchema.parse(parsed);
};
