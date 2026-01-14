import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => (
    <section className="relative min-h-[80vh] flex items-center pt-24 pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center w-full">
            <div className="lg:col-span-7 z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <span className="inline-block text-gold-muted font-semibold tracking-[0.3em] uppercase text-xs mb-6">
                        The Harvest Festival
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium text-charcoal leading-[1.05] mb-8 text-balance">
                        Happy Pongal. <br />
                        <span className="italic font-light opacity-80 text-4xl md:text-6xl block mt-4">Celebrating Gratitude</span>
                    </h1>
                    <div className="premium-divider"></div>
                    <p className="text-lg md:text-xl text-charcoal/60 max-w-xl leading-relaxed mb-10 font-light">
                        Honoring the rhythms of nature, the resilience of our farmers, and the spirit of renewal that defines the Tamil harvest.
                    </p>

                    <div className="flex items-center gap-8">
                        <motion.a
                            href="#about"
                            whileHover={{ x: 5 }}
                            className="text-charcoal font-semibold border-b-2 border-charcoal/10 pb-1 hover:border-gold-muted transition-all"
                        >
                            Discover the Heritage
                        </motion.a>
                        <span className="text-charcoal/20 font-light">/</span>
                        <button className="text-charcoal/60 hover:text-charcoal transition-colors font-medium">
                            View Traditions
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className="lg:col-span-5 relative mt-12 lg:mt-0">
                {/* Decorative Harvest Sun behind image */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-gold-muted/10 rounded-full blur-3xl -z-10"></div>

                <motion.div
                    className="relative aspect-[4/5] rounded-tl-[10rem] overflow-hidden shadow-3xl border border-white/50"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, delay: 0.2 }}
                >
                    <img
                        src="/pongal_hero_pot_1768367915744.png"
                        alt="Traditional Pongal"
                        className="w-full h-full object-cover filter contrast-[1.05] brightness-[0.95]"
                    />
                    <div className="absolute inset-0 bg-charcoal/10 mix-blend-multiply"></div>
                </motion.div>
                {/* Subtle floating text or element */}
                <div className="absolute -bottom-6 -left-6 bg-cream p-4 border border-charcoal/5 shadow-lg hidden md:block">
                    <p className="text-[10px] tracking-widest uppercase font-bold text-gold-muted mb-1">Ritual</p>
                    <p className="text-sm font-serif italic">The Boiling Over</p>
                </div>
            </div>
        </div>
    </section>
);

export default Hero;
