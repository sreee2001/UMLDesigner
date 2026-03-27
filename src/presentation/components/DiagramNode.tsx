import type { ReactNode } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import type { DiagramNodeData } from "../../domain/models/diagram";

const toTypeLabel = (value: string): string =>
  value.replaceAll("<", "").replaceAll(">", "").trim();

export const DiagramNode = ({ data }: NodeProps) => {
  const nodeData = data as DiagramNodeData;
  const elementType = nodeData.elementType;
  const detailLines = nodeData.details
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  const withFrame = (
    content: ReactNode,
    frameClassName = "uml-node-frame",
    handleClassName = "uml-handle",
    showTarget = true,
    showSource = true,
  ) => (
    <div className={frameClassName}>
      {content}
      {showTarget ? (
        <Handle
          type="target"
          position={Position.Left}
          className={`${handleClassName} uml-handle--target`}
        />
      ) : null}
      {showSource ? (
        <Handle
          type="source"
          position={Position.Right}
          className={`${handleClassName} uml-handle--source`}
        />
      ) : null}
    </div>
  );

  if (elementType === "start" || elementType === "initial") {
    return withFrame(
      <div className="uml-shape uml-shape--start" title={nodeData.title}>
        <span className="uml-shape__circle-label">{nodeData.title}</span>
      </div>,
      "uml-node-frame uml-node-frame--compact",
      "uml-handle uml-handle--compact",
      false,
      true,
    );
  }

  if (elementType === "end" || elementType === "final") {
    return withFrame(
      <div className="uml-shape uml-shape--end" title={nodeData.title}>
        <div className="uml-shape__end-inner" />
        <span className="uml-shape__circle-label">{nodeData.title}</span>
      </div>,
      "uml-node-frame uml-node-frame--compact",
      "uml-handle uml-handle--compact",
      true,
      false,
    );
  }

  if (
    elementType === "decision" ||
    elementType === "choice" ||
    elementType === "junction" ||
    elementType === "condition"
  ) {
    return withFrame(
      <div className="uml-shape uml-shape--diamond">
        <div className="uml-shape__diamond-label">{nodeData.title}</div>
      </div>,
      "uml-node-frame uml-node-frame--diamond",
      "uml-handle uml-handle--wide",
      true,
      true,
    );
  }

  if (elementType === "fork" || elementType === "join") {
    return withFrame(
      <div className="uml-shape uml-shape--bar" title={nodeData.title} />,
      "uml-node-frame uml-node-frame--wide",
      "uml-handle uml-handle--wide",
    );
  }

  if (elementType === "task" || elementType === "action") {
    return withFrame(
      <div className="uml-shape uml-shape--task">
        <div className="uml-shape__task-title">{nodeData.title}</div>
        {detailLines.length > 0 ? (
          <div className="uml-shape__task-details">{detailLines[0]}</div>
        ) : null}
      </div>,
      "uml-node-frame uml-node-frame--wide",
      "uml-handle uml-handle--wide",
    );
  }

  if (elementType === "data") {
    return withFrame(
      <div className="uml-shape uml-shape--data">
        <div className="uml-shape__task-title">{nodeData.title}</div>
        {detailLines.length > 0 ? (
          <div className="uml-shape__task-details">{detailLines[0]}</div>
        ) : null}
      </div>,
      "uml-node-frame uml-node-frame--wide",
      "uml-handle uml-handle--wide",
    );
  }

  if (elementType === "usecase") {
    return withFrame(
      <div className="uml-shape uml-shape--ellipse">
        <span>{nodeData.title}</span>
      </div>,
      "uml-node-frame uml-node-frame--wide",
      "uml-handle uml-handle--wide",
    );
  }

  if (elementType === "actor") {
    return withFrame(
      <div className="uml-shape uml-shape--actor">
        <div className="actor-head" />
        <div className="actor-body" />
        <div className="actor-arms" />
        <div className="actor-legs" />
        <span>{nodeData.title}</span>
      </div>,
      "uml-node-frame uml-node-frame--sequence",
      "uml-handle uml-handle--narrow uml-handle--actor-arms",
    );
  }

  if (elementType === "lifeline") {
    return withFrame(
      <div className="uml-shape uml-shape--lifeline">
        <div className="uml-shape__lifeline-head">{nodeData.title}</div>
        <div className="uml-shape__lifeline-line" />
      </div>,
      "uml-node-frame uml-node-frame--sequence",
      "uml-handle uml-handle--narrow",
    );
  }

  if (elementType === "activation") {
    return withFrame(
      <div className="uml-shape uml-shape--activation" />,
      "uml-node-frame uml-node-frame--sequence",
      "uml-handle uml-handle--narrow",
    );
  }

  if (elementType === "boundary") {
    return withFrame(
      <div className="uml-shape uml-shape--boundary">
        <strong>{nodeData.title}</strong>
        <small>{nodeData.details}</small>
      </div>,
      "uml-node-frame uml-node-frame--wide",
      "uml-handle uml-handle--wide",
    );
  }

  return (
    <div className={`uml-node uml-node--${elementType}`}>
      <Handle
        type="target"
        position={Position.Left}
        className="uml-handle uml-handle--target"
      />
      <div className="uml-node__typebar">
        <span className="uml-node__typechip">{toTypeLabel(nodeData.stereotype)}</span>
      </div>
      <div className="uml-node__compartment uml-node__name">{nodeData.title}</div>
      <div className="uml-node__compartment uml-node__members">
        {detailLines.length === 0 ? (
          <span className="uml-node__empty">No members</span>
        ) : (
          detailLines.map((line) => (
            <div key={`${nodeData.title}-${line}`} className="uml-node__member">
              {line}
            </div>
          ))
        )}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="uml-handle uml-handle--source"
      />
    </div>
  );
};

export type { DiagramNodeData };
