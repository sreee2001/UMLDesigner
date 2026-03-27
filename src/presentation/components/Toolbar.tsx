import { UI_TEXT } from "../../resources/strings";
import type { DiagramDocument } from "../../domain/models/diagram";
import { APP_CONFIG } from "../../config/constants";

interface ToolbarProps {
  currentDiagram: DiagramDocument | null;
  onCreateBlank: () => void;
  onOpenLauncher: () => void;
  onRename: (name: string) => void;
  onExportJson: () => void;
  onExportPng: () => void;
  onImportJson: () => void;
  onStartTutorial: () => void;
  onGoHome: () => void;
}

export const Toolbar = ({
  currentDiagram,
  onCreateBlank,
  onOpenLauncher,
  onRename,
  onExportJson,
  onExportPng,
  onImportJson,
  onStartTutorial,
  onGoHome,
}: ToolbarProps) => (
  <header className="toolbar" data-tour="toolbar">
    <div className="toolbar__identity">
      <h1>{UI_TEXT.appTitle}</h1>
      <p>{UI_TEXT.appSubtitle}</p>
    </div>
    <div className="toolbar__controls">
      <button type="button" onClick={onGoHome}>
        Home
      </button>
      <button type="button" onClick={onCreateBlank}>
        {UI_TEXT.newDiagram}
      </button>
      <button type="button" onClick={onOpenLauncher}>
        {UI_TEXT.openDiagram}
      </button>

      <input
        value={currentDiagram?.name ?? ""}
        placeholder="Diagram name"
        onChange={(event) => onRename(event.target.value)}
        disabled={!currentDiagram}
      />

      <button type="button" onClick={onImportJson}>
        {UI_TEXT.importDiagram}
      </button>
      <button type="button" onClick={onExportJson} disabled={!currentDiagram}>
        {UI_TEXT.exportDiagram}
      </button>
      <button type="button" onClick={onExportPng} disabled={!currentDiagram}>
        {UI_TEXT.exportAsImage}
      </button>
      <button type="button" onClick={onStartTutorial}>
        {UI_TEXT.tutorialStart}
      </button>
      <button type="button" disabled={!APP_CONFIG.features.authEnabled}>
        Sign in (coming soon)
      </button>
    </div>
  </header>
);
