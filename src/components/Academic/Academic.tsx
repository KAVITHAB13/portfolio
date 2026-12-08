import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBookOpen, FiAward, FiCheckCircle } from 'react-icons/fi';
import { education, certifications } from '../../data/portfolioData';

export default function Academic() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -25 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
    };

    return (
        <section id="education" className="section bg-background-secondary" ref={ref}>
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-[1.2fr,1fr] gap-10 md:gap-12 lg:gap-16">
                    {/* Education Side */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-4 text-accent-cyan-light">
                            <FiBookOpen size={24} />
                            <h3 className="text-[1.5rem] font-bold text-text-primary">Academic Foundation</h3>
                        </div>

                        <div className="flex flex-col gap-5">
                            {education.map((edu, i) => (
                                <motion.div
                                    key={i}
                                    className="card p-7 group hover:translate-x-1"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: i * 0.2 }}
                                >
                                    <div className="inline-block text-[0.7rem] font-extrabold tracking-widest px-2.5 py-1 rounded-sm bg-accent-violet/15 text-accent-violet-light border border-accent-violet/40 uppercase mb-4 transition-colors group-hover:bg-accent-violet group-hover:text-white">
                                        {edu.badge}
                                    </div>
                                    <h4 className="text-[1.25rem] font-bold text-text-primary mb-2 transition-colors group-hover:text-accent-violet-light">{edu.degree}</h4>
                                    <p className="text-text-secondary text-[1rem] mb-3 leading-tight">{edu.college}</p>
                                    <div className="flex items-center gap-3 text-[0.9rem] font-medium text-text-muted">
                                        <span>{edu.period}</span>
                                        <span className="text-accent-violet font-bold">•</span>
                                        <span>CGPA: {edu.cgpa}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications Side */}
                    <div className="flex flex-col gap-8">
                        <div className="flex items-center gap-4 text-accent-cyan-light">
                            <FiAward size={24} />
                            <h3 className="text-[1.5rem] font-bold text-text-primary">Professional Certs</h3>
                        </div>

                        <motion.div
                            className="flex flex-col gap-3"
                            variants={containerVariants}
                            initial="hidden"
                            animate={inView ? 'visible' : 'hidden'}
                        >
                            {certifications.map((cert) => (
                                <motion.div
                                    key={cert.name}
                                    className={`flex items-center gap-4 p-[14px] px-5 bg-background-card border border-border-subtle rounded-md transition-all duration-300 hover:translate-x-2 group ${cert.color === 'green' ? 'hover:border-green-500' :
                                            cert.color === 'blue' ? 'hover:border-blue-500' :
                                                cert.color === 'orange' ? 'hover:border-orange-500' :
                                                    cert.color === 'yellow' ? 'hover:border-yellow-500' :
                                                        'hover:border-accent-violet'
                                        }`}
                                    variants={itemVariants}
                                >
                                    <span className="text-[1.4rem] grayscale-[0.6] group-hover:grayscale-0 transition-all duration-300">{cert.icon}</span>
                                    <div className="flex flex-col">
                                        <span className="text-[0.95rem] font-bold text-text-primary mb-0.5">{cert.name}</span>
                                        <span className="text-[0.75rem] text-text-muted uppercase tracking-wider font-semibold group-hover:text-text-secondary">{cert.issuer}</span>
                                    </div>
                                    <FiCheckCircle className="ml-auto text-green-500/60 group-hover:text-green-400 opacity-0 group-hover:opacity-100 transition-all duration-300" size={18} />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
