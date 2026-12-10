import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = {
  messages: string[];
};

type Actions = {
  saveMessage: (text: string) => void;
  deleteMessage: (text: string) => void;
};

export const useMessagesStore = create<State & Actions>()(
  persist(
    (set) => ({
      messages: [],
      saveMessage: (text) =>
        set((state) => ({ messages: [...state.messages, text] })),
      deleteMessage: (text) =>
        set((state) => ({
          messages: state.messages.filter((m) => m !== text),
        })),
    }),
    { name: "messages-storage" }
  )
);