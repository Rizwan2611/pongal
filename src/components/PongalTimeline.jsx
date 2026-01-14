import React from 'react';
import { motion } from 'framer-motion';

const DayNode = ({ day, title, description, time }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex-1 min-w-[250px] p-8 border-r border-charcoal/5 last:border-0 hover:bg-gold-muted/[0.03] transition-colors"
    >
        <p className="text-[10px] tracking-[0.3em] uppercase font-bold text-gold-muted mb-4">{time}</p>
        <h4 className="text-2xl font-serif mb-4 italic">{title}</h4>
        <p className="text-sm text-charcoal/60 leading-relaxed font-light">{description}</p>
    </motion.div>
);

const PongalTimeline = () => (
    <section id="days" className="border-t border-b border-charcoal/10 py-0">
        <div className="max-w-7xl mx-auto flex flex-wrap lg:flex-nowrap">
            <DayNode
                title="Bhogi"
                time="Day 01"
                description="The ritual of letting go. Cleansing the home and spirit for new beginnings."
            />
            <DayNode
                title="Thai Pongal"
                time="Day 02"
                description="The peak of celebration. Cooking the sacred harvest rice under the open sky."
            />
            <DayNode
                title="Mattu Pongal"
                time="Day 03"
                description="Gratitude in motion. Honoring the cattle who are the lifeblood of farming."
            />
            <DayNode
                title="Kaanum"
                time="Day 04"
                description="Strengthening bonds. A day for family reunions and community gratitude."
            />
        </div>
    </section>
);

export default PongalTimeline;
