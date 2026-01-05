
import React, { useEffect, useState } from 'react';
import { getCharacterFact } from '../services/geminiService';
import { GeminiFact } from '../types';

interface FullScreenViewProps {
  char: string;
  onClose: () => void;
}

const FullScreenView: React.FC<FullScreenViewProps> = ({ char, onClose }) => {
  const [fact, setFact] = useState<GeminiFact | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFact() {
      setLoading(true);
      const data = await getCharacterFact(char);
      setFact(data);
      setLoading(false);
    }
    loadFact();
  }, [char]);

  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(char);
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-white overflow-hidden">
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 bg-white/10 hover:bg-white/20 rounded-full p-4 transition-colors z-10"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="text-center space-y-8 animate-slide-in w-full">
        <div 
          onClick={speak}
          className="text-[35vh] sm:text-[45vh] font-extrabold leading-none cursor-pointer hover:scale-105 transition-transform select-none"
        >
          {char}
        </div>

        <div className="max-w-2xl px-6 mx-auto">
          {loading ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-4 h-4 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
          ) : fact && (
            <div className="space-y-4 bg-white/5 p-8 rounded-3xl backdrop-blur-md border border-white/10 shadow-2xl">
              <h2 className="text-3xl font-bold uppercase tracking-widest">{fact.example}</h2>
              <p className="text-xl opacity-80 leading-relaxed italic">"{fact.fact}"</p>
              <button 
                onClick={speak}
                className="mt-4 bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-slate-200 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.983 5.983 0 01-1.414 4.243 1 1 0 01-1.415-1.415A3.983 3.983 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                </svg>
                Listen
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FullScreenView;
