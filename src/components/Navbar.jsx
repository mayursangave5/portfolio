import React from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
    const links = [
        { name: "About", to: "about" },
        { name: "Skills", to: "skills" },
        { name: "Projects", to: "projects" },
        { name: "Contact", to: "contact" },
    ];

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full z-50 glass-nav"
        >
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="text-xl font-semibold tracking-tight cursor-pointer">
                    <Link to="hero" smooth={true} duration={500}>Mayur.</Link>
                </div>

                <ul className="hidden md:flex space-x-8">
                    {links.map((link) => (
                        <li key={link.name}>
                            <Link
                                to={link.to}
                                smooth={true}
                                duration={500}
                                className="text-sm text-gray-300 hover:text-white transition-colors cursor-pointer"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="md:hidden text-sm text-gray-400">Menu</div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
