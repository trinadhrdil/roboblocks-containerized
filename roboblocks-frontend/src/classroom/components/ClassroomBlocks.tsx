"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Blockly from "blockly";
import "../../blockly";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toolbox } from "@/src/components/editor/Toolbox";

interface Props {
  workspaceRef: React.MutableRefObject<Blockly.WorkspaceSvg | null>;
  onBlocksUpdated: (json: any) => void;
  isRemote: React.MutableRefObject<boolean>;
}

export const roboTheme = Blockly.Theme.defineTheme("roboblocks", {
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

export default function ClassroomBlocks({
  workspaceRef,
  onBlocksUpdated,
  isRemote,
}: Props) {
  const blocklyRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(toolbox.contents[0]);

  useEffect(() => {
    if (!blocklyRef.current) return;

    const workspace = Blockly.inject(blocklyRef.current, {
      toolbox: {
        kind: "flyoutToolbox",
        contents: toolbox.contents[0].contents,
      },
      trashcan: true,

      scrollbars: true,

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

    workspace.addChangeListener((event) => {
      if (
        event.type === Blockly.Events.SELECTED ||
        event.type === Blockly.Events.CLICK ||
        event.type === Blockly.Events.VIEWPORT_CHANGE
      ) {
        return;
      }
      if (isRemote.current) return;
      if (event.isUiEvent) return;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        const json = Blockly.serialization.workspaces.save(workspace);

        console.log("EMITTING", json);

        onBlocksUpdated(json);
      }, 100);
    });

    const observer = new ResizeObserver(() => {
      if (workspaceRef.current) {
        Blockly.svgResize(workspaceRef.current);
      }
    });

    observer.observe(blocklyRef.current);

    workspaceRef.current = workspace;

    return () => {
      observer.disconnect();
      workspace.dispose();
    };
  }, []);

  const filteredBlocks = selectedCategory.contents.filter((block: any) =>
    block.type.toLowerCase().includes(search.toLowerCase()),
  );

  const showCategory = (category: any) => {
    if (!workspaceRef.current) return;

    const flyout = workspaceRef.current.getFlyout();

    if (!flyout) return;

    flyout.show(category.contents);
  };

  return (
    <div className="flex h-[calc(100vh-7rem)] overflow-hidden">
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
                  variant="ghost"
                  size="lg"
                  className="w-full justify-start gap-2 text-white transition-all"
                  style={{
                    backgroundColor:
                      selectedCategory.name === category.name
                        ? category.colour
                        : category.colour + "15",
                  }}
                  onClick={() => {
                    setSelectedCategory(category);
                    showCategory(category);
                  }}
                >
                  <Icon
                    size={16}
                    style={{
                      color:
                        selectedCategory.name === category.name
                          ? "white"
                          : category.colour,
                      transition: "all 0.2s",
                      transform:
                        selectedCategory.name === category.name
                          ? "scale(1.3) rotate(-7deg)"
                          : "scale(1)",
                    }}
                  />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      {/* Blockly Workspace */}
      <div ref={blocklyRef} className="flex-1" />
    </div>
  );
}
