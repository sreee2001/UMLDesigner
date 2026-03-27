import type { ConnectorType, DiagramFamily } from "./diagram";

export interface ElementPreset {
  id: string;
  title: string;
  stereotype: string;
  details: string;
  elementType: string;
}

export interface ConnectorPreset {
  type: ConnectorType;
  label: string;
  displayName: string;
}

export interface DiagramFamilySemantics {
  family: DiagramFamily;
  displayName: string;
  category: "uml" | "workflow" | "architecture";
  elements: ElementPreset[];
  connectors: ConnectorPreset[];
}

const classElements: ElementPreset[] = [
  { id: "class", title: "Class", stereotype: "<<Class>>", details: "+ id: string", elementType: "class" },
  { id: "interface", title: "Interface", stereotype: "<<Interface>>", details: "+ execute()", elementType: "interface" },
  { id: "abstract", title: "Abstract", stereotype: "<<Abstract>>", details: "+ abstractOp()", elementType: "abstract" },
  { id: "enum", title: "Enum", stereotype: "<<Enum>>", details: "A\nB\nC", elementType: "enum" },
  { id: "note", title: "Note", stereotype: "<<Note>>", details: "Design note", elementType: "note" },
];

const sequenceElements: ElementPreset[] = [
  { id: "actor", title: "Actor", stereotype: "<<Actor>>", details: "initiator", elementType: "actor" },
  { id: "lifeline", title: "Lifeline", stereotype: "<<Lifeline>>", details: "participant", elementType: "lifeline" },
  { id: "activation", title: "Activation", stereotype: "<<Activation>>", details: "processing", elementType: "activation" },
  { id: "fragment", title: "Fragment", stereotype: "<<alt/opt/loop>>", details: "control frame", elementType: "fragment" },
];

const activityElements: ElementPreset[] = [
  { id: "start", title: "Start", stereotype: "<<Initial>>", details: "entry", elementType: "start" },
  { id: "action", title: "Action", stereotype: "<<Action>>", details: "work item", elementType: "action" },
  { id: "decision", title: "Decision", stereotype: "<<Decision>>", details: "yes/no", elementType: "decision" },
  { id: "merge", title: "Merge", stereotype: "<<Merge>>", details: "join branches", elementType: "merge" },
  { id: "fork", title: "Fork", stereotype: "<<Fork>>", details: "parallel split", elementType: "fork" },
  { id: "join", title: "Join", stereotype: "<<Join>>", details: "parallel merge", elementType: "join" },
  { id: "end", title: "End", stereotype: "<<Final>>", details: "exit", elementType: "end" },
  { id: "data", title: "Data", stereotype: "<<Data>>", details: "object payload", elementType: "data" },
];

const stateElements: ElementPreset[] = [
  { id: "initial", title: "Initial", stereotype: "<<Initial>>", details: "entry", elementType: "initial" },
  { id: "state", title: "State", stereotype: "<<State>>", details: "state details", elementType: "state" },
  { id: "choice", title: "Choice", stereotype: "<<Choice>>", details: "guarded branch", elementType: "choice" },
  { id: "junction", title: "Junction", stereotype: "<<Junction>>", details: "merge path", elementType: "junction" },
  { id: "final", title: "Final", stereotype: "<<Final>>", details: "completion", elementType: "final" },
];

const useCaseElements: ElementPreset[] = [
  { id: "actor", title: "Actor", stereotype: "<<Actor>>", details: "external role", elementType: "actor" },
  { id: "usecase", title: "Use Case", stereotype: "<<UseCase>>", details: "goal", elementType: "usecase" },
  { id: "boundary", title: "System Boundary", stereotype: "<<Boundary>>", details: "system scope", elementType: "boundary" },
];

const componentElements: ElementPreset[] = [
  { id: "component", title: "Component", stereotype: "<<Component>>", details: "module", elementType: "component" },
  { id: "port", title: "Port", stereotype: "<<Port>>", details: "exposed endpoint", elementType: "port" },
  { id: "interface", title: "Interface", stereotype: "<<Interface>>", details: "contract", elementType: "interface" },
  { id: "database", title: "Database", stereotype: "<<Database>>", details: "persistence", elementType: "database" },
  { id: "queue", title: "Queue", stereotype: "<<Queue>>", details: "async channel", elementType: "queue" },
];

