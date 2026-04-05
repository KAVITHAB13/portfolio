import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiUser, FiCode, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

export default function About() {
    const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="about" className="section bg-background-secondary" ref={ref}>
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">About Me</span>
                    <h2 className="section-title">Bridging AI and <span className="gradient-text">Web Excellence</span></h2>
                    <div className="divider" />
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-[1.3fr,1fr] gap-8 mb-10"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div className="card flex flex-col justify-center gap-6" variants={itemVariants}>
                        <div className="w-16 h-16 bg-accent-violet/10 border border-border-accent rounded-md flex items-center justify-center text-accent-violet-light">
                            <FiUser size={30} />
                        </div>
                        <h3 className="text-[1.8rem] font-bold text-text-primary">Professional Journey</h3>
                        <div className="text-text-secondary text-[1.1rem] leading-[1.8] space-y-4">
                            <p>{personalInfo.summary}</p>
                            <p>
                                Specializing in the intersection of <strong className="text-accent-violet-light font-semibold">Generative AI</strong> and <strong className="text-accent-cyan-light font-semibold">Modern Web Tech</strong>,
                                building scalable solutions that turn complex data into actionable insights for the future of enterprise automation.
                            </p>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-4">
                        <motion.div className="card flex flex-col gap-3 p-6 group hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-accent-violet/10 text-accent-violet-light transition-colors group-hover:bg-accent-violet group-hover:text-white">
                                <FiCpu size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">AI Expertise</h4>
                            <p className="text-text-secondary text-[0.95rem]">Mastering LLMs, RAG pipelines, and agent orchestration for high-impact automation.</p>
                        </motion.div>

                        <motion.div className="card flex flex-col gap-3 p-6 group hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-accent-cyan/10 text-accent-cyan-light transition-colors group-hover:bg-accent-cyan group-hover:text-white">
                                <FiCode size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">Full-Stack</h4>
                            <p className="text-text-secondary text-[0.95rem]">Fluent in React, Python, and the modern TS/JS ecosystem to deliver polished products.</p>
                        </motion.div>

                        <motion.div className="card flex flex-col gap-3 p-6 group hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-green-500/10 text-green-400 transition-colors group-hover:bg-green-500 group-hover:text-white">
                                <FiTrendingUp size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">Scalable Design</h4>
                            <p className="text-text-secondary text-[0.95rem]">Committed to writing production-ready code with a focus on performance and quality.</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
