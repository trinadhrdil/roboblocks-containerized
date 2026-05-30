"use client";

import { useEffect, useRef } from "react";
import * as Blockly from "blockly";
import { toolbox } from "@/src/components/editor/Toolbox";

export default function Workspace() {
  const blocklyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!blocklyRef.current) return;

    const workspace = Blockly.inject(
      blocklyRef.current,
      {
        toolbox,
        trashcan: true,
        zoom: {
          controls: true,
          wheel: true,
        },
      }
    );

    return () => {
      workspace.dispose();
    };
  }, []);

  return (
    <div
      ref={blocklyRef}
      className="h-[calc(100vh-4.5rem)] flex-1 w-full"
    />
  );
}