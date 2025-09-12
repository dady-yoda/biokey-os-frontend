import useStore from '../stores/useStore';
import { useEffect, useState } from 'react';

const Login = () => {
  const connect = useStore(state => state.connect);
  const [isLoading, setIsLoading] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  useEffect(() => {
    setShowParticles(true);
  }, []);

  const handleConnect = async () => {
    setIsLoading(true);
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        connect(accounts[0]);
      } catch (error) {
        console.error("Connection error:", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      alert('Please install MetaMask to continue!');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Particles */}
      {showParticles && (
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${15 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>
      )}

      <div className="glass-morphism rounded-3xl p-10 shadow-2xl border border-white/20 relative overflow-hidden max-w-md w-full mx-4">
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 pointer-events-none" />
        
        <div className="relative z-10 text-center">
          {/* Animated Logo */}
          <div className="mb-8 animate-pulse">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl mx-auto flex items-center justify-center shadow-2xl">
              <span className="text-3xl text-white">🔑</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white text-shadow mb-2">
            BioKey OS
          </h1>
          <p className="text-white/80 text-lg mb-8">
            Your decentralized cloud desktop
          </p>

          <button
            onClick={handleConnect}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 
                     text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 
                     hover-lift disabled:opacity-50 disabled:cursor-not-allowed 
                     flex items-center justify-center space-x-3"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <span className="text-xl">🦊</span>
                <span>Connect MetaMask</span>
              </>
            )}
          </button>

          <p className="text-white/60 text-sm mt-6">
            Secure • Private • Decentralized
          </p>
        </div>
      </div>

      {/* Add the float animation to index.css */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Login;