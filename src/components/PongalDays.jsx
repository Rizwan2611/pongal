import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Sun, Heart, Users } from 'lucide-react';

const TimelineNode = ({ day, title, description, icon: Icon, isLast, side }) => (
    <div className={`relative flex items-center justify-between w-full mb-12 md:mb-24 ${side === 'left' ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
        {/* Connector Line */}
        {!isLast && (
            <div className="absolute left-[27px] md:left-1/2 top-14 w-0.5 h-[calc(100%+48px)] bg-gold-festive/20 -translate-x-1/2 -z-10"></div>
        )}

        {/* Content Area */}
        <motion.div
            initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`ml-16 md:ml-0 md:w-[45%] p-8 bg-white rounded-3xl shadow-sm border border-earthy-brown/5 group hover:border-gold-festive/30 transition-all duration-500`}
        >
            <span className="text-xs font-bold text-sugarcane-green uppercase tracking-widest mb-2 block">{day}</span>
            <h3 className="text-2xl font-bold text-earthy-brown mb-3 group-hover:text-gold-festive transition-colors">{title}</h3>
            <p className="text-earthy-brown/70 leading-relaxed text-sm md:text-base">
                {description}
            </p>
        </motion.div>

        {/* Center Icon */}
        <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-warm-white border-2 border-gold-festive rounded-full flex items-center justify-center -translate-x-1/2 z-10 shadow-lg">
            <Icon className="text-gold-festive w-6 h-6" />
        </div>

        {/* Spacer for MD screens */}
        <div className="hidden md:block md:w-[45%]"></div>
    </div>
);

const PongalDays = () => (
    <section id="days" className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold text-earthy-brown mb-6">
                Festival <span className="text-sugarcane-green underline decoration-gold-festive decoration-2 underline-offset-8">Timeline</span>
            </h2>
            <p className="text-lg text-earthy-brown/60 italic">Celebrating nature's cycle across four glorious days</p>
        </div>

        <div className="relative mt-20">
            <TimelineNode
                day="Day 1"
                title="Bhogi Pongal"
                description="A day of cleansing and letting go of the old. We honor Lord Indra and light small bonfires to discard old possessions, welcoming fresh beginnings."
                icon={Flame}
                side="left"
            />
            <TimelineNode
                day="Day 2"
                title="Thai Pongal"
                description="The main harvest day dedicated to the Sun God (Surya). Families gather to cook the first rice of the season, symbolizing abundance and gratitude."
                icon={Sun}
                side="right"
            />
            <TimelineNode
                day="Day 3"
                title="Mattu Pongal"
                description="A day dedicated to cattle worship. Bulls and cows are decorated to honor their vital role in providing livelihood and helping in agriculture."
                icon={Heart}
                side="left"
            />
            <TimelineNode
                day="Day 4"
                title="Kaanum Pongal"
                description="A day for community and family bonding. People visit relatives, share traditional treats, and strengthen social ties to end the festival on a joyful note."
                icon={Users}
                side="right"
                isLast={true}
            />
        </div>
    </section>
);

export default PongalDays;
