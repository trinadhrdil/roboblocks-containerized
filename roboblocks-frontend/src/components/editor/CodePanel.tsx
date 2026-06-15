"use client";

import Editor from "@monaco-editor/react";
import { UploadButton } from "./UploadButton";

interface Props {
  code: string;
}

export default function CodePanel({ code }: Props) {
  return (
    <div className="w-full h-full flex flex-col">
      <Editor
        height="70%"
        width="100%"
        language="cpp"
        theme="vs-light"
        value={code || "// Drag the blocks to generate code..."}
        options={{
          readOnly: false,
          minimap: { enabled: false },
          fontSize: 13,
          fontFamily: "JetBrains Mono, Fira Code, monospace",
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          padding: { top: 12 },
          folding: false,
        }}
      />

      <UploadButton sketchCode={code} board="uno" />
    </div>
  );
}
