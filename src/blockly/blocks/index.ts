import * as Blockly from "blockly";

export const registerBlocks = () => {
  Blockly.Blocks["arduino_start"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField("Start");
      this.setNextStatement(true, null);
      this.setColour("#22c55e");
      this.setTooltip("Program starts here");
      this.setDeletable(false);
    },
  };

  Blockly.Blocks["arduino_loop"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField("Loop Forever");
      this.appendStatementInput("DO").setCheck(null).appendField("do");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#8b5cf6");
    },
  };

  Blockly.Blocks["arduino_delay"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Delay")
        .appendField(new Blockly.FieldNumber(1000, 0), "MS")
        .appendField("ms");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f59e0b");
    },
  };

  Blockly.Blocks["arduino_digital_write"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Digital Write pin")
        .appendField(
          new Blockly.FieldDropdown([
            ["2", "2"],
            ["3", "3"],
            ["4", "4"],
            ["5", "5"],
            ["6", "6"],
            ["7", "7"],
            ["8", "8"],
            ["9", "9"],
            ["10", "10"],
            ["11", "11"],
            ["12", "12"],
            ["13", "13"],
          ]),
          "PIN",
        )
        .appendField(
          new Blockly.FieldDropdown([
            ["HIGH", "HIGH"],
            ["LOW", "LOW"],
          ]),
          "VALUE",
        );
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#ef4444");
    },
  };

  Blockly.Blocks["arduino_analog_read"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Analog Read pin")
        .appendField(
          new Blockly.FieldDropdown([
            ["A0", "A0"],
            ["A1", "A1"],
            ["A2", "A2"],
            ["A3", "A3"],
            ["A4", "A4"],
            ["A5", "A5"],
          ]),
          "PIN",
        );
      this.setOutput(true, "Number");
      this.setColour("#ef4444");
    },
  };

  Blockly.Blocks["arduino_variable_set"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Set var")
        .appendField(new Blockly.FieldTextInput("myVar"), "VAR_NAME");
      this.appendValueInput("VALUE").setCheck("Number").appendField("=");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#f59e0b");
    },
  };

  Blockly.Blocks["arduino_variable_get"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Get var")
        .appendField(new Blockly.FieldTextInput("myVar"), "VAR_NAME");
      this.setOutput(true, "Number");
      this.setColour("#f59e0b");
    },
  };

  Blockly.Blocks["arduino_if"] = {
    init(this: Blockly.Block) {
      this.appendValueInput("CONDITION")
        .setCheck("Boolean")
        .appendField("If");
      this.appendStatementInput("DO").setCheck(null).appendField("do");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#3b82f6");
    },
  };

  Blockly.Blocks["arduino_serial_print"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput()
        .appendField("Serial Print")
        .appendField(new Blockly.FieldTextInput("Hello"), "TEXT");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour("#10b981");
    },
  };

  Blockly.Blocks["arduino_number"] = {
    init(this: Blockly.Block) {
      this.appendDummyInput().appendField(new Blockly.FieldNumber(0), "NUM");
      this.setOutput(true, "Number");
      this.setColour("#64748b");
    },
  };

  Blockly.Blocks["arduino_compare"] = {
    init(this: Blockly.Block) {
      this.appendValueInput("A").setCheck("Number");
      this.appendDummyInput().appendField(
        new Blockly.FieldDropdown([
          ["==", "=="],
          ["!=", "!="],
          [">", ">"],
          ["<", "<"],
          [">=", ">="],
          ["<=", "<="],
        ]),
        "OP",
      );
      this.appendValueInput("B").setCheck("Number");
      this.setOutput(true, "Boolean");
      this.setColour("#3b82f6");
      this.setInputsInline(true);
    },
  };
};
