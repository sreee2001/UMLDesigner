import { useState } from "react";
import type { DiagramDocument } from "../../domain/models/diagram";

interface DiagramListPanelProps {
  documents: DiagramDocument[];
  currentDocumentId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, name: string) => void;
}

const categoryMeta: Record<
  DiagramDocument["category"],
  { label: string; icon: string }
> = {
  uml: { label: "UML", icon: "U" },
  workflow: { label: "Workflow", icon: "W" },
  architecture: { label: "Architecture", icon: "A" },
};

export const DiagramListPanel = ({
  documents,
  currentDocumentId,
  onSelect,
  onDelete,
  onRename,
}: DiagramListPanelProps) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState("");

  const startEditing = (document: DiagramDocument): void => {
    setEditingId(document.id);
    setDraftName(document.name);
  };

  const commitRename = (id: string): void => {
    onRename(id, draftName);
    setEditingId(null);
    setDraftName("");
  };

  return (
    <aside className="diagram-list" data-tour="diagram-list">
      <h2>Your Diagrams</h2>
      {documents.length === 0 ? (
        <p className="diagram-list__empty">Create your first diagram to begin.</p>
      ) : (
        <ul>
          {documents.map((document) => {
            const meta = categoryMeta[document.category];
            const isEditing = editingId === document.id;
            const isActive = document.id === currentDocumentId;

            return (
              <li key={document.id} className={`diagram-row ${isActive ? "active" : ""}`}>
                <button
                  type="button"
                  className="diagram-row__main"
                  onClick={() => onSelect(document.id)}
                >
                  <span className="diagram-row__icon" aria-hidden="true">
                    {meta.icon}
                  </span>
                  {isEditing ? (
                    <input
                      value={draftName}
                      autoFocus
                      onClick={(event) => event.stopPropagation()}
                      onChange={(event) => setDraftName(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          event.preventDefault();
                          commitRename(document.id);
                        }
                        if (event.key === "Escape") {
                          setEditingId(null);
                        }
                      }}
                      onBlur={() => commitRename(document.id)}
                    />
                  ) : (
                    <span className="diagram-row__name">{document.name}</span>
                  )}
                  <span className="diagram-row__badge">{meta.label}</span>
                </button>
                <div className="diagram-row__actions">
                  <button
                    type="button"
                    className="icon-button"
                    title="Rename diagram"
                    aria-label="Rename diagram"
                    onClick={(event) => {
                      event.stopPropagation();
                      startEditing(document);
                    }}
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    className="icon-button icon-button--danger"
                    title="Delete diagram"
                    aria-label="Delete diagram"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDelete(document.id);
                    }}
                  >
                    🗑
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
};
