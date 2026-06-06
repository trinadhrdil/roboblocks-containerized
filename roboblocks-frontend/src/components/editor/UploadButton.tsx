import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useArduinoUpload } from "@/src/hooks/useArduinoUpload";
import { BoardType } from "@/src/lib/arduinoCompiler";
import {
  Check,
  Loader,
  Plug,
  Upload,
  Zap,
  RotateCw,
  AlertTriangle,
} from "lucide-react";
import React from "react";

interface UploadButtonProps {
  sketchCode: string;
  board: BoardType;
}

const STATUS_ICONS: any = {
  idle: Upload,
  compiling: Loader,
  connecting: Plug,
  flashing: Zap,
  success: Check,
  error: RotateCw,
};

const STATUS_COLORS: Record<string, string> = {
  idle: "green",
  compiling: "#f59e0b",
  connecting: "#8b5cf6",
  flashing: "#06b6d4",
  success: "#22c55e",
  error: "#ef4444",
};

export function UploadButton({ sketchCode, board }: UploadButtonProps) {
  const {
    status,
    progress,
    message,
    error,
    compiledSize,
    vendorId,
    productId,
    flashPercent,
    upload,
    reset,
  } = useArduinoUpload();

  const isRunning = ["compiling", "connecting", "flashing"].includes(status);
  const color = STATUS_COLORS[status];
  const icon = STATUS_ICONS[status];

  const handleClick = () => {
    if (status === "error") {
      reset();
      return;
    }
    if (!isRunning) {
      upload(sketchCode, board);
    }
  };

  return (
    <div className="p-5 overflow-auto space-y-2">
      <Button
        className="w-full"
        onClick={handleClick}
        disabled={isRunning}
        style={{
          backgroundColor: isRunning ? "#2a2a2a" : color,
          cursor: isRunning ? "not-allowed" : "pointer",
        }}
      >
        <span
          style={{
            display: "inline-block",
            animation: isRunning ? "spin 1s linear infinite" : "none",
          }}
        >
          {React.createElement(icon)}
        </span>

        <span>
          {status === "idle" && "Upload to Arduino"}
          {status === "compiling" && "Compiling..."}
          {status === "connecting" && "Connecting..."}
          {status === "flashing" && "Flashing..."}
          {status === "success" && "Uploaded!"}
          {status === "error" && "Try Again!"}
        </span>
      </Button>

      {isRunning && (
        <Progress value={progress} color={color} className="w-full" />
      )}

      {message && (
        <Alert variant={status === "error" ? "destructive" : "default"}>
          {status === "error" && <AlertTriangle />}
          <AlertTitle className="warp-break-words text-sm">
            {message}
          </AlertTitle>
        </Alert>
      )}

      {compiledSize && (
        <p className="text-xs text-muted-foreground mt-2">
          Binary size: {compiledSize} bytes —{" "}
          {board === "uno"
            ? `${Math.round((compiledSize / 32256) * 100)}% of Uno`
            : `${Math.round((compiledSize / 30720) * 100)}% of Nano`}{" "}
          flash used
        </p>
      )}

      {vendorId && (
        <div className="mt-4 rounded-lg grid grid-cols-2 text-xs">
          {/* .. */}
          <p className="text-left">Board</p>
          <p className="text-right">{board}</p>

          {/* .. */}
          <p className="text-left">Vendor ID</p>
          <p className="text-right">0x{Number(vendorId).toString(16)}</p>

          {/* .. */}
          <p className="text-left">Product ID</p>
          <p className="text-right">0x{Number(productId).toString(16)}</p>

          {/* .. */}
          <p className="text-left">Flash Usage</p>
          <p className="text-right">{flashPercent}%</p>
        </div>
      )}

      {status === "error" && error && (
        <Alert variant={status === "error" ? "destructive" : "default"}>
          {status === "error" && <AlertTriangle />}
          <AlertTitle>Error</AlertTitle>
          <AlertDescription className="text-xs wrap-break-words whitespace-pre-wrap overflow-hidden">
            {error}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
