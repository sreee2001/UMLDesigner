# Changelog

All notable changes to this project are documented in this file.

## 2026-03-26

### Added

- Multi-family diagram support with templates for Class, Sequence, Activity, State, Use Case, Component, Deployment, and Workflow.
- Family-aware element palette driven by UML semantics metadata.
- Connector toolbar with typed UML connector options and inline edge label editing.
- Guided diagnostics panel with non-blocking UML and workflow warnings.
- Local-first persistence using IndexedDB with autosave and anonymous usage.
- Diagram lifecycle features: create, open/switch, rename, duplicate, and delete.
- JSON import/export and PNG export support.
- Guided tutorial experience with dismiss and restart options.
- Static-host-ready architecture and layered code organization (domain, application, infrastructure, presentation).
- Project documentation set: `README.md`, `QUICK_START.md`, and `TUTORIAL.md`.

### Changed

- Upgraded editor shell and side panels for improved contrast, usability, and workflow.
- Expanded persisted diagram metadata to include family, element type, and connector type details.
- Improved Playwright smoke coverage and artifact generation for visual review flows.

### Fixed

- Dashboard create flow now preserves selected template family when creating a blank diagram.
- Added safety handling so template-based creation does not proceed with an invalid/missing template.
- Sequence node bounds now normalize consistently for Actor, Lifeline, and Activation elements.
- Sequence connector handles were repositioned to align visually with element geometry, including Actor arm-level anchor placement.
