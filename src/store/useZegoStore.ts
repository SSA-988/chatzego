import { create } from 'zustand';

interface ZegoState {
  isReady: boolean;
  setReady: (ready: boolean) => void;
}

export const useZegoStore = create<ZegoState>((set) => ({
  isReady: false,
  setReady: (ready) => set({ isReady: ready }),
}));