import React, { useState } from 'react';
import Poster from './components/Poster';
import Menu from './components/Menu';
import NfcTool from './components/NfcTool';
import NavBar from './components/NavBar';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.POSTER);

  return (
    <div className="min-h-screen bg-coffee-900 text-coffee-100 font-sans selection:bg-coffee-gold selection:text-coffee-900">
      
      <main className="pb-20">
        {view === ViewState.POSTER && (
          <Poster onOrderClick={() => setView(ViewState.MENU)} />
        )}
        
        {view === ViewState.MENU && (
          <Menu />
        )}
        
        {view === ViewState.NFC_TOOL && (
          <NfcTool />
        )}
      </main>

      <NavBar currentView={view} onChangeView={setView} />
      
    </div>
  );
};

export default App;