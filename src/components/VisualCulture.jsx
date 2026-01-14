import React from 'react';
import { motion } from 'framer-motion';

const VisualCulture = () => (
    <section id="culture" className="section-padding overflow-hidden">
        <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-5/12">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-5xl font-medium mb-8 leading-tight font-serif italic text-charcoal">
                        The Language of Symbols
                    </h2>
                    <div className="premium-divider mb-8"></div>
                    <p className="text-lg text-charcoal/60 mb-8 font-light italic">
                        "Symbols are the silent language of a culture's soul."
                    </p>
                    <ul className="space-y-6">
                        <li className="flex gap-4 items-baseline">
                            <span className="text-gold-muted font-bold">01</span>
                            <p className="text-charcoal/70 font-light italic"><span className="text-charcoal font-semibold not-italic">Karumbu</span> — Representing sweetness and strength.</p>
                        </li>
                        <li className="flex gap-4 items-baseline">
                            <span className="text-gold-muted font-bold">02</span>
                            <p className="text-charcoal/70 font-light italic"><span className="text-charcoal font-semibold not-italic">Panai</span> — The decorated pot of purity.</p>
                        </li>
                        <li className="flex gap-4 items-baseline">
                            <span className="text-gold-muted font-bold">03</span>
                            <p className="text-charcoal/70 font-light italic"><span className="text-charcoal font-semibold not-italic">Manjal</span> — Turmeric for auspicious new beginnings.</p>
                        </li>
                    </ul>
                </motion.div>
            </div>
            <div className="md:w-7/12">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative rounded-br-[10rem] overflow-hidden"
                >
                    <img
                        src="/pongal_visual_elements_1768368114840.png"
                        alt="Symbols"
                        className="w-full h-80 md:h-[500px] object-cover contrast-[1.1]"
                    />
                </motion.div>
            </div>
        </div>
    </section>
);

export default VisualCulture;
