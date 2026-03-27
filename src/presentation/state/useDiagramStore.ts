import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Node,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type Viewport,
} from "@xyflow/react";
import { create } from "zustand";
import type {
  ConnectorType,
  DiagramAppState,
  DiagramDocument,
  DiagramTemplate,
} from "../../domain/models/diagram";
import {
  createDiagram,
  markDiagramOpened,
  touchDiagram,
} from "../../domain/services/diagramFactory";
import { UML_SEMANTICS_BY_FAMILY } from "../../domain/models/umlSemantics";
import { getEdgeVisuals } from "../utils/edgeVisuals";
import { applyEdgePresentationLayout } from "../utils/edgeLayout";
import { IndexedDbDiagramRepository } from "../../infrastructure/persistence/indexedDbDiagramRepository";
import { UI_LIMITS } from "../../config/constants";
import {
  getNodeDimensionsForElementType,
  shouldUpgradeSequenceNodeDimensions,
} from "../../domain/services/nodeDimensions";

interface DiagramStoreState {
  appState: DiagramAppState;
  activeConnectorType: ConnectorType;
  isBootstrapped: boolean;
  isSaving: boolean;
  loadState: () => Promise<void>;
  createNewDiagram: (template?: DiagramTemplate) => void;
  switchDiagram: (id: string) => void;
  renameCurrentDiagram: (name: string) => void;
  renameDiagramById: (id: string, name: string) => void;
  deleteDiagram: (id: string) => void;
  importDiagram: (diagram: DiagramDocument) => void;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  updateViewport: (viewport: Viewport) => void;
  setActiveConnectorType: (connectorType: ConnectorType) => void;
  addNodeToCurrentDiagram: (nodeData: {
    title: string;
    details: string;
    stereotype: string;
    elementType: string;
  }) => void;
  addNodeToCurrentDiagramAtPosition: (nodeData: {
    title: string;
    details: string;
    stereotype: string;
    elementType: string;
  }, position: { x: number; y: number }) => void;
  updateEdgeType: (edgeId: string, connectorType: ConnectorType) => void;
  updateNodeData: (
    nodeId: string,
    updates: Partial<Pick<DiagramDocument["nodes"][number]["data"], "title" | "stereotype" | "details">>,
  ) => void;
  deleteNodeById: (nodeId: string) => void;
  duplicateNodeById: (nodeId: string) => void;
  deleteEdgeById: (edgeId: string) => void;
  saveState: () => Promise<void>;
}

const repository = new IndexedDbDiagramRepository();

const createInitialState = (): DiagramAppState => ({
  documents: [],
  currentDocumentId: null,
});

const normalizeDocument = (document: DiagramDocument): DiagramDocument => {
  const family =
    document.family ?? (document.category === "workflow" ? "workflow" : "class");
  const defaultConnectorType =
    UML_SEMANTICS_BY_FAMILY[family].connectors[0]?.type ?? "association";

  return {
    ...document,
    family,
    nodes: document.nodes.map((node) => {
      const elementType = node.data.elementType ?? "element";
      const dims = getNodeDimensionsForElementType(elementType);
      const upgrade = shouldUpgradeSequenceNodeDimensions(
        elementType,
        node.width,
        node.height,
      );
      return {
        ...node,
        ...(upgrade ? { width: dims.width, height: dims.height } : {}),
        data: {
          ...node.data,
          elementType,
        },
      };
    }),
    edges: applyEdgePresentationLayout(
      document.edges.map((edge) => ({
        ...edge,
        ...getEdgeVisuals(
          edge.data?.connectorType ?? defaultConnectorType,
          getConnectorDisplayName(edge.data?.connectorType ?? defaultConnectorType),
        ),
      })),
    ),
  };
};

