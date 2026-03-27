import type { DiagramDocument, DiagramTemplate } from "../../domain/models/diagram";
import { useMemo, useState } from "react";

interface HomeDashboardProps {
  templates: DiagramTemplate[];
  documents: DiagramDocument[];
  selectedTemplateId: string;
  onTemplateChange: (templateId: string) => void;
  onCreateBlank: () => void;
  onCreateFromTemplate: (templateId: string) => void;
  onOpenDiagram: (id: string) => void;
  onOpenGuide: () => void;
  onImportJson: () => void;
  initialTab?: "create" | "open";
}

const formatDate = (value: string | undefined): string => {
  if (!value) {
    return "Never";
  }
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

export const HomeDashboard = ({
  templates,
  documents,
  selectedTemplateId,
  onTemplateChange,
  onCreateBlank,
  onCreateFromTemplate,
  onOpenDiagram,
  onOpenGuide,
  onImportJson,
  initialTab = "create",
}: HomeDashboardProps) => {
  const [activeTab, setActiveTab] = useState<"create" | "open">(initialTab);
  const recentDocuments = [...documents]
    .sort(
      (left, right) =>
        new Date(right.lastOpenedAtUtc ?? right.updatedAtUtc).getTime() -
        new Date(left.lastOpenedAtUtc ?? left.updatedAtUtc).getTime(),
    )
    .slice(0, 6);

  const selectedTemplate = useMemo(
    () => templates.find((template) => template.id === selectedTemplateId) ?? templates[0],
    [selectedTemplateId, templates],
  );

  return (
    <section className="dashboard">
      <div className="dashboard__top">
        <h2>Welcome to UML Designer</h2>
        <p>Start a new model, open your local diagrams, or run the guided tour.</p>
        <div className="dashboard__tabs">
          <button
            type="button"
            className={activeTab === "create" ? "active" : ""}
            onClick={() => setActiveTab("create")}
          >
            Create
          </button>
          <button
            type="button"
            className={activeTab === "open" ? "active" : ""}
            onClick={() => setActiveTab("open")}
          >
            Open
          </button>
        </div>
      </div>

      <div className="dashboard__grid">
        {activeTab === "create" ? (
          <>
            <article className="dashboard-card">
              <h3>Create New</h3>
              <p>Select a diagram family and launch with semantic defaults.</p>
              <select
                value={selectedTemplateId}
                onChange={(event) => onTemplateChange(event.target.value)}
              >
                {templates.map((template) => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
              <button type="button" onClick={onCreateBlank}>
                Create Blank Diagram
              </button>
              <button
                type="button"
                disabled={!selectedTemplate}
                onClick={() =>
                  selectedTemplate && onCreateFromTemplate(selectedTemplate.id)
                }
              >
                Create from Selected Template
              </button>
            </article>
            <article className="dashboard-card">
              <h3>Template Details</h3>
              <p>
                {selectedTemplate
                  ? `${selectedTemplate.name} includes curated starter nodes, connector types, and diagram-family defaults.`
                  : "Choose a template to see details."}
              </p>
              <div className="dashboard-sample">
                <strong>Sample Use Cases</strong>
                <span>
                  {selectedTemplate?.family === "class" &&
                    "Domain model, entities, inheritance, service dependencies."}
                  {selectedTemplate?.family === "sequence" &&
                    "Request/response timelines, interaction protocols, async/sync messaging."}
                  {selectedTemplate?.family === "activity" &&
                    "Business process steps, decision branches, control flows."}
                  {selectedTemplate?.family === "state" &&
                    "Lifecycle states, transitions, guards and events."}
                  {selectedTemplate?.family === "usecase" &&
                    "Actor interactions, include/extend behavior mapping."}
                  {selectedTemplate?.family === "component" &&
                    "Service/component boundaries and integration contracts."}
                  {selectedTemplate?.family === "deployment" &&
                    "Runtime nodes, artifacts, and infrastructure topology."}
                  {selectedTemplate?.family === "workflow" &&
                    "Operational flow pipelines, conditional branches and outcomes."}
                </span>
              </div>
              <button type="button" onClick={onOpenGuide}>
                Start Guided Tutorial
              </button>
            </article>
          </>
        ) : (
          <>
            <article className="dashboard-card">
              <h3>Open Recent</h3>
              {recentDocuments.length === 0 ? (
                <p>No local history yet. Create your first diagram.</p>
              ) : (
                <ul className="dashboard-history">
                  {recentDocuments.map((document) => (
                    <li key={document.id}>
                      <button type="button" onClick={() => onOpenDiagram(document.id)}>
                        <strong>{document.name}</strong>
                        <span>{document.family} diagram</span>
                        <small>Opened: {formatDate(document.lastOpenedAtUtc)}</small>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </article>
            <article className="dashboard-card">
              <h3>Open from Device</h3>
              <p>Import existing JSON diagrams exported from UML Designer.</p>
              <button type="button" onClick={onImportJson}>
                Import Diagram JSON
              </button>
              <p>{documents.length} local diagram(s) available</p>
            </article>
          </>
        )}
      </div>
    </section>
  );
};
