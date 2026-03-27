# Tutorial

## Start from Home

1. Click **Home** in the top toolbar.
2. Use the **Create** tab to pick a diagram family (Class, Sequence, Activity, State, Use Case, Component, Deployment, Workflow).
3. Choose one of the actions:
   - **Create from Template**: opens with starter nodes and connectors.
   - **Create Blank Diagram**: opens an empty canvas using the currently selected diagram family.
4. Use the **Open** tab to reopen existing local diagrams.

## Build the Diagram

1. Drag elements from the **Elements** panel onto the canvas.
2. Reposition nodes by dragging.
3. Connect nodes by dragging from a source handle to a target handle.
4. Select the connector style from the **Connectors** panel before drawing.
5. Click an existing connector to edit label and connector type from the edge editor.
6. Click a node to edit name/stereotype/details from the node inspector.

## Family-Aware Modeling

- The element palette updates automatically by active diagram family.
- Typical sets:
  - Class: Class, Interface, Abstract, Enum, Note.
  - Sequence: Actor, Lifeline, Activation, Fragment.
  - Activity and Workflow: Start, Action/Task, Decision, Merge/Fork/Join, End, Data.
- Sequence visuals include tuned handle alignment for Actor, Lifeline, and Activation to improve connection clarity.

## Save, Import, and Export

1. Changes autosave to local IndexedDB on the same device.
2. Use **Export JSON** to save diagram data.
3. Use **Import JSON** to load previously exported diagram files.
4. Use **Export PNG** to save a canvas snapshot.

## Diagnostics and Guidance

- The diagnostics panel shows non-blocking UML/workflow warnings.
- Warnings help quality checks (for example missing start/end or too few key elements).
- Editing is never blocked by diagnostics.

## Guided Walkthrough

- The built-in tutorial appears on first load.
- Use **Start Tutorial** from the toolbar to replay it anytime.
- Use **Got it** to dismiss.
