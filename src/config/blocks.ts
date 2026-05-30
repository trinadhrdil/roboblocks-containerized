export const blocks = {
  control: [
    "start",
    "loop_forever",
    "delay",
  ],

  logic: [
    "controls_if",
    "logic_compare",
    "logic_boolean",
  ],

  variables: [
    "variables_set",
    "variables_get",
  ],

  gpio: [
    "pin_mode",
    "digital_write",
    "digital_read",
    "analog_read",
    "analog_write",
  ],

  communication: [
    "serial_begin",
    "serial_print",
  ],

  servo: [
    "servo_attach",
    "servo_write",
  ],

  sensors: [
    "ultrasonic_distance",
    "dht11_read",
    "ldr_read",
  ],

  wifi: [
    "wifi_connect",
    "http_get",
    "http_post",
  ],

  bluetooth: [
    "bluetooth_begin",
    "bluetooth_send",
  ],
};