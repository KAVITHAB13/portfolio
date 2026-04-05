import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiDownload } from 'react-icons/fi';

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${scrolled ? 'bg-background-primary/85 backdrop-blur-[20px] border-b border-border-subtle shadow-glow' : 'bg-transparent'
                }`}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
        >
            <div className="max-w-[1200px] mx-auto px-6 h-[70px] flex items-center justify-between">
                <a href="#hero" className="flex items-center gap-2">
                    <span className="w-9 h-9 bg-accent-gradient rounded-md flex items-center justify-center font-bold text-white text-[1.2rem]">K</span>
                    <span className="font-display text-[1.1rem] font-bold text-text-primary">Kavitha<span className="text-accent-violet">.dev</span></span>
                </a>

                <ul className="hidden md:flex items-center gap-6 list-none">
                    {navLinks.map(link => (
                        <li key={link.href}>
                            <a href={link.href} className="text-text-secondary font-medium text-[0.9rem] hover:text-text-primary transition-colors">{link.label}</a>
                        </li>
                    ))}
                    <a href="/resume/Kavitha_B_Resume.pdf" download className="btn btn-primary px-5 py-2 text-[0.85rem]">
                        <FiDownload /> Resume
                    </a>
                </ul>

                <button className="md:hidden text-text-primary text-[1.5rem]" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="md:hidden bg-background-primary/95 backdrop-blur-[20px] border-t border-border-subtle p-6 flex flex-col gap-4"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                    >
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="text-text-secondary font-medium py-2" onClick={() => setMenuOpen(false)}>{link.label}</a>
                        ))}
                        <a href="/resume/Kavitha_B_Resume.pdf" download className="btn btn-primary justify-center py-3">
                            <FiDownload /> Download Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
