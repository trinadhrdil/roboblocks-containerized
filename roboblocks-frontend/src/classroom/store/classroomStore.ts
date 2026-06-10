import { create } from "zustand";

type ClassroomStore = {
  roomId: string;
  readonly: boolean;
  participants: any[];
  blocklyJson: string;
  nodes: any[];
  edges: any[];
  isSimulatorRunning: boolean;
  setIsSimulatorRunning: (action: boolean) => void;
};

export const useClassroomStore = create<ClassroomStore>((set) => ({
  roomId: "",

  readonly: false,

  participants: [],

  blocklyJson: "",

  nodes: [],

  edges: [],

  setRoomId: (roomId: string) => set({ roomId }),

  setReadonly: (readonly: boolean) => set({ readonly }),

  setBlocklyJson: (blocklyJson: string) => set({ blocklyJson }),

  setNodes: (nodes: any[]) => set({ nodes }),

  setEdges: (edges: any[]) => set({ edges }),

  setParticipants: (participants: any[]) => set({ participants }),

  isSimulatorRunning: false,

  setIsSimulatorRunning: (action: boolean) =>
    set({ isSimulatorRunning: action }),
}));
