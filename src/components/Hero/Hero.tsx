import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowDown } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';
import profileImg from '../../assets/photo/profile.jpeg';

const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: Math.random() * 10 + 12,
}));

export default function Hero() {
    return (
        <section id="hero" className="min-h-screen flex items-center relative overflow-hidden pt-[96px] pb-16 lg:pt-[70px] lg:pb-20">
            {/* Floating particles background */}
            <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
                {particles.map(p => (
                    <span
                        key={p.id}
                        className="absolute bottom-[-20px] bg-accent-violet rounded-full opacity-0 animate-float-up"
                        style={{
                            width: p.size,
                            height: p.size,
                            left: `${p.left}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`,
                        }}
                    />
                ))}
            </div>

            <div className="container flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-[60px] relative z-[2]">
                <motion.div
                    className="flex-1 max-w-[650px] text-center lg:text-left"
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* <div className="flex items-center justify-center lg:justify-start gap-3 text-accent-cyan-light font-medium text-[1.05rem] sm:text-[1.1rem] mb-3">
                        <span className="text-[1.3rem] sm:text-[1.4rem]">👋</span>
                        <span>Hello, I'm</span>
                    </div> */}

                    <h1 className="text-[clamp(2.35rem,6vw,4.5rem)] leading-[1.08] mb-3 font-display font-bold">
                        <span className="gradient-text">{personalInfo.name}</span>
                    </h1>

                    {/* Role & Company Tagline */}
                    <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-4 py-2 rounded-full bg-accent-violet/10 border border-border-accent text-[0.9rem] sm:text-[1rem] font-medium mb-4 backdrop-blur-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" aria-hidden="true" />
                        <span className="text-text-primary font-semibold">{personalInfo.role}</span>
                        <span className="text-text-muted">at</span>
                        <span className="text-accent-cyan-light font-semibold">{personalInfo.company}</span>
                    </div>

                    <div className="text-[clamp(1.15rem,2.4vw,1.7rem)] font-semibold text-text-primary mb-5 min-h-[1.5em]">
                        <TypeAnimation
                            sequence={[
                                'Generative AI & Prompt Engineering',
                                2500,
                                'AWS Bedrock & Lambda Solutions',
                                2500,
                                'Intelligent Data Extraction',
                                2500,
                                'Node.js, Python & React Developer',
                                2500,
                            ]}
                            wrapper="span"
                            speed={55}
                            repeat={Infinity}
                        />
                    </div>

                    <p className="text-[1rem] sm:text-[1.1rem] text-text-secondary leading-[1.7] mb-8 max-w-[580px] mx-auto lg:mx-0">
                        {personalInfo.summary}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 lg:mb-10">
                        <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-primary justify-center w-full sm:w-auto px-8 sm:px-10">
                            <FiLinkedin size={18} /> Connect on LinkedIn
                        </a>
                        <a href="/resume/KAVITHA%20B_Resume.pdf" download="Kavitha_B_Resume.pdf" className="btn btn-outline justify-center w-full sm:w-auto px-8 sm:px-10">
                            <FiDownload size={18} /> Download Resume
                        </a>
                    </div>

                    <div className="flex items-center justify-center lg:justify-start gap-5 mt-6 lg:mt-8">
                        <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className="text-text-muted hover:text-accent-violet-light transition-all duration-300 w-10 h-10 rounded-full bg-background-card border border-border-subtle flex items-center justify-center hover:shadow-glow hover:-translate-y-1"><FiGithub size={20} /></a>
                        <a href={`mailto:${personalInfo.email}`} aria-label="Send Email" className="text-text-muted hover:text-accent-violet-light transition-all duration-300 w-10 h-10 rounded-full bg-background-card border border-border-subtle flex items-center justify-center hover:shadow-glow hover:-translate-y-1"><FiMail size={20} /></a>
                        <div className="hidden lg:block w-20 h-[1px] bg-border-subtle" />
                    </div>
                </motion.div>

                <motion.div
                    className="relative shrink-0 flex items-center justify-center w-[min(74vw,270px)] sm:w-[330px] lg:w-[400px] xl:w-[430px] aspect-square"
                    initial={{ opacity: 0, x: 60, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.9 }}
                >
                    {/* Rotating Rings */}
                    <div className="absolute w-full h-full rounded-full border-2 border-dashed border-border-accent opacity-30 animate-rotate-cw" />
                    <div className="absolute w-[90%] h-[90%] rounded-full border-2 border-dashed border-border-accent opacity-50 animate-rotate-ccw" />

                    <div className="w-[85%] h-[85%] bg-background-card border-4 border-background-primary z-[5] shadow-glow animate-blob overflow-hidden flex items-center justify-center">
                        <img
                            src={profileImg}
                            alt="Kavitha B"
                            className="w-full h-full object-cover"
                            onError={(e) => { (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400?text=Profile+Photo'; }}
                        />
                    </div>

                    <motion.div
                        className="absolute z-[10] top-[5%] right-[-5%] bg-background-secondary/80 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 rounded-md border border-border-accent font-semibold text-[0.85rem] sm:text-[0.9rem] shadow-card whitespace-nowrap hidden sm:flex items-center gap-2"
                        animate={{ y: [-8, 8, -8] }}
                        transition={{ duration: 4, repeat: Infinity }}
                    >
                        <span>🤖</span> Generative AI
                    </motion.div>
                    <motion.div
                        className="absolute z-[10] bottom-[10%] left-[-5%] bg-background-secondary/80 backdrop-blur-md px-4 py-2.5 sm:px-5 sm:py-3 rounded-md border border-border-accent font-semibold text-[0.85rem] sm:text-[0.9rem] shadow-card whitespace-nowrap hidden sm:flex items-center gap-2"
                        animate={{ y: [8, -8, 8] }}
                        transition={{ duration: 3.5, repeat: Infinity }}
                    >
                        <span>☁️</span> AWS & Bedrock
                    </motion.div>
                </motion.div>
            </div>

            <motion.a
                href="#about"
                className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-text-muted text-[0.8rem] uppercase tracking-[0.2em] no-underline hover:text-text-primary transition-all duration-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><FiArrowDown size={20} /></motion.div>
                <span>Explore</span>
            </motion.a>
        </section>
    );
}
