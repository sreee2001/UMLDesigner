import type { ConnectorType } from "../../domain/models/diagram";
import type { ConnectorPreset } from "../../domain/models/umlSemantics";

interface ConnectorToolbarProps {
  connectors: ConnectorPreset[];
  activeConnectorType: ConnectorType;
  onSelect: (connectorType: ConnectorType) => void;
}

export const ConnectorToolbar = ({
  connectors,
  activeConnectorType,
  onSelect,
}: ConnectorToolbarProps) => (
  <section className="connector-toolbar">
    <h3>Connectors</h3>
    <div className="connector-toolbar__list">
      {connectors.map((connector) => (
        <button
          key={connector.type}
          type="button"
          className={connector.type === activeConnectorType ? "active" : ""}
          onClick={() => onSelect(connector.type)}
        >
          {connector.displayName}
        </button>
      ))}
    </div>
  </section>
);
