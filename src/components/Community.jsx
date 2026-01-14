import React from 'react';
import { motion } from 'framer-motion';

const Community = () => (
    <section id="community" className="section-padding bg-charcoal text-cream">
        <div className="flex flex-col lg:flex-row-reverse gap-20 items-center">
            <div className="lg:w-1/2">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-gold-muted mb-4 block">Unified</span>
                    <h2 className="text-4xl md:text-5xl font-medium mb-8 leading-tight font-serif">
                        A Collective <br /><span className="italic">Celebration.</span>
                    </h2>
                    <p className="text-lg text-cream/70 leading-relaxed mb-12 font-light">
                        Harvest is never a solitary act. In the villages of Tamil Nadu, the entire community gathers to share the labor and the rewards, creating a tapestry of shared joy and ancestral folk arts.
                    </p>
                    <div className="grid grid-cols-2 gap-8 border-t border-cream/10 pt-10">
                        <div>
                            <p className="text-gold-muted font-bold mb-2">Kummi & Kolattam</p>
                            <p className="text-sm opacity-60 font-light">Rhythmic dances of the earth.</p>
                        </div>
                        <div>
                            <p className="text-gold-muted font-bold mb-2">Banana Leaf Feasts</p>
                            <p className="text-sm opacity-60 font-light">Unity in every shared meal.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
            <div className="lg:w-1/2 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="rounded-tl-[8rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000"
                >
                    <img
                        src="/pongal_community_dance_1768368098724.png"
                        alt="Community"
                        className="w-full h-80 md:h-[600px] object-cover"
                    />
                </motion.div>
            </div>
        </div>
    </section>
);

export default Community;
