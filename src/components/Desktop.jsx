import { useState, useEffect } from 'react';
import useStore from '../stores/useStore';
import Icon from './Icon';

const Desktop = () => {
  const { walletAddress, desktopState, addNote, disconnect } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddNote = () => {
    if (newNoteContent.trim()) {
      addNote(newNoteContent);
      setNewNoteContent('');
      setShowModal(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px, rgba(255,255,255,0.1)_1px,transparent_0)] bg-[size:40px_40px]" />
      </div>

      {/* Top Bar - macOS style */}
      <div className="glass-morphism bg-black/20 px-4 py-2 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-white/90">BioKey OS</span>
          <span className="text-xs text-white/60">|</span>
          <span className="text-xs text-white/70 font-mono">
            {walletAddress?.slice(0, 6)}...{walletAddress?.slice(-4)}
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-xs text-white/70">
            {currentTime.toLocaleTimeString()}
          </span>
          <button
            onClick={disconnect}
            className="text-xs bg-red-500/20 hover:bg-red-500/30 px-3 py-1 rounded-full 
                     border border-red-500/30 transition-all duration-200 hover:border-red-500/50"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Desktop Content */}
      <div className="h-[calc(100vh-45px)] p-6 relative">
        {/* Welcome Message */}
        <div className="absolute top-10 left-10 max-w-xs">
          <h2 className="text-2xl font-bold text-white text-shadow mb-2">
            Welcome back!
          </h2>
          <p className="text-white/70 text-sm">
            Your decentralized workspace is ready.
          </p>
        </div>

        {/* Desktop Icons Grid */}
        <div className="pt-20 pl-20">
          <div className="grid grid-cols-6 gap-6">
            {desktopState.notes.map(note => (
              <Icon key={note.id} note={note} />
            ))}
          </div>
        </div>

        {/* Add Note Floating Button */}
        <button
          onClick={() => setShowModal(true)}
          className="absolute bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 
                   rounded-full flex items-center justify-center shadow-2xl hover-lift
                   transition-all duration-300 group"
        >
          <svg 
            className="w-8 h-8 text-white transition-transform group-hover:rotate-90" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Modal for new note */}
      {showModal && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="glass-morphism rounded-2xl p-6 w-full max-w-md border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Create New Note</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <textarea
              className="w-full h-32 bg-black/30 border border-white/20 rounded-xl p-4 
                       text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50
                       transition-all duration-200 resize-none"
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
              placeholder="Type your thoughts here..."
            />
            
            <div className="flex justify-end space-x-3 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white 
                         transition-all duration-200 border border-white/20"
              >
                Cancel
              </button>
              <button
                onClick={handleAddNote}
                disabled={!newNoteContent.trim()}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 
                         hover:from-blue-700 hover:to-purple-700 text-white disabled:opacity-50 
                         disabled:cursor-not-allowed transition-all duration-200"
              >
                Create Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Desktop;