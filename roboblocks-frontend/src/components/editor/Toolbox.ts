import { AudioWaveform, Cable, Cpu, Power, Variable } from "lucide-react";

export const toolbox = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Control",
      icon: Power,
      colour: "#22c55e",
      contents: [
        { kind: "block", type: "arduino_start" },
        { kind: "block", type: "arduino_loop" },
        { kind: "block", type: "arduino_delay" },
      ],
    },
    {
      kind: "category",
      name: "GPIO",
      icon: Cable,
      colour: "#ef4444",
      contents: [
        { kind: "block", type: "arduino_digital_write" },
        { kind: "block", type: "arduino_analog_read" },
      ],
    },
    {
      kind: "category",
      name: "Variables",
      icon: Variable,
      colour: "#f59e0b",
      contents: [
        { kind: "block", type: "arduino_variable_set" },
        { kind: "block", type: "arduino_variable_get" },
        { kind: "block", type: "arduino_number" },
      ],
    },
    {
      kind: "category",
      name: "Logic",
      icon: Cpu,
      colour: "#3b82f6",
      contents: [
        { kind: "block", type: "arduino_if" },
        { kind: "block", type: "arduino_compare" },
      ],
    },
    {
      kind: "category",
      name: "Communication",
      icon: AudioWaveform,
      colour: "#10b981",
      contents: [{ kind: "block", type: "arduino_serial_print" }],
    },
  ],
};
