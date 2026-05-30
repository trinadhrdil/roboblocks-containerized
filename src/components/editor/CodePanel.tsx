"use client";

import Editor from "@monaco-editor/react";

interface Props {
  code: string;
}

export default function CodePanel({ code }: Props) {
  return (
    <Editor
      height="100%"
      language="cpp"
      theme="vs-dark"
      value={code || "// Drag the blocks to generate code..."}
      options={{
        readOnly: true,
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
  );
}
