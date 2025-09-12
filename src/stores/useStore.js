import { create } from 'zustand'

const useStore = create((set, get) => ({
  // Authentication State
  walletAddress: null,
  isConnected: false,

  // Desktop State (this will be saved to MongoDB)
  desktopState: {
    notes: [] // We'll start with a simple notepad app state
  },

  // Actions
  connect: (address) => set({ walletAddress: address, isConnected: true }),
  disconnect: () => set({ walletAddress: null, isConnected: false, desktopState: { notes: [] } }),

  // Function to update the desktop state (and later save it)
  setDesktopState: (newState) => set({ desktopState: newState }),

  // Function to add a new note (example action)
  addNote: (noteContent) => {
    const newNote = {
      id: Date.now(), // simple unique id
      content: noteContent,
      position: { x: 100, y: 100 } // default position
    };
    set(state => ({
      desktopState: {
        ...state.desktopState,
        notes: [...state.desktopState.notes, newNote]
      }
    }));
  }
}));

export default useStore;