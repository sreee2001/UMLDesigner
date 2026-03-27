import { openDB } from "idb";
import { APP_CONFIG } from "../../config/constants";
import type { DiagramRepository } from "../../application/contracts/diagramRepository";
import type { DiagramAppState } from "../../domain/models/diagram";

type PersistedValue = DiagramAppState;

const initializeDatabase = async () =>
  openDB(APP_CONFIG.storage.databaseName, APP_CONFIG.storage.version, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(APP_CONFIG.storage.storeName)) {
        db.createObjectStore(APP_CONFIG.storage.storeName);
      }
    },
  });

export class IndexedDbDiagramRepository implements DiagramRepository {
  public async load(): Promise<DiagramAppState | null> {
    const db = await initializeDatabase();
    const value = await db.get(
      APP_CONFIG.storage.storeName,
      APP_CONFIG.storage.stateKey,
    );
    return (value as PersistedValue | undefined) ?? null;
  }

  public async save(state: DiagramAppState): Promise<void> {
    const db = await initializeDatabase();
    await db.put(APP_CONFIG.storage.storeName, state, APP_CONFIG.storage.stateKey);
  }
}
