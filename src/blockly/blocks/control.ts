import * as Blockly from "blockly";

Blockly.Blocks["start"] = {
  init(this: Blockly.Block) {
    this.appendDummyInput().appendField("Start");
    this.setNextStatement(true, null);
    this.setColour("#8B5CF6");
    this.setTooltip("Program starts from here");
    this.setDeletable(false);
  },
};

Blockly.Blocks["loop_forever"] = {
  init(this: Blockly.Block) {
    this.appendDummyInput().appendField("Loop Forever");
    this.appendStatementInput("DO").setCheck(null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#8B5CF6");
  },
};

Blockly.Blocks["delay"] = {
  init(this: Blockly.Block) {
    this.appendValueInput("DURATION")
      .setCheck("Number")
      .appendField("⏱ Delay (ms)");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour("#8B5CF6");
  },
};
