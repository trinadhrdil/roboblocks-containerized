import { create } from "zustand";

import { serialization } from "blockly";
import { saveProject } from "../lib/projectStorage";

interface EditorStore {
  activeProject: any | null;

  loadProject: (project: any) => void;

  updateWorkspaceState: (workspace: any) => void;

  generatedCode: string;
  setGeneratedCode: (code: string) => void;
}

export const useEditorStore = create<EditorStore>((set, get) => ({
  activeProject: null,
  generatedCode: "",

  loadProject: (project) => {
    set({ activeProject: project });
  },

  updateWorkspaceState: (workspace) => {
    const project = get().activeProject;
    if (!project) return;

    const state = serialization.workspaces.save(workspace);

    const updated: any = {
      ...project,
      workspaceState: state,
      updatedAt: Date.now(),
    };

    set({ activeProject: updated });
    saveProject(updated);
  },

  setGeneratedCode: (code) => set({ generatedCode: code }),
}));
