import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaInstagram, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="min-h-screen py-20 bg-black flex flex-col justify-between">
            <div className="max-w-7xl mx-auto px-6 flex-grow flex flex-col justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                        Let's work together.
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
                        <div>
                            <p className="text-gray-400 text-xl mb-8">
                                Feel free to reach out for collaborations or just a friendly hello.
                                <br />
                                Based in Nanded & Solapur.
                            </p>

                            <a href="mailto:sangavemayur5@gmail.com" className="inline-flex items-center gap-3 text-2xl font-medium hover:text-blue-400 transition-colors">
                                <FaEnvelope />
                                sangavemayur5@gmail.com
                            </a>
                        </div>

                        <div className="flex flex-col gap-6 justify-center">
                            <a href="https://linkedin.com/in/mayur-sangave-884555359" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-xl text-gray-400 hover:text-white transition-colors p-4 border border-white/5 rounded-2xl bg-apple-card hover:bg-white/10">
                                <FaLinkedin className="text-3xl" />
                                LinkedIn
                            </a>
                            <a href="https://github.com/mayursangave5" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-xl text-gray-400 hover:text-white transition-colors p-4 border border-white/5 rounded-2xl bg-apple-card hover:bg-white/10">
                                <FaGithub className="text-3xl" />
                                GitHub
                            </a>
                            <a href="https://instagram.com/mayur.sangave" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-xl text-gray-400 hover:text-white transition-colors p-4 border border-white/5 rounded-2xl bg-apple-card hover:bg-white/10">
                                <FaInstagram className="text-3xl" />
                                Instagram
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>

            <footer className="text-center text-gray-600 text-sm mt-20">
                <p>© {new Date().getFullYear()} Mayur Sangave. Designed with AI.</p>
            </footer>
        </section>
    );
};

export default Contact;
