
import React, { useState, useEffect, useRef } from 'react';

interface ScrollingViewProps {
  onClose: () => void;
}

const ScrollingView: React.FC<ScrollingViewProps> = ({ onClose }) => {
  const [text, setText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [speed, setSpeed] = useState(2500); // Duration of the glide animation in ms
  const timerRef = useRef<number | null>(null);

  const startScrolling = () => {
    if (!text) return;
    setIsPlaying(true);
    setCurrentIndex(0);
  };

  const stopScrolling = () => {
    setIsPlaying(false);
    if (timerRef.current) window.clearTimeout(timerRef.current);
  };

  useEffect(() => {
    if (isPlaying && currentIndex < text.length) {
      // We set a timeout equal to the animation speed to move to the next character
      timerRef.current = window.setTimeout(() => {
        setCurrentIndex(prev => prev + 1);
      }, speed);
    } else if (currentIndex >= text.length) {
      setIsPlaying(false);
    }

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [isPlaying, currentIndex, text, speed]);

  const currentChar = text[currentIndex] || '';
  const isComplete = text && currentIndex >= text.length && !isPlaying;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col text-white">
      <div className="p-6 flex justify-between items-center bg-slate-900/80 backdrop-blur-md border-b border-white/5 z-20">
        <h2 className="text-2xl font-bold tracking-tight">Right-to-Left Scroller</h2>
        <button 
          onClick={onClose}
          className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {!isPlaying && !isComplete ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-xl mx-auto w-full space-y-8 animate-slide-in-custom">
          <div className="w-full space-y-2">
            <label className="text-slate-400 font-semibold uppercase tracking-widest text-xs">Enter Word or Sentence</label>
            <input 
              autoFocus
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. HELLO WORLD"
              className="w-full bg-slate-900 border-2 border-slate-800 p-6 rounded-2xl text-4xl font-bold uppercase text-center focus:outline-none focus:border-white transition-all placeholder:text-slate-700 text-white"
            />
          </div>

          <div className="w-full space-y-4">
            <div className="flex justify-between text-slate-400 text-sm font-medium">
              <span>Fast</span>
              <span>Slide Duration: {(speed / 1000).toFixed(1)}s</span>
              <span>Slow</span>
            </div>
            <input 
              type="range" 
              min="1000" 
              max="5000" 
              step="500"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-white"
            />
          </div>

          <button 
            onClick={startScrolling}
            disabled={!text}
            className="w-full bg-white text-black font-extrabold py-6 rounded-2xl text-2xl shadow-xl transition-all active:scale-95 hover:bg-slate-200 disabled:opacity-30"
          >
            START GLIDING
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center relative bg-black overflow-hidden">
          {isPlaying && currentChar && (
            <div 
              key={currentIndex}
              style={{ animationDuration: `${speed}ms` }}
              className="absolute inset-0 flex items-center justify-center text-[60vh] font-black uppercase animate-glide-rl select-none"
            >
              {currentChar === ' ' ? '␣' : currentChar}
            </div>
          )}

          {isComplete && (
            <div className="text-center space-y-8 animate-slide-in-custom px-6 z-10">
              <h1 className="text-7xl font-extrabold text-white">Message Complete</h1>
              <p className="text-3xl text-slate-400 font-mono tracking-wider">"{text}"</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={startScrolling}
                  className="bg-white text-black px-12 py-5 rounded-2xl text-xl font-bold shadow-lg transition-all hover:bg-slate-200"
                >
                  Replay Animation
                </button>
                <button 
                  onClick={() => { setText(''); setIsPlaying(false); setCurrentIndex(0); }}
                  className="bg-slate-800 hover:bg-slate-700 px-12 py-5 rounded-2xl text-xl font-bold shadow-lg transition-all"
                >
                  New Message
                </button>
              </div>
            </div>
          )}

          {isPlaying && (
            <button 
              onClick={stopScrolling}
              className="absolute bottom-12 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 border border-white/20 transition-all z-10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              STOP
            </button>
          )}

          {isPlaying && (
            <div className="absolute top-28 w-full px-12 z-10">
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-300"
                  style={{ width: `${((currentIndex + 1) / text.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-center mt-3 text-slate-500 font-mono tracking-widest text-xs uppercase">
                Now showing: {currentIndex + 1} of {text.length}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScrollingView;
