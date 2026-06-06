export const devices = {
  "arduino-uno": {
    id: "arduino-uno",
    name: "Arduino Uno",
    preview: "/arduino-uno.png",

    categories: [
      "control",
      "logic",
      "variables",
      "gpio",
      "communication",
      "servo",
      "sensors",
    ],

    digitalPins: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],

    analogPins: ["A0", "A1", "A2", "A3", "A4", "A5"],
  },

  "arduino-nano": {
    id: "arduino-nano",
    name: "Arduino Nano",
    preview: "/arduino-nano.png",

    categories: [
      "control",
      "logic",
      "variables",
      "gpio",
      "communication",
      "servo",
      "sensors",
    ],

    digitalPins: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],

    analogPins: ["A0", "A1", "A2", "A3", "A4", "A5", "A6", "A7"],
  },

  esp32: {
    id: "esp32",
    name: "ESP32",
    preview: "/esp32.png",

    categories: [
      "control",
      "logic",
      "variables",
      "gpio",
      "communication",
      "servo",
      "sensors",
      "wifi",
      "bluetooth",
    ],

    digitalPins: [
      2, 4, 5, 12, 13, 14, 15, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33,
    ],

    analogPins: ["32", "33", "34", "35", "36", "39"],
  },

  esp8266: {
    id: "esp8266",
    name: "ESP8266",
    preview: "/esp8266.png",

    categories: [
      "control",
      "logic",
      "variables",
      "gpio",
      "communication",
      "wifi",
    ],

    digitalPins: [0, 1, 2, 3, 4, 5, 12, 13, 14, 15, 16],

    analogPins: ["A0"],
  },

  "raspberry-pico": {
    id: "raspberry-pico",
    name: "Raspberry Pi Pico",
    preview: "/raspberry-pi-pico.png",

    categories: [
      "control",
      "logic",
      "variables",
      "gpio",
      "communication",
      "servo",
      "sensors",
    ],

    digitalPins: Array.from({ length: 29 }, (_, i) => i),

    analogPins: ["GP26", "GP27", "GP28"],
  },
};
