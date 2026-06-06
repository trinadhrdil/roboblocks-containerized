import * as Blockly from "blockly";

const Arduino = new Blockly.Generator("Arduino");

function statementToCode(
  block: Blockly.Block,
  inputName: string,
  gen: Blockly.Generator,
): string {
  const targetBlock = block.getInputTargetBlock(inputName);
  if (!targetBlock) return "";

  const lines: string[] = [];
  let current: Blockly.Block | null = targetBlock;

  while (current) {
    const fn = gen.forBlock[current.type];
    if (fn) {
      const result = fn.call(gen, current, gen);
      if (typeof result === "string" && result.trim()) {
        lines.push(result.trim());
      }
    }
    current = current.getNextBlock();
  }

  return lines.join("\n");
}

function valueToCode(
  block: Blockly.Block,
  inputName: string,
  gen: Blockly.Generator,
): string {
  const targetBlock = block.getInputTargetBlock(inputName);
  if (!targetBlock) return "0";
  const fn = gen.forBlock[targetBlock.type];
  if (!fn) return "0";
  const result = fn.call(gen, targetBlock, gen);
  if (Array.isArray(result)) return result[0];
  return result || "0";
}

Arduino.workspaceToCode = function (workspace: Blockly.Workspace): string {
  const setupLines: string[] = [];
  const loopLines: string[] = [];
  const globals: Set<string> = new Set();
  const includes: Set<string> = new Set();
  const setupInjects: Set<string> = new Set();

  (Arduino as any)._globals = globals;
  (Arduino as any)._includes = includes;
  (Arduino as any)._setupInjects = setupInjects;

  const topBlocks = workspace.getTopBlocks(true);

  for (const block of topBlocks) {
    if (block.type !== "arduino_start") continue;

    let next = block.getNextBlock();

    while (next) {
      if (next.type === "arduino_loop") {
        const body = statementToCode(next, "DO", Arduino);
        body.split("\n").forEach((line) => {
          if (line.trim()) loopLines.push("  " + line.trim());
        });
      } else {
        const fn = Arduino.forBlock[next.type];
        if (fn) {
          const result = fn.call(Arduino, next, Arduino);
          if (typeof result === "string" && result.trim()) {
            setupLines.push("  " + result.trim());
          }
        }
      }
      next = next.getNextBlock();
    }
  }

  const injectedLines = [...setupInjects].map((line) => "  " + line);

  const parts: string[] = [];

  if (includes.size > 0) {
    parts.push([...includes].join("\n"));
    parts.push("");
  }

  if (globals.size > 0) {
    parts.push([...globals].join("\n"));
    parts.push("");
  }

  parts.push("void setup() {");
  if (injectedLines.length > 0) parts.push(...injectedLines);
  if (setupLines.length > 0) parts.push(...setupLines);
  if (injectedLines.length === 0 && setupLines.length === 0) {
    parts.push("  // setup code here");
  }
  parts.push("}");
  parts.push("");
  parts.push("void loop() {");
  if (loopLines.length > 0) parts.push(...loopLines);
  else parts.push("  // loop code here");
  parts.push("}");

  return parts.join("\n");
};

Arduino.forBlock["arduino_start"] = function () {
  return "";
};

Arduino.forBlock["arduino_loop"] = function (block, gen) {
  return statementToCode(block, "DO", gen as Blockly.Generator);
};

Arduino.forBlock["arduino_delay"] = function (block) {
  const ms = block.getFieldValue("MS") || "1000";
  return `delay(${ms});`;
};

Arduino.forBlock["arduino_digital_write"] = function (block, gen) {
  const pin = block.getFieldValue("PIN");
  const value = block.getFieldValue("VALUE");
  (gen as any)._setupInjects?.add(`pinMode(${pin}, OUTPUT);`);
  return `digitalWrite(${pin}, ${value});`;
};

Arduino.forBlock["arduino_analog_read"] = function (block) {
  const pin = block.getFieldValue("PIN");
  return [`analogRead(${pin})`, 0];
};

Arduino.forBlock["arduino_serial_print"] = function (block, gen) {
  (gen as any)._setupInjects?.add(`Serial.begin(9600);`);
  const text = block.getFieldValue("TEXT");
  return `Serial.println("${text}");`;
};

Arduino.forBlock["arduino_variable_set"] = function (block, gen) {
  const name = block.getFieldValue("VAR_NAME");
  const value = valueToCode(block, "VALUE", gen as Blockly.Generator);
  (gen as any)._globals?.add(`int ${name};`);
  return `${name} = ${value};`;
};

Arduino.forBlock["arduino_variable_get"] = function (block) {
  const name = block.getFieldValue("VAR_NAME");
  return [name, 0];
};

Arduino.forBlock["arduino_if"] = function (block, gen) {
  const condition = valueToCode(block, "CONDITION", gen as Blockly.Generator);
  const body = statementToCode(block, "DO", gen as Blockly.Generator);
  const indented = body
    .split("\n")
    .map((l) => "  " + l)
    .join("\n");
  return `if (${condition}) {\n${indented}\n}`;
};

Arduino.forBlock["arduino_number"] = function (block) {
  const num = block.getFieldValue("NUM");
  return [num, 0];
};

Arduino.forBlock["arduino_compare"] = function (block, gen) {
  const a = valueToCode(block, "A", gen as Blockly.Generator);
  const op = block.getFieldValue("OP");
  const b = valueToCode(block, "B", gen as Blockly.Generator);
  return [`${a} ${op} ${b}`, 0];
};

export { Arduino as arduinoGenerator };
