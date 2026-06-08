import { Edge, Node } from "reactflow";

export interface SimulationResult {
  success: boolean;

  messages: string[];

  componentStates: Record<
    string,
    {
      on?: boolean;
    }
  >;
}

export interface SimulatorInput {
  nodes: Node[];
  edges: Edge[];
}