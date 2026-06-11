"use client";

import { useRef, useEffect, useState } from "react";
import * as Blockly from "blockly";
import { useParams, useRouter } from "next/navigation";
import { useCollaboration } from "@/src/classroom/hooks/useCollaborator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import ClassroomBlocks from "@/src/classroom/components/ClassroomBlocks";
import keycloak from "@/src/lib/keycloak";

export default function CollabRoom() {
  const params = useParams();
  const code = params.code as string;
  const router = useRouter();
  const [user, setUser] = useState<any>();

  useEffect(() => {
    const u = async () => {
      if (!keycloak?.authenticated) return;

      const user = await keycloak?.loadUserProfile();
      setUser(user);
    };
    u();
  }, []);

  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const isRemote = useRef(false);

  const collab = useCollaboration({
    roomId: code!,
    userId: user?.id,
    name: user?.username,
    onBlocksUpdated: (json) => {
      try {
        isRemote.current = true;

        if (workspaceRef.current && json) {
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

        if (workspaceRef.current && json) {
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
          {collab.users.map((u, index) => (
            <div
              key={index}
              className={`px-2 py-1 rounded-full text-xs ${u.userId === user?.id ? "bg-blue-900/10 border-blue-500/30 text-blue-400" : "bg-slate-800 border-slate-700 text-slate-400"}`}
            >
              {u.name} {u.userId === user?.id ? "(you)" : ""}
            </div>
          ))}
        </div>
      </div>

      {/* ── Blocks panel ── */}
      <ClassroomBlocks
        collab={collab}
        workspaceRef={workspaceRef}
        isRemote={isRemote}
        onBlocksUpdated={collab.emitBlocks}
        emitCursor={collab.emitCursor}
      />
    </div>
  );
}
