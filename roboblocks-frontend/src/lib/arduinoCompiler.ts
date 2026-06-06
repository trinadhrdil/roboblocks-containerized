export type BoardType = "uno" | "nano" | "nano_new";

export interface BoardConfig {
  label: string;
  baud: number;
  pageSize: number;
  maxFlash: number;
}

export const BOARD_CONFIGS: Record<BoardType, BoardConfig> = {
  uno: {
    label: "Arduino Uno",
    baud: 115200,
    pageSize: 128,
    maxFlash: 32256,
  },
  nano: {
    label: "Arduino Nano (old bootloader)",
    baud: 57600,
    pageSize: 128,
    maxFlash: 30720,
  },
  nano_new: {
    label: "Arduino Nano (new bootloader)",
    baud: 115200,
    pageSize: 128,
    maxFlash: 30720,
  },
};

const BACKEND_URL = "http://localhost:5000";

export interface CompileResult {
  hex: string;
  size: number;
  board: BoardType;
  flashUsed: number;
}

export async function compileSketch(
  sketchCode: string,
  board: BoardType,
): Promise<CompileResult> {
  try {
    const health = await fetch(`${BACKEND_URL}/health`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!health.ok) throw new Error("Server respond nahi kar raha");
  } catch {
    throw new Error(
      `Compile server nahi mila (${BACKEND_URL})\n` +
        `Server chala rahe ho? → node server.js`,
    );
  }

  const res = await fetch(`${BACKEND_URL}/compile`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code: sketchCode, board }),
    signal: AbortSignal.timeout(60000),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.details || data.error || "Compile failed");
  }

  return {
    hex: data.hex,
    size: data.size,
    board,
    flashUsed: data.flashUsed,
  };
}

export async function checkServer(): Promise<{
  ok: boolean;
  cliInstalled: boolean;
  error?: string;
}> {
  try {
    const [health, cli] = await Promise.all([
      fetch(`${BACKEND_URL}/health`, {
        signal: AbortSignal.timeout(3000),
      }).catch(() => null),
      fetch(`${BACKEND_URL}/check-cli`, {
        signal: AbortSignal.timeout(5000),
      }).catch(() => null),
    ]);

    if (!health?.ok) {
      return { ok: false, cliInstalled: false, error: "Server nahi mila" };
    }

    const cliData = cli ? await cli.json() : { ok: false };
    return { ok: true, cliInstalled: cliData.ok, error: cliData.error };
  } catch (err: any) {
    return { ok: false, cliInstalled: false, error: err.message };
  }
}
