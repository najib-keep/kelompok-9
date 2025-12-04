import React from 'react';
import { ViewState } from '../types';

interface PosterProps {
  onOrderClick: () => void;
}

const Poster: React.FC<PosterProps> = ({ onOrderClick }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] p-6 relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-10 right-10 w-24 h-24 border-t-2 border-r-2 border-white/10 opacity-50"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 border-b-2 border-l-2 border-white/10 opacity-50"></div>

      {/* Main Content */}
      <div className="z-10 text-center w-full max-w-md animate-fade-in-up">
        
        <p className="text-white/80 tracking-[0.3em] text-sm mb-2 uppercase font-sans font-bold italic">
          It's Time For
        </p>
        
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 font-sans tracking-tighter drop-shadow-lg">
          COFFEE
        </h1>

        <div className="relative w-64 h-64 mx-auto mb-8 group cursor-pointer" onClick={onOrderClick}>
            {/* Circle Badge */}
            <div className="absolute -top-4 -left-8 bg-coffee-gold text-coffee-900 rounded-full w-24 h-24 flex flex-col items-center justify-center z-20 shadow-xl border-4 border-coffee-900 rotate-[-12deg] hover:rotate-0 transition-transform duration-300">
                <span className="text-2xl font-bold leading-none">30%</span>
                <span className="text-sm font-bold uppercase">OFF</span>
            </div>

            {/* Cup Image Placeholder */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-coffee-800 to-black p-2 shadow-2xl relative overflow-hidden ring-4 ring-white/5">
                <img 
                    src="https://picsum.photos/400/400?grayscale" 
                    alt="Coffee Cup" 
                    className="w-full h-full object-cover rounded-full opacity-90 hover:scale-110 transition-transform duration-700"
                />
                 <div className="absolute inset-0 bg-black/20 rounded-full pointer-events-none"></div>
            </div>
            
            {/* Steam Animation (Simple CSS Visual) */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex space-x-2 opacity-50">
                <div className="w-1 h-8 bg-white/20 rounded-full blur-sm animate-pulse delay-75"></div>
                <div className="w-1 h-12 bg-white/20 rounded-full blur-sm animate-pulse delay-150"></div>
                <div className="w-1 h-8 bg-white/20 rounded-full blur-sm animate-pulse delay-300"></div>
            </div>
        </div>

        <button 
            onClick={onOrderClick}
            className="bg-coffee-gold text-coffee-900 font-bold py-3 px-8 rounded-full uppercase tracking-widest hover:bg-white transition-colors duration-300 shadow-[0_0_15px_rgba(212,175,55,0.3)]"
        >
          Order Now
        </button>

        <div className="mt-12 flex justify-between items-end border-t border-white/10 pt-4">
            <div className="text-left">
                <div className="flex flex-col gap-1">
                    <div className="w-8 h-1 bg-white/20 mb-1"></div>
                    <div className="w-8 h-1 bg-white/20 mb-1"></div>
                    <div className="w-8 h-1 bg-white/20"></div>
                </div>
            </div>
            
            <div className="text-right">
                <span className="block bg-coffee-gold text-coffee-900 text-xs font-bold px-3 py-1 rounded-full mb-1 w-max ml-auto">
                    OPEN
                </span>
                <p className="text-white/70 text-sm font-sans tracking-wider">
                    8 am to 10 pm<br/>Daily
                </p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Poster;