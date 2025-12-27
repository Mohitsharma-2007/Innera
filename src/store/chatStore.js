import { create } from 'zustand';

export const useChatStore = create((set) => ({
    activeSession: null,
    messages: [],
    currentBot: null,

    setActiveSession: (session) => set({ activeSession: session }),
    setMessages: (messages) => set({ messages }),
    addMessage: (message) => set((state) => ({
        messages: [...state.messages, message]
    })),
    setCurrentBot: (bot) => set({ currentBot: bot }),
    clearChat: () => set({ messages: [], activeSession: null }),
}));
