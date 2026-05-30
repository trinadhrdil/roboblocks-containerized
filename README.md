# RoboBlocks — Visual Block Coding Platform for Microcontrollers

## A modern web application where users can visually program microcontrollers using drag-and-drop blocks.

## Screenshots

| Dashboard                                 | Editor                              |
| ----------------------------------------- | ----------------------------------- |
| ![Dashboard](./screenshots/dashboard.png) | ![Editor](./screenshots/editor.png) |

---

## Installation Steps

**Prerequisites:** Node.js v18+, npm v9+

```bash
# 1. Clone the repo
git clone https://github.com/randeep-rdil/RoboBlocks.git
cd RoboBlocks

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Production build
npm run build && npm start
```

---

## Project Structure

```
roboblocks/
├── app/
│   ├── page.tsx                  # Dashboard
│   └── editor/page.tsx           # Editor page
│
├── src/
│   ├── blockly/
│   │   ├── blocks/index.ts       # All block definitions
│   │   ├── generators/arduino.ts # Arduino C++ code generator
│   │   ├── toolbox.ts            # Toolbox config
│   │   └── index.ts              # Register all blocks
│   │
│   ├── components/
│   │   ├── editor/
│   │   │   ├── Workspace.tsx     # Blockly workspace
│   │   │   └── CodePanel.tsx     # Monaco editor
│   │   └── dashboard/
│   │
│   ├── config/
│   │   └── devices.ts            # Device definitions
│   │
│   ├── store/
│   │   └── useEditorStore.ts     # Zustand global state
│   │
│   ├── lib/
│   │   └── projectStorage.ts     # localStorage helpers
│   │

```

---

## Features Implemented

- **Dashboard** — Create, open, and delete projects with a clean dark UI
- **Device Selection** — Choose from Arduino Uno, Nano, ESP32, ESP8266, Raspberry Pi Pico
- **Drag-and-Drop Workspace** — Blockly-powered block editor with dark theme
- **8 Core Blocks** — Start, Loop, Delay, Digital Write, Analog Read, Variables, If Condition, Serial Print
- **Arduino C++ Code Generator** — Converts blocks to valid Arduino code on button click
- **Monaco Editor Preview** — Syntax-highlighted C++ code panel (read-only)
- **Save / Load Projects** — Projects saved to localStorage, persist across sessions

---

## Known Limitations

- Real device upload requires Chrome browser + HTTPS
- Workspace state is not saved between sessions (only project metadata is saved)
- Mobile drag-and-drop has limited Blockly support

---

## Tech Stack

| Category         | Technology                             |
| ---------------- | -------------------------------------- |
| Framework        | Next.js 15, React 19, TypeScript       |
| Styling          | Tailwind CSS, shadcn/ui |
| Block Editor     | Blockly, @blockly/theme-dark           |
| Code Preview     | Monaco Editor (@monaco-editor/react)   |
| State Management | Zustand                                |
| Storage          | localStorage                           |
| Icons            | Lucide React                           |

---

<div align="center">
Built for RoboBlocks Frontend Assessment
</div>
