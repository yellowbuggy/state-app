import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 10 })),
  decrease: () => set((state) => ({ count: state.count - 10 })),
  reset: () => set({ count: 0 }),
}));

export default useCounterStore;

