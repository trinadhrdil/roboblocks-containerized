import { create } from "zustand";

type CircuitStore = {
  isSimulatorRunning: boolean;
  setIsSimulatorRunning: (action: boolean) => void;
};

const useCircuitStore = create<CircuitStore>((set) => ({
  isSimulatorRunning: false,

  setIsSimulatorRunning: (action: boolean) =>
    set({ isSimulatorRunning: action }),
}));

export default useCircuitStore;
