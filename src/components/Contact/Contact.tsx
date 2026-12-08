import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiGithub, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolioData';

export default function Contact() {
    return (
        <section id="contact" className="section bg-background-primary pb-10">
            <div className="container">
                <div className="section-header max-w-[1000px] mx-auto text-center">
                    <span className="section-tag">Get in Touch</span>
                    <h2 className="section-title">Let's Build Something <span className="gradient-text">Exceptional</span></h2>
                    <p className="text-text-secondary text-[1rem] sm:text-[1.1rem] leading-[1.6] max-w-[580px] mx-auto">
                        Passionate about Generative AI, AWS cloud architecture, and practical automation solutions.
                        Whether you have a question, collaboration idea, or just want to connect, my inbox is always open!
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-[1000px] mx-auto content-stretch">
                    <motion.div
                        className="card flex flex-col gap-6 sm:gap-8 p-6 sm:p-8 h-full"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-4 sm:gap-5 group">
                            <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 bg-accent-violet/10 border border-border-accent rounded-md flex items-center justify-center text-accent-violet-light text-[1.15rem] sm:text-[1.25rem] group-hover:bg-accent-violet group-hover:text-white transition-all duration-300">
                                <FiMail />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-[0.75rem] sm:text-[0.8rem] text-text-muted uppercase font-semibold tracking-wider mb-1">Send an Email</span>
                                <a href={`mailto:${personalInfo.email}`} className="text-[0.95rem] sm:text-[1.05rem] font-bold text-text-primary group-hover:text-accent-cyan-light transition-colors break-all sm:break-normal">{personalInfo.email}</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 sm:gap-5 group">
                            <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 bg-accent-violet/10 border border-border-accent rounded-md flex items-center justify-center text-accent-violet-light text-[1.15rem] sm:text-[1.25rem] group-hover:bg-accent-violet group-hover:text-white transition-all duration-300">
                                <FiLinkedin />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-[0.75rem] sm:text-[0.8rem] text-text-muted uppercase font-semibold tracking-wider mb-1">Connect on LinkedIn</span>
                                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-[0.95rem] sm:text-[1.05rem] font-bold text-text-primary group-hover:text-accent-cyan-light transition-colors">Kavitha Balaji</a>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 sm:gap-5 group">
                            <div className="w-11 h-11 sm:w-[50px] sm:h-[50px] shrink-0 bg-accent-violet/10 border border-border-accent rounded-md flex items-center justify-center text-accent-violet-light text-[1.15rem] sm:text-[1.25rem] group-hover:bg-accent-violet group-hover:text-white transition-all duration-300">
                                <FiMapPin />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-[0.75rem] sm:text-[0.8rem] text-text-muted uppercase font-semibold tracking-wider mb-1">Current Location</span>
                                <p className="text-[0.95rem] sm:text-[1.05rem] font-bold text-text-primary group-hover:text-accent-cyan-light transition-colors">{personalInfo.location}</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="relative rounded-lg p-1 text-center bg-accent-gradient"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="bg-background-card p-8 sm:p-12 rounded-[inherit] flex flex-col items-center justify-center gap-5 sm:gap-6 h-full group">
                            <h3 className="text-[1.6rem] sm:text-[2rem] font-bold text-text-primary leading-tight">Start a conversation</h3>
                            <p className="text-text-secondary text-[1rem] sm:text-[1.1rem]">Email me directly or message me on LinkedIn for the fastest response.</p>
                            <a href={`mailto:${personalInfo.email}`} className="btn btn-primary group-hover:shadow-glow px-8 sm:px-10">
                                Say Hello <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </div>

            <footer className="mt-16 sm:mt-[100px] py-8 sm:py-10 border-t border-border-subtle/20">
                <div className="container max-w-[1200px] mx-auto px-4 sm:px-6">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
                        {/* <div className="text-text-muted text-[0.9rem] flex-1">
                            <p>© {new Date().getFullYear()} <strong className="text-text-primary">Kavitha B</strong>. Built with React & Vite & Tailwind.</p>
                        </div> */}
                        <div className="flex items-center justify-center gap-6">
                            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-text-muted text-[1.4rem] hover:text-accent-violet-light hover:-translate-y-1 transition-all"><FiGithub /></a>
                            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-text-muted text-[1.4rem] hover:text-accent-violet-light hover:-translate-y-1 transition-all"><FiLinkedin /></a>
                            <a href={`mailto:${personalInfo.email}`} className="text-text-muted text-[1.4rem] hover:text-accent-violet-light hover:-translate-y-1 transition-all"><FiMail /></a>
                        </div>
                    </div>
                </div>
            </footer>
        </section>
    );
}
