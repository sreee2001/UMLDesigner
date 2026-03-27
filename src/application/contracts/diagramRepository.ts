import type { DiagramAppState } from "../../domain/models/diagram";

export interface DiagramRepository {
  load(): Promise<DiagramAppState | null>;
  save(state: DiagramAppState): Promise<void>;
}
