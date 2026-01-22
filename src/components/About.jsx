import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center py-20 bg-black">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me.</h2>
                    <p className="text-xl text-gray-400 mb-6 leading-relaxed">
                        I'm a passionate technology enthusiast from <span className="text-white">Nanded (Loha)</span>, currently pursuing my degree at <span className="text-white">WIT Solapur</span>.
                    </p>
                    <p className="text-lg text-gray-500 mb-6 leading-relaxed">
                        My journey invovles deep diving into <span className="text-white">Cybersecurity</span> and <span className="text-white">AI Agents</span>. I love solving complex problems, handling pressure, and leading teams to successful project deliveries.
                    </p>
                    <p className="text-lg text-gray-500">
                        I've built a strong foundation in C, Python, and Java, and I'm currently expanding my horizons with React and modern web technologies.
                    </p>
                </motion.div>

                {/* Visual/Image Placeholder (we can use a generated gradient or icon if user has no photo yet) */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative h-96 w-full rounded-3xl overflow-hidden glass flex items-center justify-center bg-gray-900"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-purple-600/20" />
                    <span className="text-6xl text-gray-700"></span>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
