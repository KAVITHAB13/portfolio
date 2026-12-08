import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import { projects } from '../../data/portfolioData';

export default function Projects() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
    };

    return (
        <section id="projects" className="section bg-background-primary" ref={ref}>
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Showcase</span>
                    <h2 className="section-title">Selected <span className="gradient-text">Projects</span></h2>
                    <div className="divider" />
                </div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                >
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            className={`card flex flex-col p-6 sm:p-8 h-full group relative ${project.highlight ? 'border-border-accent bg-accent-gradient/5' : ''
                                }`}
                            variants={cardVariants}
                        >
                            <div className="flex justify-between items-center mb-8">
                                <div className={`text-[0.7rem] font-extrabold tracking-widest px-3.5 py-1.5 rounded-full uppercase border border-solid border-opacity-30 ${project.categoryColor === 'violet' ? 'bg-accent-violet/15 text-accent-violet-light border-accent-violet' :
                                        project.categoryColor === 'cyan' ? 'bg-accent-cyan/15 text-accent-cyan-light border-accent-cyan' :
                                            'bg-green-500/15 text-green-400 border-green-500'
                                    }`}>
                                    {project.category}
                                </div>
                                <div className="flex gap-4">
                                    <a href="#" className="text-text-muted transition-all duration-300 hover:text-text-primary hover:-translate-y-[2px]" aria-label="Github"><FiGithub size={18} /></a>
                                    <a href="#" className="text-text-muted transition-all duration-300 hover:text-text-primary hover:-translate-y-[2px]" aria-label="Demo"><FiExternalLink size={18} /></a>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="w-14 h-14 rounded-md bg-background-secondary flex items-center justify-center mb-6 border border-border-subtle group-hover:border-accent-violet group-hover:shadow-glow transition-all duration-300">
                                    <span className="text-[1.8rem]">{project.icon}</span>
                                </div>
                                <h3 className="text-[1.5rem] font-bold text-text-primary mb-4 leading-tight group-hover:text-accent-violet-light transition-colors">{project.title}</h3>
                                <p className="text-[1rem] text-text-secondary leading-[1.6] mb-8 flex-1">{project.description}</p>
                            </div>

                            <div className="mt-auto">
                                <div className="flex flex-wrap gap-2 text-text-muted text-[0.75rem] font-medium font-display uppercase tracking-widest">
                                    {project.tags.map((tag, i) => (
                                        <span key={tag}>
                                            {tag}{i < project.tags.length - 1 && <span className="ml-1.5">•</span>}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative Background Icon */}
                            <div className="absolute bottom-[-10px] right-[-10px] text-[8rem] opacity-5 pointer-events-none group-hover:rotate-[-20deg] duration-500 transition-all" aria-hidden="true">
                                <FiFolder className="rotate-[-10deg]" />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="text-center flex flex-col items-center gap-5"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                >
                    <p className="text-text-secondary text-[1.1rem]">Want to see more documentation?</p>
                    <a href="https://github.com/KAVITHAB13" target="_blank" rel="noopener noreferrer" className="btn btn-outline" id="projects-github-cta">
                        <FiGithub size={18} /> Research Lab on GitHub
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
