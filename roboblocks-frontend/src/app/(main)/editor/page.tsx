"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useEditorStore } from "@/src/store/useEditorStore";
import { arduinoGenerator } from "@/src/blockly";
import * as Blockly from "blockly";
import { Play, Save, ChevronLeft, Cpu } from "lucide-react";
import { devices } from "@/src/config/devices";
import { saveProject } from "@/src/lib/projectStorage";
import Workspace from "@/src/components/editor/Workspace";
import CodePanel from "@/src/components/editor/CodePanel";
import { Button } from "@/components/ui/button";

export default function EditorPage() {
  const router = useRouter();
  const project = useEditorStore((s) => s.activeProject);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const [code, setCode] = useState("// Drag Blocks and Click Generate...");

  useEffect(() => {
    if (!project) router.push("/");
  }, [project]);

  if (!project) return null;

  const device = devices[project.deviceId as keyof typeof devices];

  const handleGenerate = () => {
    if (!workspaceRef.current) return;
    const generated = arduinoGenerator.workspaceToCode(workspaceRef.current);
    setCode(generated);
  };

  const handleSave = () => {
    if (!project) return;
    saveProject({ ...project, updatedAt: Date.now() });
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#0f0f0f] text-white overflow-hidden">
      <nav className="h-12 bg-[#1a1a1a] border-b-2 border-primary flex items-center px-4 gap-4 shrink-0">
        <Button variant="ghost" onClick={() => router.push("/")}>
          <ChevronLeft size={16} /> Back
        </Button>

        <div className="w-px h-5 bg-gray-700" />

        <span className="font-semibold text-sm">{project.name}</span>

        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-400 text-xs font-medium">
          <Cpu size={12} />
          {device?.name}
        </div>

        <div className="flex-1" />

        <Button onClick={handleSave} variant="outline">
          <Save size={14} />
          Save
        </Button>

        <Button onClick={handleGenerate}>
          <Play size={14} />
          Generate Code
        </Button>
      </nav>

      <div className="flex flex-1 overflow-hidden w-full">
        <div className="flex-1 overflow-hidden w-full">
          <Workspace workspaceRef={workspaceRef} onGenerateCode={setCode} />
        </div>

        <div className="w-[400px] flex flex-col shrink-0">
          <div className="h-8 bg-[#111] flex items-center px-4 shrink-0 border-b border-[#222]">
            <span className="text-[11px] text-gray-500 font-mono tracking-widest">
              ARDUINO C++
            </span>
          </div>

          <div className="flex-1 overflow-hidden flex flex-col justify-center items-center">
            <CodePanel code={code} />
          </div>
        </div>
      </div>
    </div>
  );
}
