import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="hero" className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] -z-10" />

            <div className="text-center z-10 px-6">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-apple-text-gray text-lg md:text-xl font-medium mb-4"
                >
                    Cybersecurity & AI Enthusiast
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-5xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500"
                >
                    Mayur Nagesh Sangave
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed"
                >
                    Building secure, intelligent systems. Focused on AI Agents and proactive defense.
                    <br />
                    Student at WIT Solapur.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="mt-10"
                >
                    <a href="#contact" className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition-all">
                        Get in touch
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
