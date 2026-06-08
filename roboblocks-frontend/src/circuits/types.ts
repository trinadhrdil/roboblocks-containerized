export type ComponentType = "arduino" | "led";

export interface CircuitNodeData {
  label: string;
  componentType: ComponentType;
}
