import { useMemo, useState } from "react";

import type { ConnectorType } from "../../domain/models/diagram";
import type { ConnectorPreset } from "../../domain/models/umlSemantics";

interface EdgeLabelEditorProps {
  edgeId: string;
  initialConnectorType: ConnectorType;
  connectors: ConnectorPreset[];
  onTypeChange: (edgeId: string, connectorType: ConnectorType) => void;
  onDelete: (edgeId: string) => void;
}

export const EdgeLabelEditor = ({
  edgeId,
  initialConnectorType,
  connectors,
  onTypeChange,
  onDelete,
}: EdgeLabelEditorProps) => {
  const [selectedType, setSelectedType] = useState<ConnectorType>(initialConnectorType);
  const selectedConnector = useMemo(
    () => connectors.find((connector) => connector.type === selectedType) ?? null,
    [connectors, selectedType],
  );

  return (
    <div className="edge-label-editor">
      <select
        value={selectedType}
        onChange={(event) => {
          const connectorType = event.target.value as ConnectorType;
          setSelectedType(connectorType);
          onTypeChange(edgeId, connectorType);
        }}
      >
        {connectors.map((connector) => (
          <option key={connector.type} value={connector.type}>
            {connector.displayName}
          </option>
        ))}
      </select>
      <p className="edge-label-editor__hint">{selectedConnector?.displayName ?? selectedType}</p>
      <button type="button" className="edge-label-editor__delete" onClick={() => onDelete(edgeId)}>
        Delete connector
      </button>
    </div>
  );
};
