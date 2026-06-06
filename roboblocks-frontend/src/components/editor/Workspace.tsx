"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Blockly from "blockly";
import { toolbox } from "./Toolbox";
import "../../blockly";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";

interface Props {
  onGenerateCode: (code: string) => void;
  workspaceRef: React.MutableRefObject<Blockly.WorkspaceSvg | null>;
}

const roboTheme = Blockly.Theme.defineTheme("roboblocks", {
  base: Blockly.Themes.Zelos,

  componentStyles: {
    workspaceBackgroundColour: "#09090b",
    toolboxBackgroundColour: "#18181b",
    toolboxForegroundColour: "#fafafa",
    flyoutBackgroundColour: "#27272a",
    flyoutForegroundColour: "#fafafa",
    flyoutOpacity: 1,
    scrollbarColour: "#52525b",
    insertionMarkerColour: "#06b6d4",
    insertionMarkerOpacity: 0.3,
    selectedGlowColour: "#38bdf8",
    markerColour: "#38bdf8",
    cursorColour: "#38bdf8",
  },

  fontStyle: {
    family: "Inter",
    weight: "600",
    size: 13,
  },
} as any);

export default function Workspace({ workspaceRef }: Props) {
  const blocklyRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(toolbox.contents[0]);

  useEffect(() => {
    if (!blocklyRef.current) return;

    const workspace = Blockly.inject(blocklyRef.current, {
      toolbox: {
        kind: "flyoutToolbox",
        contents: [],
      },
      trashcan: true,

      renderer: "zelos",

      theme: roboTheme,

      zoom: {
        controls: true,
        wheel: true,
        startScale: 1,
        maxScale: 1.2,
        minScale: 0.7,
      },

      grid: {
        spacing: 20,
        length: 2,
        colour: "#27272a",
        snap: true,
      },
    });

    workspaceRef.current = workspace;

    return () => workspace.dispose();
  }, []);

  const addBlock = (type: string) => {
    if (!workspaceRef.current) return;

    Blockly.serialization.blocks.append(
      {
        type,
      },
      workspaceRef.current,
    );
  };

  const filteredBlocks = selectedCategory.contents.filter((block: any) =>
    block.type.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Categories */}
      <div className="w-56 border-r border-zinc-800 bg-zinc-950 flex flex-col">
        <div className="p-3 border-b border-zinc-800">
          <h3 className="font-semibold text-sm text-zinc-400 uppercase">
            Categories
          </h3>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {toolbox.contents.map((category: any) => {
              const Icon = category.icon;

              return (
                <Button
                  key={category.name}
                  variant={
                    selectedCategory.name === category.name
                      ? "secondary"
                      : "ghost"
                  }
                  className="w-full justify-start gap-2"
                  onClick={() => setSelectedCategory(category)}
                >
                  <Icon size={16} />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Flyout */}
      <div className="w-80 border-r border-zinc-800 bg-zinc-900 flex flex-col">
        <div className="p-3 border-b border-zinc-800">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-3 text-zinc-500" />

            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search blocks..."
              className="pl-9"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-3">
            {filteredBlocks.map((block: any) => (
              <div
                key={block.type}
                onClick={() => addBlock(block.type)}
                className="
              cursor-pointer
              rounded-xl
              border
              border-zinc-700
              bg-zinc-800
              px-4
              py-3
              text-sm
              font-medium
              capitalize
              transition-all
              hover:bg-zinc-700
              hover:border-zinc-500
            "
              >
                {block.type.replace("arduino_", "").replaceAll("_", " ")}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Blockly Workspace */}
      <div ref={blocklyRef} className="flex-1" />
    </div>
  );
}
