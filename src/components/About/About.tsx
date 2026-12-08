import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiUser, FiCloud, FiCpu, FiLayers } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

export default function About() {
    const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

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
                    <h2 className="section-title">Bridging Generative AI and <span className="gradient-text">Cloud Automation</span></h2>
                    <div className="divider" />
                </div>

                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-[1.35fr,1fr] gap-6 sm:gap-8 mb-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    <motion.div className="card flex flex-col justify-center gap-5 p-6 sm:p-8" variants={itemVariants}>
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-accent-violet/10 border border-border-accent rounded-md flex items-center justify-center text-accent-violet-light">
                            <FiUser size={28} />
                        </div>
                        <h3 className="text-[1.5rem] sm:text-[1.8rem] font-bold text-text-primary">Professional Journey</h3>
                        <div className="text-text-secondary text-[1rem] sm:text-[1.05rem] leading-[1.8] space-y-4">
                            {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                                <p key={idx}>{paragraph}</p>
                            ))}
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                        <motion.div className="card flex flex-col gap-3 p-5 sm:p-6 group lg:hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-accent-violet/10 text-accent-violet-light transition-colors group-hover:bg-accent-violet group-hover:text-white">
                                <FiCpu size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">GenAI & Prompting</h4>
                            <p className="text-text-secondary text-[0.95rem]">Designing prompts, structured document data extraction, and Amazon Bedrock AI workflows.</p>
                        </motion.div>

                        <motion.div className="card flex flex-col gap-3 p-5 sm:p-6 group lg:hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-accent-cyan/10 text-accent-cyan-light transition-colors group-hover:bg-accent-cyan group-hover:text-white">
                                <FiCloud size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">AWS Cloud & Node.js</h4>
                            <p className="text-text-secondary text-[0.95rem]">Building scalable serverless services with AWS Lambda, DynamoDB, CloudWatch, and Node.js.</p>
                        </motion.div>

                        <motion.div className="card flex flex-col gap-3 p-5 sm:p-6 group lg:hover:translate-x-2" variants={itemVariants}>
                            <div className="w-12 h-12 rounded-sm flex items-center justify-center bg-emerald-500/10 text-emerald-500 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                                <FiLayers size={22} />
                            </div>
                            <h4 className="text-[1.1rem] font-bold text-text-primary">Full-Stack Automation</h4>
                            <p className="text-text-secondary text-[0.95rem]">Integrating AI models into real-world business workflows with React, Python, and cloud APIs.</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
