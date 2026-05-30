import * as Blockly from "blockly";

export const registerDelayBlock = () => {
  Blockly.Blocks["delay"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("Delay")
        .appendField(
          new Blockly.FieldNumber(
            1000,
            0,
            Infinity
          ),
          "TIME"
        )
        .appendField("ms");

      this.setPreviousStatement(
        true,
        null
      );

      this.setNextStatement(
        true,
        null
      );

      this.setColour("#8B5CF6");
    },
  };
};