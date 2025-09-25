import { create } from "zustand";

// Yeh n do state ko manage krega ek user ki selected conversation ki aur dusra uske messages ki

const useConversation = create((set) => ({
    // Starting me to koi user select nhi hoga n jb app khulega to
  selectedConversation: null,
  setSelectedConversation: (selectedConversation) =>
    set({ selectedConversation }),
  messages: [],
  setMessage: (messages) => set({ messages }),
}));


export default useConversation;