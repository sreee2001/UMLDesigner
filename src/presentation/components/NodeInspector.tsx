import { useState } from "react";
import type { DiagramDocument } from "../../domain/models/diagram";

interface NodeInspectorProps {
  node: DiagramDocument["nodes"][number] | null;
  onSave: (
    nodeId: string,
    updates: Partial<{ title: string; stereotype: string; details: string }>,
  ) => void;
  onDelete: (nodeId: string) => void;
}

export const NodeInspector = ({ node, onSave, onDelete }: NodeInspectorProps) => {
  const [title, setTitle] = useState(node?.data.title ?? "");
  const [stereotype, setStereotype] = useState(node?.data.stereotype ?? "");
  const [details, setDetails] = useState(node?.data.details ?? "");

  if (!node) {
    return (
      <section className="node-inspector">
        <h3>Element</h3>
        <p>Select a node to edit or delete it.</p>
      </section>
    );
  }

  return (
    <section className="node-inspector">
      <h3>Element</h3>
      <input value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
      <input
        value={stereotype}
        placeholder="Stereotype"
        onChange={(e) => setStereotype(e.target.value)}
      />
      <textarea
        value={details}
        placeholder="Details"
        rows={4}
        onChange={(e) => setDetails(e.target.value)}
      />
      <div className="node-inspector__actions">
        <button
          type="button"
          onClick={() => onSave(node.id, { title, stereotype, details })}
        >
          Save
        </button>
        <button
          type="button"
          className="danger"
          onClick={() => onDelete(node.id)}
        >
          Delete
        </button>
      </div>
    </section>
  );
};
