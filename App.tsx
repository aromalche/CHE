
import React, { useState } from 'react';
import CharacterGrid from './components/CharacterGrid';
import FullScreenView from './components/FullScreenView';
import ScrollingView from './components/ScrollingView';
import { ViewMode } from './types';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedChar, setSelectedChar] = useState<string | null>(null);

  const handleSelect = (char: string) => {
    setSelectedChar(char);
    setViewMode('single');
  };

  const handleClose = () => {
    setSelectedChar(null);
    setViewMode('grid');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {viewMode === 'grid' && (
        <CharacterGrid 
          onSelect={handleSelect} 
          onScrollerMode={() => setViewMode('scroller')}
        />
      )}

      {viewMode === 'single' && selectedChar && (
        <FullScreenView 
          char={selectedChar} 
          onClose={handleClose} 
        />
      )}

      {viewMode === 'scroller' && (
        <ScrollingView 
          onClose={handleClose} 
        />
      )}

      {/* Persistent Footer */}
      {viewMode === 'grid' && (
        <footer className="mt-auto py-8 text-center text-slate-400 border-t border-slate-200">
          <p>© 2024 AlphaNum Kiosk • Interactive Learning Experience</p>
        </footer>
      )}
    </div>
  );
};

export default App;
