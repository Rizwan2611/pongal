import React from 'react';
import { motion } from 'framer-motion';

const Feature = ({ title, description }) => (
    <div className="py-8 border-b border-charcoal/5 last:border-0 hover:bg-charcoal/[0.02] px-4 transition-colors">
        <h4 className="font-serif text-2xl mb-2 text-charcoal italic">{title}</h4>
        <p className="text-charcoal/60 leading-relaxed font-light">{description}</p>
    </div>
);

const TraditionsAndAbout = () => (
    <section id="about" className="section-padding bg-kolam-pattern relative">
        {/* Decorative corner element */}
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <svg width="200" height="200" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-earth-deep">
                <circle cx="50" cy="50" r="40" strokeWidth="0.5" />
                <path d="M50 10 L50 90 M10 50 L90 50" strokeWidth="0.5" />
                <rect x="22" y="22" width="56" height="56" strokeWidth="0.5" transform="rotate(45 50 50)" />
            </svg>
        </div>
        <div className="grid lg:grid-cols-2 gap-20 items-start relative z-10">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-gold-muted mb-4 block">Origins</span>
                <h2 className="text-4xl md:text-5xl font-medium mb-8 leading-tight">
                    A Harvest Rooted in <br /><span className="italic">Deep Respect.</span>
                </h2>
                <p className="text-lg text-charcoal/70 leading-relaxed mb-12 font-light">
                    Pongal is more than a festival; it is a profound recognition of the ecosystem that sustains us. Originating in Tamil Nadu, it marks the sun's six-month journey northward, celebrating the symbiotic relationship between humans, animals, and the divine.
                </p>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <p className="text-4xl font-serif text-gold-muted mb-2">4</p>
                        <p className="text-[10px] uppercase tracking-widest font-bold">Days of Ritual</p>
                    </div>
                    <div>
                        <p className="text-4xl font-serif text-gold-muted mb-2">∞</p>
                        <p className="text-[10px] uppercase tracking-widest font-bold">Generations of Heritage</p>
                    </div>
                </div>
            </motion.div>

            <div className="bg-white p-2 md:p-12 border border-charcoal/5 shadow-sm">
                <h3 className="text-xl tracking-widest uppercase font-semibold mb-8 border-b border-charcoal/10 pb-4">Ancestral Rituals</h3>
                <div className="space-y-2">
                    <Feature
                        title="Surya Devotion"
                        description="The first boiling of rice is offered to the sun, the primary catalyst of life and agriculture."
                    />
                    <Feature
                        title="Mattu Pongal"
                        description="A day dedicated to cows and bulls, honoring their silent labor in our fields."
                    />
                    <Feature
                        title="Kolam Art"
                        description="Intricate rice-powder drawings that invite prosperity and feed the smallest of beings."
                    />
                </div>
            </div>
        </div>
    </section>
);

export default TraditionsAndAbout;
