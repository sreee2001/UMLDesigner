import type { DiagramTemplate } from "../models/diagram";

export const DIAGRAM_TEMPLATES: DiagramTemplate[] = [
  {
    id: "class-basic",
    name: "Class Diagram",
    category: "uml",
    family: "class",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: {
          title: "Customer",
          details: "+ id: string\n+ name: string",
          stereotype: "<<Entity>>",
          elementType: "class",
        },
      },
      {
        position: { x: 340, y: 0 },
        data: {
          title: "Order",
          details: "+ orderNo: string\n+ total: decimal",
          stereotype: "<<Entity>>",
          elementType: "class",
        },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "places", connectorType: "association" }],
  },
  {
    id: "sequence-basic",
    name: "Sequence Diagram",
    category: "uml",
    family: "sequence",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: {
          title: "Client",
          details: "sendRequest()",
          stereotype: "<<Actor>>",
          elementType: "actor",
        },
      },
      {
        position: { x: 340, y: 0 },
        data: {
          title: "API",
          details: "validate()\nprocess()",
          stereotype: "<<Service>>",
          elementType: "lifeline",
        },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "request()", connectorType: "messageSync" }],
  },
  {
    id: "activity-basic",
    name: "Activity Diagram",
    category: "uml",
    family: "activity",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: {
          title: "Start",
          details: "initial node",
          stereotype: "<<Initial>>",
          elementType: "start",
        },
      },
      {
        position: { x: 340, y: 0 },
        data: {
          title: "Action",
          details: "Process order",
          stereotype: "<<Action>>",
          elementType: "action",
        },
      },
      {
        position: { x: 680, y: 0 },
        data: {
          title: "Decision",
          details: "Approved?",
          stereotype: "<<Decision>>",
          elementType: "decision",
        },
      },
    ],
    seedEdges: [
      { source: "placeholder-1", target: "placeholder-2", label: "flow", connectorType: "workflowFlow" },
      { source: "placeholder-2", target: "placeholder-3", label: "flow", connectorType: "workflowFlow" },
    ],
  },
  {
    id: "state-basic",
    name: "State Diagram",
    category: "uml",
    family: "state",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: { title: "Idle", details: "waiting", stereotype: "<<State>>", elementType: "state" },
      },
      {
        position: { x: 300, y: 0 },
        data: { title: "Running", details: "active", stereotype: "<<State>>", elementType: "state" },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "start", connectorType: "transition" }],
  },
  {
    id: "usecase-basic",
    name: "Use Case Diagram",
    category: "uml",
    family: "usecase",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: { title: "Customer", details: "user role", stereotype: "<<Actor>>", elementType: "actor" },
      },
      {
        position: { x: 350, y: 0 },
        data: { title: "Place Order", details: "primary goal", stereotype: "<<UseCase>>", elementType: "usecase" },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "interacts", connectorType: "association" }],
  },
  {
    id: "component-basic",
    name: "Component Diagram",
    category: "architecture",
    family: "component",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: { title: "WebApp", details: "ui layer", stereotype: "<<Component>>", elementType: "component" },
      },
      {
        position: { x: 360, y: 0 },
        data: { title: "OrderService", details: "api layer", stereotype: "<<Component>>", elementType: "component" },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "depends", connectorType: "dependency" }],
  },
  {
    id: "deployment-basic",
    name: "Deployment Diagram",
    category: "architecture",
    family: "deployment",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: { title: "App Server", details: "runtime host", stereotype: "<<Node>>", elementType: "node" },
      },
      {
        position: { x: 360, y: 0 },
        data: { title: "Database", details: "postgres", stereotype: "<<Database>>", elementType: "database" },
      },
    ],
    seedEdges: [{ source: "placeholder-1", target: "placeholder-2", label: "deployed on", connectorType: "deploymentLink" }],
  },
  {
    id: "workflow-basic",
    name: "Workflow Process",
    category: "workflow",
    family: "workflow",
    seedNodes: [
      {
        position: { x: 0, y: 0 },
        data: {
          title: "Start",
          details: "Incoming trigger",
          stereotype: "<<Start>>",
          elementType: "start",
        },
      },
      {
        position: { x: 340, y: 0 },
        data: {
          title: "Review",
          details: "Validate and route",
          stereotype: "<<Task>>",
          elementType: "task",
        },
      },
      {
        position: { x: 680, y: 0 },
        data: {
          title: "Complete",
          details: "Notify stakeholders",
          stereotype: "<<End>>",
          elementType: "end",
        },
      },
    ],
    seedEdges: [
      { source: "placeholder-1", target: "placeholder-2", label: "next", connectorType: "workflowFlow" },
      { source: "placeholder-2", target: "placeholder-3", label: "next", connectorType: "workflowFlow" },
    ],
  },
];
