import * as Blockly from 'blockly'

Blockly.Blocks['pin_mode'] = {
  init(this: Blockly.Block) {
    this.appendDummyInput()
      .appendField('Pin Mode')
      .appendField(
        new Blockly.FieldDropdown([
          ['2', '2'], ['3', '3'], ['4', '4'],
          ['5', '5'], ['13', '13']
        ]),
        'PIN'
      )
      .appendField(
        new Blockly.FieldDropdown([
          ['OUTPUT', 'OUTPUT'],
          ['INPUT', 'INPUT'],
          ['INPUT_PULLUP', 'INPUT_PULLUP'],
        ]),
        'MODE'
      )
    this.setPreviousStatement(true, null)
    this.setNextStatement(true, null)
    this.setColour('#EF4444')
  }
}

Blockly.Blocks['digital_write'] = {
  init(this: Blockly.Block) {
    this.appendDummyInput()
      .appendField('Digital Write pin')
      .appendField(
        new Blockly.FieldDropdown([
          ['2', '2'], ['3', '3'], ['4', '4'],
          ['5', '5'], ['13', '13']
        ]),
        'PIN'
      )
      .appendField('value')
      .appendField(
        new Blockly.FieldDropdown([
          ['HIGH', 'HIGH'],
          ['LOW', 'LOW'],
        ]),
        'VALUE'
      )
    this.setPreviousStatement(true, null)
    this.setNextStatement(true, null)
    this.setColour('#EF4444')
  }
}

Blockly.Blocks['digital_read'] = {
  init(this: Blockly.Block) {
    this.appendDummyInput()
      .appendField('Digital Read pin')
      .appendField(
        new Blockly.FieldDropdown([
          ['2', '2'], ['3', '3'], ['7', '7'], ['13', '13']
        ]),
        'PIN'
      )
    this.setOutput(true, 'Number')    
    this.setColour('#EF4444')
  }
}

Blockly.Blocks['analog_read'] = {
  init(this: Blockly.Block) {
    this.appendDummyInput()
      .appendField('Analog Read pin')
      .appendField(
        new Blockly.FieldDropdown([
          ['A0', 'A0'], ['A1', 'A1'],
          ['A2', 'A2'], ['A3', 'A3'],
        ]),
        'PIN'
      )
    this.setOutput(true, 'Number')
    this.setColour('#EF4444')
  }
}

Blockly.Blocks['analog_write'] = {
  init(this: Blockly.Block) {
    this.appendDummyInput()
      .appendField('Analog Write pin')
      .appendField(
        new Blockly.FieldDropdown([
          ['3', '3'], ['5', '5'], ['6', '6'],
          ['9', '9'], ['10', '10'], ['11', '11'],
        ]),
        'PIN'
      )
    this.appendValueInput('VALUE')
      .setCheck('Number')
      .appendField('value')
    this.setPreviousStatement(true, null)
    this.setNextStatement(true, null)
    this.setColour('#EF4444')
  }
}