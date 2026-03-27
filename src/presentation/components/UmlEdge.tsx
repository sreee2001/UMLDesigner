import {
  BaseEdge,
  EdgeLabelRenderer,
  getSmoothStepPath,
  type EdgeProps,
} from "@xyflow/react";

const EDGE_STUB_LENGTH_PX = 24;

const movePoint = (
  x: number,
  y: number,
  position: EdgeProps["sourcePosition"],
  direction: "out" | "in",
): { x: number; y: number } => {
  const sign = direction === "out" ? 1 : -1;
  switch (position) {
    case "left":
      return { x: x - EDGE_STUB_LENGTH_PX * sign, y };
    case "right":
      return { x: x + EDGE_STUB_LENGTH_PX * sign, y };
    case "top":
      return { x, y: y - EDGE_STUB_LENGTH_PX * sign };
    case "bottom":
      return { x, y: y + EDGE_STUB_LENGTH_PX * sign };
    default:
      return { x, y };
  }
};

export const UmlEdge = (props: EdgeProps) => {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style,
    markerEnd,
    label,
    labelStyle,
    pathOptions,
  } = props;

  // Stub out of source, stub into target (improves right-to-left/vertical cases).
  const s1 = movePoint(sourceX, sourceY, sourcePosition, "out");
  const t1 = movePoint(targetX, targetY, targetPosition, "out");

  const [midPath, labelX, labelY] = getSmoothStepPath({
    sourceX: s1.x,
    sourceY: s1.y,
    sourcePosition,
    targetX: t1.x,
    targetY: t1.y,
    targetPosition,
    borderRadius: pathOptions?.borderRadius ?? 12,
    offset: pathOptions?.offset ?? 0,
  });

  // Combine: source -> stub -> mid routed path -> final stub into target.
  // midPath begins with "M s1x s1y", so we can safely append it after our first segment.
  const d = `M ${sourceX} ${sourceY} L ${s1.x} ${s1.y} ${midPath} L ${targetX} ${targetY}`;

  return (
    <>
      <BaseEdge id={id} path={d} markerEnd={markerEnd} style={style} />
      {typeof label === "string" && label.trim().length > 0 ? (
        <EdgeLabelRenderer>
          <div
            className="react-flow__edge-text"
            style={{
              position: "absolute",
              transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
              pointerEvents: "all",
              ...(labelStyle ?? {}),
            }}
          >
            {label}
          </div>
        </EdgeLabelRenderer>
      ) : null}
    </>
  );
};