const updateCurrentDocument = (
  state: DiagramStoreState,
  updater: (document: DiagramDocument) => DiagramDocument,
): DiagramAppState => {
  if (!state.appState.currentDocumentId) {
    return state.appState;
  }

  return {
    ...state.appState,
    documents: state.appState.documents.map((document) =>
      document.id === state.appState.currentDocumentId ? updater(document) : document,
    ),
  };
};

const sanitizeName = (value: string): string => {
  const trimmed = value.trim();
  const truncated = trimmed.slice(0, UI_LIMITS.maxDiagramNameLength);
  return truncated.length >= UI_LIMITS.minDiagramNameLength ? truncated : "Untitled Diagram";
};

const createNodeIdentifier = (): string =>
  `node-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const getConnectorDisplayName = (connectorType: ConnectorType): string =>
  Object.values(UML_SEMANTICS_BY_FAMILY)
    .flatMap((family) => family.connectors)
    .find((connector) => connector.type === connectorType)?.displayName ?? connectorType;

const createNodePosition = (nodes: Node[]): { x: number; y: number } => {
  const offsetStep = 40;
  const offset = nodes.length * offsetStep;
  return { x: 80 + offset, y: 80 + offset };
};

export const useDiagramStore = create<DiagramStoreState>((set, get) => ({
  appState: createInitialState(),
  activeConnectorType: "association",
  isBootstrapped: false,
  isSaving: false,
  loadState: async () => {
    const persistedState = await repository.load();
    const normalizedState =
      persistedState == null
        ? createInitialState()
        : {
            ...persistedState,
            documents: persistedState.documents.map((document) =>
              normalizeDocument(document as DiagramDocument),
            ),
          };
    set({
      appState: normalizedState,
      activeConnectorType: "association",
      isBootstrapped: true,
    });
  },
  createNewDiagram: (template) => {
    const category = template?.category ?? "uml";
    const defaultName = template?.name ?? "Untitled Diagram";
    const newDiagram = createDiagram(defaultName, category, template);

    set((state) => ({
      appState: {
        documents: [...state.appState.documents, newDiagram],
        currentDocumentId: newDiagram.id,
      },
      activeConnectorType:
        UML_SEMANTICS_BY_FAMILY[newDiagram.family].connectors[0]?.type ?? "association",
    }));
    void get().saveState();
  },
  switchDiagram: (id) =>
    {
      set((state) => ({
        activeConnectorType:
          UML_SEMANTICS_BY_FAMILY[
            state.appState.documents.find((document) => document.id === id)?.family ??
              "class"
          ].connectors[0]?.type ?? "association",
        appState: {
          ...state.appState,
          currentDocumentId: id,
          documents: state.appState.documents.map((document) =>
            document.id === id ? markDiagramOpened(document) : document,
          ),
        },
      }));
      void get().saveState();
    },
  renameCurrentDiagram: (name) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({ ...document, name: sanitizeName(name) }),
      ),
    }));
    void get().saveState();
  },
  renameDiagramById: (id, name) => {
    set((state) => ({
      appState: {
        ...state.appState,
        documents: state.appState.documents.map((document) =>
          document.id === id
            ? touchDiagram({ ...document, name: sanitizeName(name) })
            : document,
        ),
      },
    }));
    void get().saveState();
  },
  deleteDiagram: (id) => {
    set((state) => {
      const documents = state.appState.documents.filter((document) => document.id !== id);
      return {
        appState: {
          documents,
          currentDocumentId:
            state.appState.currentDocumentId === id ? (documents[0]?.id ?? null) : state.appState.currentDocumentId,
        },
      };
    });
    void get().saveState();
  },
  importDiagram: (diagram) => {
    const importedDocument: DiagramDocument = markDiagramOpened(touchDiagram(diagram));
    set((state) => ({
      appState: {
        documents: [...state.appState.documents, importedDocument],
        currentDocumentId: importedDocument.id,
      },
    }));
    void get().saveState();
  },
  onNodesChange: (changes) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          nodes: applyNodeChanges(changes, document.nodes) as DiagramDocument["nodes"],
        }),
      ),
    }));
  },
  onEdgesChange: (changes) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          edges: applyEdgePresentationLayout(
            applyEdgeChanges(changes, document.edges) as DiagramDocument["edges"],
          ),
        }),
      ),
    }));
  },
  onConnect: (connection) => {
    const connectorType = get().activeConnectorType;
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          edges: applyEdgePresentationLayout(
            addEdge(
              {
                ...connection,
                ...getEdgeVisuals(
                  connectorType,
                  getConnectorDisplayName(connectorType),
                ),
              },
              document.edges,
            ) as DiagramDocument["edges"],
          ),
        }),
      ),
    }));
  },
  updateViewport: (viewport) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({ ...document, viewport }),
      ),
    }));
  },
  setActiveConnectorType: (connectorType) => set({ activeConnectorType: connectorType }),
  addNodeToCurrentDiagram: (nodeData) => {
    const { width, height } = getNodeDimensionsForElementType(nodeData.elementType);
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          nodes: [
            ...document.nodes,
            {
              id: createNodeIdentifier(),
              type: "umlNode",
              position: createNodePosition(document.nodes),
              data: nodeData,
              width,
              height,
            },
          ],
        }),
      ),
    }));
    void get().saveState();
  },
  addNodeToCurrentDiagramAtPosition: (nodeData, position) => {
    const { width, height } = getNodeDimensionsForElementType(nodeData.elementType);
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          nodes: [
            ...document.nodes,
            {
              id: createNodeIdentifier(),
              type: "umlNode",
              position,
              data: nodeData,
              width,
              height,
            },
          ],
        }),
      ),
    }));
    void get().saveState();
  },
  updateEdgeType: (edgeId, connectorType) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          edges: applyEdgePresentationLayout(
            document.edges.map((edge) =>
              edge.id === edgeId
                ? {
                    ...edge,
                    ...getEdgeVisuals(
                      connectorType,
                      getConnectorDisplayName(connectorType),
                    ),
                  }
                : edge,
            ),
          ),
        }),
      ),
    }));
    void get().saveState();
  },
  updateNodeData: (nodeId, updates) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          nodes: document.nodes.map((node) =>
            node.id === nodeId
              ? {
                  ...node,
                  data: {
                    ...node.data,
                    ...updates,
                  },
                }
              : node,
          ),
        }),
      ),
    }));
    void get().saveState();
  },
  deleteNodeById: (nodeId) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          nodes: document.nodes.filter((node) => node.id !== nodeId),
          edges: applyEdgePresentationLayout(
            document.edges.filter(
              (edge) => edge.source !== nodeId && edge.target !== nodeId,
            ),
          ),
        }),
      ),
    }));
    void get().saveState();
  },
  duplicateNodeById: (nodeId) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) => {
        const sourceNode = document.nodes.find((node) => node.id === nodeId);
        if (!sourceNode) {
          return document;
        }
        const duplicatedNode = {
          ...sourceNode,
          id: createNodeIdentifier(),
          position: {
            x: sourceNode.position.x + 32,
            y: sourceNode.position.y + 32,
          },
        };
        return touchDiagram({
          ...document,
          nodes: [...document.nodes, duplicatedNode],
        });
      }),
    }));
    void get().saveState();
  },
  deleteEdgeById: (edgeId) => {
    set((state) => ({
      appState: updateCurrentDocument(state, (document) =>
        touchDiagram({
          ...document,
          edges: applyEdgePresentationLayout(
            document.edges.filter((edge) => edge.id !== edgeId),
          ),
        }),
      ),
    }));
    void get().saveState();
  },
  saveState: async () => {
    set({ isSaving: true });
    await repository.save(get().appState);
    set({ isSaving: false });
  },
}));

export const useCurrentDiagram = (): DiagramDocument | null =>
  useDiagramStore((state) =>
    state.appState.documents.find(
      (document) => document.id === state.appState.currentDocumentId,
    ) ?? null,
  );
