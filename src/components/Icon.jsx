const Icon = ({ note, onDoubleClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="group relative">
      <button
        onDoubleClick={onDoubleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex flex-col items-center w-20 transition-all duration-300 transform hover:scale-110"
      >
        {/* Icon Container */}
        <div className="relative">
          <div className={`w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 
                         rounded-2xl flex items-center justify-center shadow-2xl 
                         border-2 border-yellow-300/50 transition-all duration-300
                         group-hover:border-yellow-200 group-hover:shadow-3xl ${
                           isHovered ? 'animate-pulse' : ''
                         }`}>
            <svg 
              className="w-8 h-8 text-white drop-shadow" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          
          {/* Glow effect on hover */}
          {isHovered && (
            <div className="absolute inset-0 bg-yellow-400/20 blur-xl rounded-2xl" />
          )}
        </div>

        {/* Label */}
        <span className="text-white text-xs font-medium mt-2 text-shadow bg-black/30 px-2 py-1 rounded-full 
                        transition-all duration-300 group-hover:bg-black/50">
          Note #{note.id.toString().slice(-4)}
        </span>
      </button>

      {/* Tooltip on hover */}
      {isHovered && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2">
          <div className="bg-black/80 text-white text-xs px-2 py-1 rounded border border-white/20">
            Double-click to open
          </div>
        </div>
      )}
    </div>
  );
};

export default Icon;