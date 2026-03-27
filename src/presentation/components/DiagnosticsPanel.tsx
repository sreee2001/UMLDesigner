import type { DiagramWarning } from "../../domain/services/umlRules";

interface DiagnosticsPanelProps {
  warnings: DiagramWarning[];
}

export const DiagnosticsPanel = ({ warnings }: DiagnosticsPanelProps) => (
  <aside className="diagnostics-panel">
    <h3>Diagnostics</h3>
    {warnings.length === 0 ? (
      <p>No warnings.</p>
    ) : (
      <ul>
        {warnings.map((warning) => (
          <li key={warning.id}>{warning.message}</li>
        ))}
      </ul>
    )}
  </aside>
);
