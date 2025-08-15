import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import createSelectors from "./createSelectors ";

type globalStore = {
  example: string;
  setExample: (text: string) => void;
  reSetExmple: () => void;
};

const globalStore = create<globalStore>()(
  immer((set) => ({
    example: "这是一个使用zunstand的例子",
    setExample: (text) =>
      set((state) => {
        state.example = text;
      }),
    reSetExmple: () =>
      set((state) => {
        state.example = "这是一个使用zunstand的例子";
      }),
  }))
);

const useGlobalStore = createSelectors(globalStore);

export default useGlobalStore;
