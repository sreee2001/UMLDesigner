import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { toPng } from "html-to-image";
import { APP_CONFIG } from "../config/constants";
import type { ConnectorType, DiagramTemplate } from "../domain/models/diagram";
import { DIAGRAM_TEMPLATES } from "../domain/services/templates";
import { UML_SEMANTICS_BY_FAMILY } from "../domain/models/umlSemantics";
import { validateDiagram } from "../application/validation/diagramValidator";
import { DiagramNode } from "./components/DiagramNode";
import { UmlEdge } from "./components/UmlEdge";
import { DiagramListPanel } from "./components/DiagramListPanel";
import { ElementToolbar } from "./components/ElementToolbar";
import { ConnectorToolbar } from "./components/ConnectorToolbar";
import { EdgeLabelEditor } from "./components/EdgeLabelEditor";
import { DiagnosticsPanel } from "./components/DiagnosticsPanel";
import { NodeInspector } from "./components/NodeInspector";
import { HomeDashboard } from "./components/HomeDashboard";
import { Toolbar } from "./components/Toolbar";
import { TutorialGuide } from "./components/TutorialGuide";
import { downloadDiagramJson, loadDiagramFromJsonFile } from "../application/useCases/fileTransferService";
import { useCurrentDiagram, useDiagramStore } from "./state/useDiagramStore";

const nodeTypes: NodeTypes = {
  umlNode: DiagramNode as never,
};

const edgeTypes = {
  umlEdge: UmlEdge,
} as const;

const AutoSave = () => {
  const saveState = useDiagramStore((state) => state.saveState);
  const appState = useDiagramStore((state) => state.appState);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      void saveState();
    }, 400);

    return () => window.clearTimeout(timeoutId);
  }, [appState, saveState]);

  return null;
};

