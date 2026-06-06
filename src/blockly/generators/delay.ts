import * as Blockly from "blockly";

export const generateDelayCode = (
  block: Blockly.Block
) => {
  const time =
    block.getFieldValue("TIME");

  return `delay(${time});`;
};