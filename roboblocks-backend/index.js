const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 5000;

const ALLOWED_ORIGINS = [
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
      callback(new Error(`CORS blocked: ${origin}`));
    },
  }),
);

app.use(express.json({ limit: "2mb" }));

const BOARDS = {
  uno: {
    fqbn: "arduino:avr:uno",
    maxFlash: 32256,
    label: "Arduino Uno",
  },
  nano: {
    fqbn: "arduino:avr:nano:cpu=atmega328old",
    maxFlash: 30720,
    label: "Arduino Nano (old bootloader)",
  },
  nano_new: {
    fqbn: "arduino:avr:nano:cpu=atmega328",
    maxFlash: 30720,
    label: "Arduino Nano (new bootloader)",
  },
};

app.get("/health", (req, res) => {
  res.json({ status: "ok", version: "1.0.0" });
});

app.get("/check-cli", (req, res) => {
  exec("arduino-cli version", (err, stdout) => {
    if (err) {
      return res.status(500).json({
        ok: false,
        error: "arduino-cli installed nahi hai. README dekho.",
      });
    }
    res.json({ ok: true, version: stdout.trim() });
  });
});

app.post("/compile", async (req, res) => {
  const { code, board } = req.body;

  console.log("code", code);
  console.log("board", board);

  if (!code || typeof code !== "string") {
    return res.status(400).json({ error: "code field missing ya invalid hai" });
  }
  if (!board || !BOARDS[board]) {
    return res.status(400).json({
      error: `Invalid board. Valid options: ${Object.keys(BOARDS).join(", ")}`,
    });
  }

  const boardConfig = BOARDS[board];

  const sketchId = crypto.randomBytes(8).toString("hex");
  const sketchDir = path.join(os.tmpdir(), `roboblocks_${sketchId}`);
  const outputDir = path.join(sketchDir, "output");
  const sketchName = `roboblocks_${sketchId}`;
  const sketchFile = path.join(sketchDir, `${sketchName}.ino`);

  try {
    fs.mkdirSync(sketchDir, { recursive: true });
    fs.mkdirSync(outputDir, { recursive: true });

    fs.writeFileSync(sketchFile, code, "utf8");

    console.log(`[${sketchId}] Compiling for ${boardConfig.label}...`);

    const cmd = [
      "arduino-cli compile",
      `--fqbn "${boardConfig.fqbn}"`,
      `--output-dir "${outputDir}"`,
      `"${sketchDir}"`,
    ].join(" ");

    const result = await runCommand(cmd, 60000);

    console.log("result", result);

    if (result.error) {
      console.error(`[${sketchId}] Compile error:`, result.stderr);
      return res.status(422).json({
        error: "Compile failed",
        details: cleanCompileError(result.stderr),
      });
    }

    const hexFile = fs.readdirSync(outputDir).find((f) => f.endsWith(".hex"));

    if (!hexFile) {
      return res.status(500).json({ error: "HEX file not generated" });
    }

    const hexPath = path.join(outputDir, hexFile);
    const hexContent = fs.readFileSync(hexPath, "utf8");

    const size = calculateHexSize(hexContent);
    console.log(
      `[${sketchId}] Compile OK — ${size} bytes (${Math.round((size / boardConfig.maxFlash) * 100)}% flash)`,
    );

    if (size > boardConfig.maxFlash) {
      return res.status(422).json({
        error: `Sketch is very large: ${size} bytes (max ${boardConfig.maxFlash} bytes for ${boardConfig.label})`,
      });
    }

    res.json({
      hex: hexContent,
      size,
      board,
      label: boardConfig.label,
      flashUsed: Math.round((size / boardConfig.maxFlash) * 100),
    });
  } catch (err) {
    console.error(`[${sketchId}] Unexpected error:`, err);
    res.status(500).json({ error: "Server error: " + err.message });
  } finally {
    setTimeout(() => {
      try {
        fs.rmSync(sketchDir, { recursive: true, force: true });
      } catch {}
    }, 1000);
  }
});

function runCommand(cmd, timeout = 30000) {
  return new Promise((resolve) => {
    exec(cmd, { timeout }, (error, stdout, stderr) => {
      resolve({ error, stdout, stderr });
    });
  });
}

function calculateHexSize(hexString) {
  return hexString
    .split("\n")
    .filter((l) => l.startsWith(":") && parseInt(l.substring(7, 9), 16) === 0)
    .reduce((sum, l) => sum + parseInt(l.substring(1, 3), 16), 0);
}

function cleanCompileError(stderr) {
  if (!stderr) return "Unknown compile error";
  const lines = stderr.split("\n").filter((l) => {
    return (
      l.includes("error:") ||
      l.includes("warning:") ||
      l.includes("undefined") ||
      l.includes("expected")
    );
  });
  return lines.length > 0
    ? lines.slice(0, 5).join("\n")
    : stderr.substring(0, 500);
}

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   RoboBlocks Compile Server            ║
║   http://localhost:${PORT}               ║
╚════════════════════════════════════════╝

Endpoints:
  GET  /health      → server status
  GET  /check-cli   → arduino-cli check
  POST /compile     → C++ → HEX compile
  `);
});
