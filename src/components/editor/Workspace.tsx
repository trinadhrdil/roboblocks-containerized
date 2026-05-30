"use client";

import { useEffect, useRef } from "react";
import * as Blockly from "blockly";
import darkTheme from "@blockly/theme-dark";
import { toolbox } from "./Toolbox";

import "../../blockly";

interface Props {
  onGenerateCode: (code: string) => void; // sirf button click pe
  workspaceRef: React.MutableRefObject<Blockly.WorkspaceSvg | null>;
}

export default function Workspace({ onGenerateCode, workspaceRef }: Props) {
  const divRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!divRef.current) return;

    const workspace = Blockly.inject(divRef.current, {
      toolbox,
      scrollbars: true,
      trashcan: true,
      zoom: { controls: true, wheel: true, startScale: 1.0 },
      grid: { spacing: 20, length: 3, colour: "#2a2a2a", snap: true },
      theme: darkTheme,
      renderer: "zelos",
    });

    workspaceRef.current = workspace;

    return () => workspace.dispose();
  }, []);

  return (
    <div
      ref={divRef}
      className="w-full h-[calc(100vh-5rem)]"
      style={{ background: "#1e1e1e" }}
    />
  );
}
