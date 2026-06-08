import { SimulatorInput } from "./types";
import { validateLed } from "./validators/ledValidator";

export function simulateCircuit({ nodes, edges }: SimulatorInput) {
  const result = {
    success: true,

    messages: [] as string[],

    componentStates: {} as Record<string, any>,
  };

  for (const node of nodes) {
    if (node.type === "led") {
      const validation = validateLed(node.id, edges);

      if (!validation.valid) {
        result.success = false;

        result.messages.push(validation.message);

        result.componentStates[node.id] = { on: false };

        continue;
      }

      result.componentStates[node.id] = {
        on: true,
      };
    }
  }

  return result;
}
