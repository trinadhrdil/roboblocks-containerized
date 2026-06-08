import { Edge } from "reactflow";

export function validateLed(
  ledId: string,
  edges: Edge[],
) {
  const positiveConnected = edges.some(
    (edge) =>
      edge.target === ledId &&
      edge.targetHandle === "positive" &&
      edge.sourceHandle === "13",
  );

  const negativeConnected = edges.some(
    (edge) =>
      edge.target === ledId &&
      edge.targetHandle === "negative" &&
      edge.sourceHandle === "GND",
  );

  console.log(positiveConnected, negativeConnected);

  if (!positiveConnected) {
    return {
      valid: false,
      message:
        "LED positive terminal must connect to Pin 13",
    };
  }

  if (!negativeConnected) {
    return {
      valid: false,
      message:
        "LED negative terminal must connect to GND",
    };
  }

  return {
    valid: true,
    message: "LED circuit valid",
  };
}