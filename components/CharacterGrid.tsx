
import React from 'react';
import { ALPHABETS, NUMBERS } from '../constants';

interface CharacterGridProps {
  onSelect: (char: string) => void;
  onScrollerMode: () => void;
}

const CharacterGrid: React.FC<CharacterGridProps> = ({ onSelect, onScrollerMode }) => {
  const renderGrid = (items: string[], title: string) => (
    <div className="mb-16">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] whitespace-nowrap">{title}</h2>
        <div className="h-px bg-slate-200 w-full"></div>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-5">
        {items.map((char) => (
          <button
            key={char}
            onClick={() => onSelect(char)}
            className="bg-black text-white aspect-square rounded-[2rem] flex items-center justify-center text-4xl font-extrabold shadow-xl hover:bg-slate-900 transition-all transform hover:-translate-y-2 active:scale-90"
          >
            {char}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-8 flex flex-col min-h-screen">
      <header className="text-center mb-16 mt-12 space-y-3">
        <h1 className="text-6xl font-black text-black tracking-tighter">ALPHANUM KIOSK</h1>
        <div className="flex justify-center gap-2">
            <span className="w-12 h-1 bg-black rounded-full"></span>
            <span className="w-4 h-1 bg-black rounded-full"></span>
            <span className="w-2 h-1 bg-black rounded-full"></span>
        </div>
        <p className="text-slate-400 font-medium tracking-tight">Interactive Learning • Full Screen Focus • Text Scroller</p>
      </header>

      <main className="flex-grow">
        {renderGrid(ALPHABETS, "The Alphabets")}
        {renderGrid(NUMBERS, "The Numbers")}
      </main>

      <footer className="flex justify-center mt-12 mb-20">
        <button 
          onClick={onScrollerMode}
          className="group relative bg-black text-white font-black py-6 px-16 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-all transform hover:scale-105 active:scale-95 flex items-center gap-4 text-2xl"
        >
          <div className="absolute inset-0 rounded-[2.5rem] border-4 border-black group-hover:scale-110 group-hover:opacity-0 transition-all duration-500"></div>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          OPEN TEXT SCROLLER
        </button>
      </footer>
    </div>
  );
};

export default CharacterGrid;
