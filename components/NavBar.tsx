import React from 'react';
import { ViewState } from '../types';
import { Home, Coffee, Settings } from 'lucide-react';

interface NavBarProps {
    currentView: ViewState;
    onChangeView: (view: ViewState) => void;
}

const NavBar: React.FC<NavBarProps> = ({ currentView, onChangeView }) => {
    const getButtonClass = (view: ViewState) => `
        flex flex-col items-center justify-center w-full h-full space-y-1
        ${currentView === view ? 'text-coffee-gold' : 'text-white/40 hover:text-white/70'}
        transition-colors duration-200
    `;

    return (
        <div className="fixed bottom-0 left-0 w-full h-20 bg-neutral-900 border-t border-white/10 z-50 px-6 pb-4">
            <div className="flex justify-between items-center h-full max-w-lg mx-auto">
                <button 
                    onClick={() => onChangeView(ViewState.POSTER)}
                    className={getButtonClass(ViewState.POSTER)}
                >
                    <Home size={24} strokeWidth={currentView === ViewState.POSTER ? 2.5 : 2} />
                    <span className="text-[10px] uppercase tracking-wider font-sans">Poster</span>
                </button>
                
                <button 
                    onClick={() => onChangeView(ViewState.MENU)}
                    className={getButtonClass(ViewState.MENU)}
                >
                    <Coffee size={24} strokeWidth={currentView === ViewState.MENU ? 2.5 : 2} />
                    <span className="text-[10px] uppercase tracking-wider font-sans">Menu</span>
                </button>

                <button 
                    onClick={() => onChangeView(ViewState.NFC_TOOL)}
                    className={getButtonClass(ViewState.NFC_TOOL)}
                >
                    <Settings size={24} strokeWidth={currentView === ViewState.NFC_TOOL ? 2.5 : 2} />
                    <span className="text-[10px] uppercase tracking-wider font-sans">Connect</span>
                </button>
            </div>
        </div>
    );
};

export default NavBar;