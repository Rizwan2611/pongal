import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => (
    <footer className="bg-cream py-20 px-6 border-t border-charcoal/10">
        <div className="max-w-7xl mx-auto text-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
            >
                <h3 className="text-4xl md:text-5xl font-medium italic text-charcoal mb-4 font-serif">
                    இனிய பொங்கல் நல்வாழ்த்துக்கள்
                </h3>
                <p className="text-lg text-gold-muted uppercase tracking-[0.3em] font-semibold mb-12">
                    Happy & Prosperous Pongal
                </p>

                <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16 text-xs uppercase tracking-widest font-bold text-charcoal/40">
                    <a href="#about" className="hover:text-charcoal transition-colors">Origins</a>
                    <a href="#traditions" className="hover:text-charcoal transition-colors">Traditions</a>
                    <a href="#days" className="hover:text-charcoal transition-colors">Timeline</a>
                    <a href="#culture" className="hover:text-charcoal transition-colors">Heritage</a>
                </div>

                <p className="text-[10px] tracking-widest uppercase text-charcoal/20">
                    © Ankit Verma , Ameya Sagwekar , Atharva kalekar , Rizwan Salmani
                </p>
            </motion.div>
        </div>
    </footer>
);

export default Footer;
