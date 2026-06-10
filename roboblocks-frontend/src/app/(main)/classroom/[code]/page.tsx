"use client";

import { useRef, useEffect } from "react";
import * as Blockly from "blockly";
import { useParams, useRouter } from "next/navigation";
import { useCollaboration } from "@/src/classroom/hooks/useCollaborator";
import { toolbox } from "@/src/components/editor/Toolbox";
import { roboTheme } from "@/src/components/editor/Workspace";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import ClassroomBlocks from "@/src/classroom/components/ClassroomBlocks";

function getOrCreateUserId(): string {
  const key = "roboblocks_uid";
  let uid = localStorage.getItem(key);
  if (!uid) {
    uid = Math.random().toString(36).substring(2, 10);
    localStorage.setItem(key, uid);
  }
  return uid;
}

function getUserName(): string {
  const key = "roboblocks_uname";
  let name = localStorage.getItem(key);
  if (!name) {
    name = `User_${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
    localStorage.setItem(key, name);
  }
  return name;
}

export default function CollabRoom() {
  const params = useParams();
  const code = params.code as string;
  const router = useRouter();

  const userId = getOrCreateUserId();
  const userName = getUserName();

  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const isRemote = useRef(false);

  const collab = useCollaboration({
    roomId: code!,
    userId,
    name: userName,
    onBlocksUpdated: (json) => {
      try {
        isRemote.current = true;

        if (workspaceRef.current) {
          workspaceRef.current.clear();

          Blockly.serialization.workspaces.load(json, workspaceRef.current);
        }
      } finally {
        setTimeout(() => {
          isRemote.current = false;
        }, 200);
      }
    },
    onInitialState: (json) => {
      try {
        isRemote.current = true;

        if (workspaceRef.current) {
          workspaceRef.current.clear();

          Blockly.serialization.workspaces.load(json, workspaceRef.current);
        }
      } finally {
        setTimeout(() => {
          isRemote.current = false;
        }, 200);
      }
    },
  });

  // Blockly workspace
  // useEffect(() => {
  // if (!blocklyRef.current) return;

  // const workspace = Blockly.inject(blocklyRef.current, {
  //   toolbox: {
  //     kind: "flyoutToolbox",
  //     contents: toolbox.contents[0].contents,
  //   },
  //   trashcan: true,

  //   scrollbars: true,

  //   renderer: "zelos",

  //   theme: roboTheme,

  //   zoom: {
  //     controls: true,
  //     wheel: true,
  //     startScale: 1,
  //     maxScale: 1.2,
  //     minScale: 0.7,
  //   },

  //   grid: {
  //     spacing: 20,
  //     length: 2,
  //     colour: "#27272a",
  //     snap: true,
  //   },
  // });

  // workspace.addChangeListener((event) => {
  //   if (event.type === Blockly.Events.BLOCK_DRAG) {
  //     const dragEvent = event as any;

  //     if (dragEvent.isStart) {
  //       workspace.getFlyout()?.setVisible(false);
  //     }
  //   }
  // });

  // const observer = new ResizeObserver(() => {
  //   if (workspaceRef.current) {
  //     Blockly.svgResize(workspaceRef.current);
  //   }
  // });

  // observer.observe(blocklyRef.current);

  // workspaceRef.current = workspace;

  // return () => {
  //   observer.disconnect();
  //   workspace.dispose();
  // };
  // }, []);

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col bg-background ">
      {/* ── Top bar ── */}
      <div className="flex items-center gap-3 p-4 bg-background border-b shrink-0">
        <Button variant="ghost" onClick={() => router.push("/classroom")}>
          <ArrowLeft /> Back
        </Button>

        {/* Room code */}
        <Badge>{code}</Badge>

        {/* Live dot */}
        <div className="flex items-center gap-1">
          <div
            className={`rounded-full size-2 ${collab.connected ? "bg-green-500" : "bg-red-500"}`}
          />
          <span
            className={`text-xs ${collab.connected ? "text-green-500" : "text-red-500"}`}
          >
            {collab.connected ? "Live" : "Connecting..."}
          </span>
        </div>

        {/* Users */}
        <div className="flex gap-1.5">
          {collab.users.map((u) => (
            <div
              key={u.userId}
              className={`px-2 py-1 rounded-full text-xs ${u.userId === userId ? "bg-blue-900/10 border-blue-500/30 text-blue-400" : "bg-slate-800 border-slate-700 text-slate-400"}`}
            >
              {u.name} {u.userId === userId ? "(you)" : ""}
            </div>
          ))}
        </div>
      </div>

      {/* ── Blocks panel ── */}
      <ClassroomBlocks
        workspaceRef={workspaceRef}
        isRemote={isRemote}
        onBlocksUpdated={collab.emitBlocks}
      />
    </div>
  );
}
