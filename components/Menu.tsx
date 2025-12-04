import React, { useEffect, useState } from 'react';
import { CoffeeItem, AiRecommendation } from '../types';
import { generateDailySpecial } from '../services/geminiService';
import { Plus, Coffee, Sparkles, Loader2 } from 'lucide-react';

const MENU_ITEMS: CoffeeItem[] = [
    { id: '1', name: 'Espresso', price: 3.50, description: 'Single shot of pure energy.', image: 'https://picsum.photos/100/100?random=1' },
    { id: '2', name: 'Cappuccino', price: 4.50, description: 'Equal parts espresso, milk, and foam.', image: 'https://picsum.photos/100/100?random=2' },
    { id: '3', name: 'Latte', price: 4.75, description: 'Creamy milk with a shot of espresso.', image: 'https://picsum.photos/100/100?random=3' },
    { id: '4', name: 'Mocha', price: 5.00, description: 'Chocolate infused latte.', image: 'https://picsum.photos/100/100?random=4' },
    { id: '5', name: 'Cold Brew', price: 4.25, description: 'Steeped for 12 hours.', image: 'https://picsum.photos/100/100?random=5' },
];

const Menu: React.FC = () => {
    const [special, setSpecial] = useState<AiRecommendation | null>(null);
    const [loadingSpecial, setLoadingSpecial] = useState(false);

    useEffect(() => {
        const fetchSpecial = async () => {
            setLoadingSpecial(true);
            try {
                const result = await generateDailySpecial();
                setSpecial(result);
            } catch (e) {
                console.error(e);
            } finally {
                setLoadingSpecial(false);
            }
        };
        fetchSpecial();
    }, []);

    return (
        <div className="pb-24 pt-6 px-4 max-w-lg mx-auto">
            <h2 className="text-3xl font-serif text-coffee-gold mb-6 text-center italic">Our Selection</h2>

            {/* AI Special Card */}
            <div className="bg-gradient-to-r from-neutral-800 to-neutral-900 border border-coffee-gold/30 rounded-xl p-5 mb-8 relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Sparkles size={60} />
                </div>
                
                <h3 className="text-xs font-bold uppercase tracking-widest text-coffee-gold mb-2 flex items-center gap-2">
                    <Sparkles size={14} /> 
                    AI Barista's Pick
                </h3>

                {loadingSpecial ? (
                    <div className="flex items-center justify-center h-20 text-white/50 gap-2">
                        <Loader2 className="animate-spin" size={20} />
                        <span className="text-sm">Consulting the beans...</span>
                    </div>
                ) : special ? (
                    <div className="animate-fade-in">
                        <h4 className="text-2xl font-bold text-white mb-1">{special.name}</h4>
                        <p className="text-coffee-100 text-sm mb-3 italic">"{special.tagline}"</p>
                        <p className="text-white/70 text-sm leading-relaxed">{special.description}</p>
                        <div className="mt-4">
                            <button className="bg-white/10 hover:bg-white/20 text-white text-xs py-2 px-4 rounded-full border border-white/10 transition-colors">
                                Order Special ($5.50)
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="text-white/50 text-sm">Special not available right now.</div>
                )}
            </div>

            {/* Standard Menu */}
            <div className="space-y-4">
                {MENU_ITEMS.map((item) => (
                    <div key={item.id} className="flex items-center bg-neutral-800/50 p-3 rounded-lg border border-white/5 backdrop-blur-sm">
                        <div className="w-16 h-16 rounded-md overflow-hidden bg-neutral-700 flex-shrink-0">
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 transition-all duration-300" />
                        </div>
                        <div className="flex-1 ml-4">
                            <div className="flex justify-between items-start">
                                <h4 className="text-lg font-bold text-coffee-100">{item.name}</h4>
                                <span className="text-coffee-gold font-sans font-bold">${item.price.toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-white/50 mt-1">{item.description}</p>
                        </div>
                        <button className="ml-3 w-8 h-8 rounded-full bg-coffee-gold text-coffee-900 flex items-center justify-center hover:bg-white transition-colors">
                            <Plus size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;