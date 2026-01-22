import React from 'react';
import { motion } from 'framer-motion';
import { FaPython, FaJava, FaReact, FaGitAlt } from 'react-icons/fa';
import { SiKotlin, SiC } from 'react-icons/si';

const SkillCard = ({ title, icon, className }) => (
    <motion.div
        whileHover={{ scale: 1.02 }}
        className={`p-6 rounded-3xl bg-apple-card border border-white/5 flex flex-col justify-between ${className}`}
    >
        <div className="text-gray-400 text-sm font-medium">{title}</div>
        <div className="self-end text-white text-4xl mt-4">
            {icon}
        </div>
    </motion.div>
);

const Skills = () => {
    return (
        <section id="skills" className="min-h-screen py-20 bg-black flex flex-col justify-center">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold">Skills & Expertise.</h2>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:grid-rows-2 h-auto md:h-[500px]">

                    {/* Main Focus */}
                    <motion.div
                        whileHover={{ scale: 1.01 }}
                        className="col-span-2 row-span-2 p-8 rounded-3xl bg-gradient-to-br from-blue-900/40 to-black border border-white/10 flex flex-col justify-center relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-10 opacity-20 text-9xl">🛡️</div>
                        <h3 className="text-3xl font-bold mb-4 z-10">Cybersecurity<br />& AI Agents</h3>
                        <p className="text-gray-400 z-10">
                            Passionate about forming secure AI systems and defending digital assets.
                        </p>
                    </motion.div>

                    {/* Languages */}
                    <SkillCard title="Python" icon={<FaPython className="text-yellow-300" />} />
                    <SkillCard title="Java" icon={<FaJava className="text-red-500" />} />
                    <SkillCard title="C Language" icon={<SiC className="text-blue-500" />} />
                    <SkillCard title="Kotlin" icon={<SiKotlin className="text-purple-500" />} />

                    {/* Web & Tools */}
                    <div className="col-span-2 bg-apple-card border border-white/5 rounded-3xl p-6 flex items-center justify-around">
                        <div className="flex flex-col items-center gap-2">
                            <FaReact className="text-4xl text-blue-400" />
                            <span className="text-xs text-gray-500">React</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <FaGitAlt className="text-4xl text-orange-500" />
                            <span className="text-xs text-gray-500">Git</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl">🧠</span>
                            <span className="text-xs text-gray-500">Problem Solving</span>
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            <span className="text-2xl">👑</span>
                            <span className="text-xs text-gray-500">Leadership</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
