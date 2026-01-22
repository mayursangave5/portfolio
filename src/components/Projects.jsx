import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
    return (
        <section id="projects" className="min-h-screen py-20 bg-black">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-16">Selected Work.</h2>

                <div className="grid grid-cols-1 gap-12">
                    {/* Project 1: Multituned */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="group relative h-[500px] rounded-3xl overflow-hidden bg-gray-900 border border-white/10"
                    >
                        {/* Background Image Placeholder or Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-black group-hover:scale-105 transition-transform duration-700" />

                        <div className="absolute inset-0 flex flex-col justify-end p-10 z-10">
                            <h3 className="text-3xl font-bold mb-2">Multituned</h3>
                            <p className="text-xl text-gray-400 mb-4">Restricted Area Audio Solution</p>
                            <p className="text-gray-500 max-w-xl">
                                A project designed to solve audio distribution issues in restricted zones.
                                Allows multiple devices to tune in synchronously.
                            </p>
                            <div className="mt-6 flex gap-3">
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">Android</span>
                                <span className="px-3 py-1 bg-white/10 rounded-full text-xs backdrop-blur-md">Java/Kotlin</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Additional placeholders if needed */}
                </div>
            </div>
        </section>
    );
};

export default Projects;
