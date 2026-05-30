import * as Blockly from "blockly";

Blockly.Blocks["serial_begin"] = {
  init(this: Blockly.Block) {
    this.appendDummyInput().appendField("Serial Begin");
    this.setNextStatement(true, null);
    this.setColour("#8B5CF6");
    this.setTooltip("Serial communication start");
    this.setDeletable(false);
  },
};

Blockly.Blocks["serial_print"] = {
  init(this: Blockly.Block) {
    this.appendDummyInput().appendField("Serial Print");
    this.appendStatementInput("DO").setCheck(null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#8B5CF6");
  },
};
