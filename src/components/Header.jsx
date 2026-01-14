import React from 'react';
import { Leaf } from 'lucide-react';

const Header = () => (
    <nav className="fixed top-0 w-full bg-warm-white/80 backdrop-blur-md z-50 py-4 px-6 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-2">
            <Leaf className="text-sugarcane-green w-6 h-6" />
            <span className="text-earthy-brown font-bold text-xl tracking-tight">Pongal Festival</span>
        </div>
        <div className="hidden md:flex gap-8 text-earthy-brown/80 font-medium">
            <a href="#about" className="hover:text-sugarcane-green transition-colors">About</a>
            <a href="#traditions" className="hover:text-sugarcane-green transition-colors">Traditions</a>
            <a href="#days" className="hover:text-sugarcane-green transition-colors">Timeline</a>
            <a href="#culture" className="hover:text-sugarcane-green transition-colors">Visuals</a>
            <a href="#community" className="hover:text-sugarcane-green transition-colors">Community</a>
        </div>
        <button className="bg-gold-festive text-earthy-brown px-6 py-2 rounded-full font-semibold hover:bg-gold-festive/90 transition-all shadow-md">
            Celebrate
        </button>
    </nav>
);

export default Header;