const FlowCanvas = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [runTutorial, setRunTutorial] = useState(
    window.localStorage.getItem(APP_CONFIG.tutorial.localStorageKey) !== "true",
  );
  const [activeView, setActiveView] = useState<"home" | "editor">("home");
  const [dashboardInitialTab, setDashboardInitialTab] = useState<"create" | "open">(
    "create",
  );
  const [dashboardSelectedTemplateId, setDashboardSelectedTemplateId] = useState(
    () => DIAGRAM_TEMPLATES[0]?.id ?? "class-basic",
  );
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const reactFlowContainerRef = useRef<HTMLDivElement | null>(null);
  const {
    createNewDiagram,
    onNodesChange,
    onEdgesChange,
    onConnect,
    switchDiagram,
    deleteDiagram,
    renameCurrentDiagram,
    renameDiagramById,
    updateViewport,
    importDiagram,
    addNodeToCurrentDiagram,
    addNodeToCurrentDiagramAtPosition,
    activeConnectorType,
    setActiveConnectorType,
    updateEdgeType,
    updateNodeData,
    deleteNodeById,
    duplicateNodeById,
    deleteEdgeById,
  } = useDiagramStore();
  const isBootstrapped = useDiagramStore((state) => state.isBootstrapped);
  const isSaving = useDiagramStore((state) => state.isSaving);
  const appState = useDiagramStore((state) => state.appState);
  const currentDiagram = useCurrentDiagram();
  const reactFlow = useReactFlow();
  const validationResult = useMemo(() => validateDiagram(currentDiagram), [currentDiagram]);
  const selectedEdge = useMemo(
    () => currentDiagram?.edges.find((edge) => edge.id === selectedEdgeId) ?? null,
    [currentDiagram, selectedEdgeId],
  );
  const selectedNode = useMemo(
    () => currentDiagram?.nodes.find((node) => node.id === selectedNodeId) ?? null,
    [currentDiagram, selectedNodeId],
  );

  useEffect(() => {
    if (currentDiagram) {
      reactFlow.setViewport(currentDiagram.viewport);
    }
  }, [currentDiagram, reactFlow]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if (activeView !== "editor") {
        return;
      }

      const target = event.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (event.key === "Delete") {
        if (selectedNodeId) {
          deleteNodeById(selectedNodeId);
          setSelectedNodeId(null);
          return;
        }
        if (selectedEdgeId) {
          deleteEdgeById(selectedEdgeId);
          setSelectedEdgeId(null);
        }
      }

      if (event.ctrlKey && event.key.toLowerCase() === "d" && selectedNodeId) {
        event.preventDefault();
        duplicateNodeById(selectedNodeId);
      }

      if (event.ctrlKey && event.key === "0") {
        event.preventDefault();
        reactFlow.fitView();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeView,
    deleteEdgeById,
    deleteNodeById,
    duplicateNodeById,
    reactFlow,
    selectedEdgeId,
    selectedNodeId,
  ]);

  const exportAsPng = async (): Promise<void> => {
    if (!wrapperRef.current || !currentDiagram) {
      return;
    }
    const imageDataUrl = await toPng(wrapperRef.current, {
      cacheBust: true,
      pixelRatio: 2,
      backgroundColor: "#0f172a",
    });
    const anchor = document.createElement("a");
    anchor.href = imageDataUrl;
    anchor.download = `${currentDiagram.name}.png`;
    anchor.click();
  };

  const onImportJson = (): void => {
    fileInputRef.current?.click();
  };

  const onFileSelected = async (event: ChangeEvent<HTMLInputElement>): Promise<void> => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) {
      return;
    }
    const importedDiagram = await loadDiagramFromJsonFile(selectedFile);
    importDiagram(importedDiagram);
    setActiveView("editor");
    event.target.value = "";
  };

  const handleTutorialClose = (): void => {
    setRunTutorial(false);
    window.localStorage.setItem(APP_CONFIG.tutorial.localStorageKey, "true");
  };

  const createBlankDiagram = (): void => {
    const selectedTemplate = DIAGRAM_TEMPLATES.find(
      (template) => template.id === dashboardSelectedTemplateId,
    );
    if (!selectedTemplate) {
      createNewDiagram();
      setActiveView("editor");
      return;
    }
    const blankTemplate: DiagramTemplate = {
      ...selectedTemplate,
      seedNodes: [],
      seedEdges: [],
    };
    createNewDiagram(blankTemplate);
    setActiveView("editor");
  };

  const createFromTemplate = (templateId: string): void => {
    const selectedTemplate = DIAGRAM_TEMPLATES.find((template) => template.id === templateId);
    if (!selectedTemplate) {
      return;
    }
    createNewDiagram(selectedTemplate);
    setActiveView("editor");
  };

  const openDiagramFromHistory = (id: string): void => {
    switchDiagram(id);
    setActiveView("editor");
  };

  const saveStatus = useMemo(
    () => (isSaving ? "Saving..." : "All changes saved locally"),
    [isSaving],
  );

  if (!isBootstrapped) {
    return <main className="app-shell">Loading diagrams...</main>;
  }

  return (
    <main className="app-shell">
      <TutorialGuide run={runTutorial} onClose={handleTutorialClose} />
      <Toolbar
        currentDiagram={currentDiagram}
        onCreateBlank={() => {
          setDashboardInitialTab("create");
          setActiveView("home");
        }}
        onOpenLauncher={() => {
          setDashboardInitialTab("open");
          setActiveView("home");
        }}
        onRename={renameCurrentDiagram}
        onImportJson={onImportJson}
        onExportJson={() => currentDiagram && downloadDiagramJson(currentDiagram)}
        onExportPng={exportAsPng}
        onStartTutorial={() => setRunTutorial(true)}
        onGoHome={() => setActiveView("home")}
      />
      <div className="workspace">
        <DiagramListPanel
          documents={appState.documents}
          currentDocumentId={appState.currentDocumentId}
          onDelete={deleteDiagram}
          onSelect={openDiagramFromHistory}
          onRename={renameDiagramById}
        />
        <section className="canvas" data-tour="canvas" ref={wrapperRef}>
          {activeView === "home" ? (
            <HomeDashboard
              templates={DIAGRAM_TEMPLATES}
              documents={appState.documents}
              selectedTemplateId={dashboardSelectedTemplateId}
              onTemplateChange={setDashboardSelectedTemplateId}
              onCreateBlank={createBlankDiagram}
              onCreateFromTemplate={createFromTemplate}
              onOpenDiagram={openDiagramFromHistory}
              onOpenGuide={() => setRunTutorial(true)}
              onImportJson={onImportJson}
              initialTab={dashboardInitialTab}
            />
          ) : currentDiagram ? (
            <div className="editor-layout">
              <div
                className="editor-layout__canvas"
                ref={reactFlowContainerRef}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "copy";
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  if (!reactFlowContainerRef.current) {
                    return;
                  }
                  const raw = event.dataTransfer.getData("application/x-uml-element");
                  if (!raw) {
                    return;
                  }
                  let preset: {
                    title: string;
                    stereotype: string;
                    details: string;
                    elementType: string;
                  };
                  try {
                    preset = JSON.parse(raw) as typeof preset;
                  } catch {
                    return;
                  }

                  const position = reactFlow.screenToFlowPosition({
                    x: event.clientX,
                    y: event.clientY,
                  });

                  addNodeToCurrentDiagramAtPosition(
                    {
                      title: preset.title,
                      stereotype: preset.stereotype,
                      details: preset.details,
                      elementType: preset.elementType,
                    },
                    position,
                  );
                }}
              >
                <ReactFlow
                  nodes={currentDiagram.nodes}
                  edges={currentDiagram.edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={onConnect}
                  nodeTypes={nodeTypes}
                  edgeTypes={edgeTypes}
                  fitView
                  connectionRadius={56}
                  onMoveEnd={(_, viewport) => updateViewport(viewport)}
                  onEdgeClick={(_, edge) => {
                    setSelectedNodeId(null);
                    setSelectedEdgeId(edge.id);
                  }}
                  onNodeClick={(_, node) => {
                    setSelectedEdgeId(null);
                    setSelectedNodeId(node.id);
                  }}
                  onPaneClick={() => {
                    setSelectedEdgeId(null);
                    setSelectedNodeId(null);
                  }}
                >
                  <MiniMap />
                  <Controls />
                  <Background />
                </ReactFlow>
              </div>
              <ElementToolbar
                family={currentDiagram.family}
                onAddElement={(preset) => {
                  const nodeData = {
                    title: preset.title,
                    stereotype: preset.stereotype,
                    details: preset.details,
                    elementType: preset.elementType,
                  };

                  // Keep click-to-add inside view for a better UX than
                  // arbitrary/random placement.
                  if (reactFlowContainerRef.current) {
                    const bounds = reactFlowContainerRef.current.getBoundingClientRect();
                    const position = reactFlow.screenToFlowPosition({
                      x: bounds.left + bounds.width / 2,
                      y: bounds.top + bounds.height / 2,
                    });
                    addNodeToCurrentDiagramAtPosition(nodeData, position);
                    return;
                  }

                  addNodeToCurrentDiagram(nodeData);
                }}
              />
              <div className="editor-side-stack">
                <ConnectorToolbar
                  connectors={UML_SEMANTICS_BY_FAMILY[currentDiagram.family].connectors}
                  activeConnectorType={activeConnectorType}
                  onSelect={setActiveConnectorType}
                />
                {selectedEdge ? (
                  <EdgeLabelEditor
                    key={selectedEdge.id}
                    edgeId={selectedEdge.id}
                    initialConnectorType={
                      (selectedEdge.data?.connectorType as ConnectorType | undefined) ??
                      activeConnectorType
                    }
                    connectors={UML_SEMANTICS_BY_FAMILY[currentDiagram.family].connectors}
                    onTypeChange={updateEdgeType}
                    onDelete={(edgeId) => {
                      deleteEdgeById(edgeId);
                      setSelectedEdgeId(null);
                    }}
                  />
                ) : null}
                <NodeInspector
                  key={selectedNode?.id ?? "node-inspector-empty"}
                  node={selectedNode}
                  onSave={updateNodeData}
                  onDelete={(nodeId) => {
                    deleteNodeById(nodeId);
                    setSelectedNodeId(null);
                  }}
                />
                <section className="editor-help">
                  <h3>Shortcuts</h3>
                  <p>`Delete`: remove selected node/edge</p>
                  <p>`Ctrl + D`: duplicate selected node</p>
                  <p>`Ctrl + 0`: fit diagram to view</p>
                </section>
                <DiagnosticsPanel warnings={validationResult.warnings} />
              </div>
            </div>
          ) : (
            <div className="canvas__empty">
              <p>Create a diagram from the toolbar to begin.</p>
            </div>
          )}
        </section>
      </div>
      <footer className="status-bar">{saveStatus}</footer>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/json"
        hidden
        onChange={(event) => {
          void onFileSelected(event);
        }}
      />
      <AutoSave />
    </main>
  );
};

export const AppShell = () => {
  const loadState = useDiagramStore((state) => state.loadState);

  useEffect(() => {
    void loadState();
  }, [loadState]);

  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
};
