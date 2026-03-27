import type { DiagramFamily } from "../../domain/models/diagram";
import { UML_SEMANTICS_BY_FAMILY, type ElementPreset } from "../../domain/models/umlSemantics";

interface ElementToolbarProps {
  family: DiagramFamily;
  onAddElement: (preset: ElementPreset) => void;
}

export const ElementToolbar = ({ family, onAddElement }: ElementToolbarProps) => {
  const semantics = UML_SEMANTICS_BY_FAMILY[family];

  return (
    <aside className="element-toolbar" data-tour="element-toolbar">
      <h3>{semantics.displayName}</h3>
      <p>Context-aware elements</p>
      <div className="element-toolbar__hint">
        Connect nodes: drag from the <strong>right handle</strong> to the
        <strong> left handle</strong> of another node.
      </div>
      <div className="element-toolbar__hint element-toolbar__hint--drag">
        Drag an element button onto the canvas to place it.
      </div>
      <div className="element-toolbar__list">
        {semantics.elements.map((preset) => (
          <button
            type="button"
            key={preset.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData(
                "application/x-uml-element",
                JSON.stringify(preset),
              );
              event.dataTransfer.effectAllowed = "copy";
            }}
            onClick={() => onAddElement(preset)}
            className="element-toolbar__draggable"
          >
            + {preset.title}
          </button>
        ))}
      </div>
    </aside>
  );
};
