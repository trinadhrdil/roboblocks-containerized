"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Blockly from "blockly";
import "../../blockly";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toolbox } from "@/src/components/editor/Toolbox";

interface Props {
  collab: any;
  workspaceRef: React.MutableRefObject<Blockly.WorkspaceSvg | null>;

  onBlocksUpdated: (json: any) => void;

  isRemote: React.MutableRefObject<boolean>;

  emitCursor: (data: { x: number; y: number }) => void;
}

export const roboTheme = Blockly.Theme.defineTheme("roboblocks", {
  base: Blockly.Themes.Zelos,

  componentStyles: {
    workspaceBackgroundColour: "#fafafa",
    toolboxBackgroundColour: "#ffffff",
    toolboxForegroundColour: "#09090b",

    flyoutBackgroundColour: "#ffffff",
    flyoutForegroundColour: "#09090b",
    flyoutOpacity: 1,

    scrollbarColour: "#e4e4e7",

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
  collab,
  workspaceRef,
  onBlocksUpdated,
  isRemote,
  emitCursor,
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

      scrollbars: false,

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
      console.log("EVENT:", event.type, event);
      if (
        event.type === Blockly.Events.SELECTED ||
        event.type === Blockly.Events.CLICK ||
        event.type === Blockly.Events.VIEWPORT_CHANGE
      ) {
        return;
      }

      if (isRemote.current) return;
      if (event.isUiEvent) return;

      timeoutRef.current = setTimeout(() => {
        const json = Blockly.serialization.workspaces?.save(workspace);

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

  const lastCursorSent = useRef(0);

  const handleMouseMove = (e: React.MouseEvent) => {
    const now = Date.now();

    if (now - lastCursorSent.current < 16) {
      return;
    }

    lastCursorSent.current = now;

    if (!workspaceRef.current) return;

    const metrics = workspaceRef.current.getMetrics();

    emitCursor({
      x: e.clientX + metrics.viewLeft,
      y: e.clientY + metrics.viewTop,
    });
  };

  useEffect(() => {
    let frame: number;

    const animate = () => {
      const container = document.getElementById("remote-cursors");

      if (!container) {
        frame = requestAnimationFrame(animate);

        return;
      }

      Object.values(collab.cursorsRef.current).forEach((cursor: any) => {
        let el = document.getElementById(`cursor-${cursor.userId}`);

        if (!el) {
          el = document.createElement("div");

          el.id = `cursor-${cursor.userId}`;

          el.style.position = "absolute";

          el.innerHTML = `
          <div
            style="
              background:#3b82f6;
              color:white;
              padding:2px 8px;
              border-radius:999px;
              font-size:12px;
              width:max-content;
            "
          >
            ${cursor.name}
          </div>

          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24"><path fill="#FFF" stroke="#000" stroke-width="2" d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.35Z"></path></svg>
        `;

          container.appendChild(el);
        }

        cursor.renderX += (cursor.targetX - cursor.renderX) * 0.25;

        cursor.renderY += (cursor.targetY - cursor.renderY) * 0.25;

        const metrics = workspaceRef.current?.getMetrics();

        if (!metrics) return;

        const screenX = cursor.renderX - metrics.viewLeft;

        const screenY = cursor.renderY - metrics.viewTop;

        el.style.transform = `translate3d(${screenX}px,${screenY}px,0)`;
      });

      frame = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(frame);
  }, [collab]);

  return (
    <div className="flex h-[calc(100vh-7rem)] overflow-hidden">
      {/* Categories */}
      <div className="w-56 border-r flex flex-col">
        <div className="p-3 border-r">
          <h3 className="font-semibold text-sm text-zinc-400 uppercase">
            Categories
          </h3>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {toolbox.contents.map((category: any) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  className={`w-full flex items-center p-2 px-3 justify-start gap-2 rounded-md transition-colors ${
                    selectedCategory.name === category.name
                      ? "text-white"
                      : "text-black"
                  }`}
                  style={{
                    backgroundColor:
                      selectedCategory.name === category.name
                        ? category.colour
                        : `${category.colour}20`,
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
                </button>
              );
            })}
          </div>
        </ScrollArea>
      </div>

      <div ref={blocklyRef} onMouseMove={handleMouseMove} className="flex-1" />

      {/* Cursor */}
      <div
        id="remote-cursors"
        className="pointer-events-none fixed top-10 inset-0 z-50"
      />
    </div>
  );
}
