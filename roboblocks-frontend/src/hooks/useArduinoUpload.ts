import { useState, useCallback } from "react";
import { BoardType, compileSketch } from "../lib/arduinoCompiler";
import { ArduinoFlasher } from "../lib/arduinoFlasher";

export type UploadStatus =
  | "idle"
  | "compiling"
  | "connecting"
  | "flashing"
  | "success"
  | "error";

export interface UploadState {
  status: UploadStatus;
  progress: number;
  message: string;
  error: string | null;
  compiledSize: number | null;

  board?: string;
  port?: string;
  deviceName?: string;
  vendorId?: string;
  productId?: string;
  flashPercent?: number;
}

export function useArduinoUpload() {
  const [state, setState] = useState<UploadState>({
    status: "idle",
    progress: 0,
    message: "",
    error: null,
    compiledSize: null,
  });

  const upload = useCallback(async (sketchCode: string, board: BoardType) => {
    const flasher = new ArduinoFlasher();

    setState({
      status: "compiling",
      progress: 5,
      message: "Compiling on the cloud...",
      error: null,
      compiledSize: null,
    });

    try {
      const compiled = await compileSketch(sketchCode, board);

      setState((prev) => ({
        ...prev,
        status: "connecting",
        progress: 30,
        message: `Compiled! (${compiled.size} bytes) — Select Port...`,
        compiledSize: compiled.size,
      }));

      const info = await flasher.connect(board);

      const maxFlash = board === "uno" ? 32256 : 30720;

      const flashPercent = Math.round((compiled.size / maxFlash) * 100);

      setState((prev) => ({
        ...prev,
        status: "flashing",
        progress: 35,
        message: "Connected! Flashing...",

        board,

        vendorId: info?.vendorId?.toString(),
        productId: info?.productId?.toString(),

        flashPercent,
      }));

      await flasher.flash(compiled.hex, (percent, message) => {
        setState((prev) => ({
          ...prev,
          progress: percent,
          message,
        }));
      });

      setState((prev) => ({
        ...prev,

        status: "success",
        progress: 100,

        message: "Upload successful! Arduino ready.",

        error: null,

        compiledSize: compiled.size,
      }));

      setTimeout(() => {
        setState((prev) =>
          prev.status === "success"
            ? { ...prev, status: "idle", progress: 0, message: "" }
            : prev,
        );
      }, 5000);
    } catch (err: any) {
      const errorMsg = err?.message || "Unknown error aaya, dobara try karo";

      setState((prev) => ({
        ...prev,
        status: "error",
        progress: 0,
        message: "Upload failed",
        error: errorMsg,
      }));

      await flasher.disconnect().catch(() => {});
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      status: "idle",
      progress: 0,
      message: "",
      error: null,
      compiledSize: null,

      board: undefined,
      port: undefined,
      deviceName: undefined,
      vendorId: undefined,
      productId: undefined,
      flashPercent: undefined,
    });
  }, []);

  return { ...state, upload, reset };
}