const deploymentElements: ElementPreset[] = [
  { id: "node", title: "Node", stereotype: "<<Node>>", details: "host", elementType: "node" },
  { id: "artifact", title: "Artifact", stereotype: "<<Artifact>>", details: "deployable", elementType: "artifact" },
  { id: "runtime", title: "Execution Env", stereotype: "<<ExecutionEnvironment>>", details: "runtime", elementType: "runtime" },
  { id: "database", title: "Database", stereotype: "<<Database>>", details: "storage node", elementType: "database" },
  { id: "external", title: "External System", stereotype: "<<External>>", details: "outside dependency", elementType: "external" },
];

const workflowElements: ElementPreset[] = [
  { id: "start", title: "Start", stereotype: "<<Start>>", details: "trigger", elementType: "start" },
  { id: "task", title: "Task", stereotype: "<<Task>>", details: "execute step", elementType: "task" },
  { id: "condition", title: "Condition", stereotype: "<<Condition>>", details: "branch", elementType: "condition" },
  { id: "data", title: "Data", stereotype: "<<Data>>", details: "payload", elementType: "data" },
  { id: "end", title: "End", stereotype: "<<End>>", details: "complete", elementType: "end" },
];

export const UML_SEMANTICS_BY_FAMILY: Record<DiagramFamily, DiagramFamilySemantics> = {
  class: {
    family: "class",
    displayName: "Class Diagram",
    category: "uml",
    elements: classElements,
    connectors: [
      { type: "association", label: "association", displayName: "Association" },
      { type: "aggregation", label: "aggregation", displayName: "Aggregation" },
      { type: "composition", label: "composition", displayName: "Composition" },
      { type: "inheritance", label: "inherits", displayName: "Inheritance" },
      { type: "dependency", label: "depends", displayName: "Dependency" },
    ],
  },
  sequence: {
    family: "sequence",
    displayName: "Sequence Diagram",
    category: "uml",
    elements: sequenceElements,
    connectors: [
      { type: "messageSync", label: "call()", displayName: "Sync Message" },
      { type: "messageAsync", label: "signal()", displayName: "Async Message" },
      { type: "dependency", label: "return", displayName: "Return" },
    ],
  },
  activity: {
    family: "activity",
    displayName: "Activity Diagram",
    category: "uml",
    elements: activityElements,
    connectors: [{ type: "workflowFlow", label: "flow", displayName: "Control Flow" }],
  },
  state: {
    family: "state",
    displayName: "State Diagram",
    category: "uml",
    elements: stateElements,
    connectors: [{ type: "transition", label: "event [guard] / action", displayName: "Transition" }],
  },
  usecase: {
    family: "usecase",
    displayName: "Use Case Diagram",
    category: "uml",
    elements: useCaseElements,
    connectors: [
      { type: "association", label: "interacts", displayName: "Association" },
      { type: "include", label: "<<include>>", displayName: "Include" },
      { type: "extend", label: "<<extend>>", displayName: "Extend" },
    ],
  },
  component: {
    family: "component",
    displayName: "Component Diagram",
    category: "architecture",
    elements: componentElements,
    connectors: [
      { type: "dependency", label: "depends", displayName: "Dependency" },
      { type: "association", label: "connects", displayName: "Connector" },
    ],
  },
  deployment: {
    family: "deployment",
    displayName: "Deployment Diagram",
    category: "architecture",
    elements: deploymentElements,
    connectors: [{ type: "deploymentLink", label: "deployed on", displayName: "Deployment Link" }],
  },
  workflow: {
    family: "workflow",
    displayName: "Workflow Diagram",
    category: "workflow",
    elements: workflowElements,
    connectors: [{ type: "workflowFlow", label: "next", displayName: "Flow" }],
  },
};
