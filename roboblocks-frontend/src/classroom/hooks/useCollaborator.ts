"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { io, Socket } from "socket.io-client";

const SERVER = "http://localhost:5000";

export interface CollabUser {
  userId: string;
  name: string;
}

interface UseCollaborationOptions {
  roomId: string;
  userId: string;
  name: string;
  onBlocksUpdated: (json: any) => void;

  onInitialState: (json: any, components: unknown[]) => void;
}

export function useCollaboration({
  roomId,
  userId,
  name,
  onBlocksUpdated,
  onInitialState,
}: UseCollaborationOptions) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [users, setUsers] = useState<CollabUser[]>([]);

  useEffect(() => {
    const socket = io(SERVER, { transports: ["websocket"] });
    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("join_room", { roomId, userId, name });
    });

    socket.on("disconnect", () => setConnected(false));

    socket.on("room_state", ({ blocksJson, users: u }) => {
      setUsers(u);
      onInitialState(blocksJson, []);
    });

    socket.on("users_updated", ({ users: u }) => setUsers(u));
    socket.on("blocks_updated", ({ json }) => onBlocksUpdated(json));

    return () => {
      socket.disconnect();
    };
  }, [roomId, userId, name]);

  const emitBlocks = useCallback((json: any) => {
    socketRef.current?.emit("blocks_update", { json });
  }, []);

  return { connected, users, emitBlocks };
}
