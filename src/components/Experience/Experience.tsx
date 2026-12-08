import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import { experience } from '../../data/portfolioData';

export default function Experience() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    return (
        <section id="experience" className="section bg-background-primary" ref={ref}>
            <div className="container">
                <div className="section-header">
                    <span className="section-tag">Trajectory</span>
                    <h2 className="section-title">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                    <div className="divider" />
                </div>

                <div className="relative max-w-[900px] mx-auto py-4 sm:py-10">
                    {/* Vertical Line */}
                    <div className="absolute top-0 bottom-0 left-[14px] sm:left-[31px] w-[2px] bg-gradient-to-b from-transparent via-border-accent to-transparent" />

                    {(experience || []).map((item, index) => (
                        <motion.div
                            key={item?.id || index}
                            className="relative pl-10 sm:pl-20 mb-8 sm:mb-12 last:mb-0"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.7 }}
                        >
                            {/* Timeline Dot */}
                            <div
                                className={`absolute left-[1px] sm:left-[17px] top-1 sm:top-0 w-[28px] h-[28px] sm:w-[30px] sm:h-[30px] rounded-full flex items-center justify-center z-[2] text-accent-violet-light bg-background-card border-2 border-accent-violet shadow-glow ${
                                    item?.current ? 'bg-accent-violet text-white animate-pulse' : ''
                                }`}
                            >
                                <FiBriefcase size={14} className="sm:w-4 sm:h-4" />
                            </div>

                            {/* Company Card */}
                            <div className="card p-5 sm:p-8 group transition-all duration-300 hover:shadow-glow">
                                <div className="mb-4 sm:mb-5 flex flex-col gap-3">
                                    <div className="flex flex-wrap items-start justify-between gap-2">
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-[1.2rem] sm:text-[1.4rem] font-bold text-text-primary">
                                                {item?.role || 'Role'}
                                            </h3>
                                            <span className="text-[1rem] sm:text-[1.05rem] font-semibold text-accent-cyan-light">
                                                {item?.company || 'Company'}
                                                {item?.companyType && (
                                                    <small className="text-text-muted font-normal text-[0.85rem] ml-1.5">
                                                        ({item.companyType})
                                                    </small>
                                                )}
                                            </span>
                                        </div>

                                        {item?.current && (
                                            <span className="bg-emerald-500/10 text-emerald-500 text-[0.72rem] sm:text-[0.75rem] font-bold px-2.5 py-1 rounded-sm border border-emerald-500/30 uppercase tracking-wide shrink-0">
                                                Current
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] sm:text-[0.85rem] font-medium text-text-muted">
                                        <span className="flex items-center gap-2 font-display uppercase tracking-wider">
                                            <FiCalendar size={14} className="text-accent-violet shrink-0" />
                                            {item?.period || 'Duration'}
                                        </span>

                                        {item?.location && (
                                            <span className="flex items-center gap-2 font-display uppercase tracking-wider">
                                                <FiMapPin size={14} className="text-accent-violet shrink-0" />
                                                {item.location}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="text-text-secondary text-[0.95rem] sm:text-[1rem] leading-[1.7] space-y-4">
                                    <p>{item?.description || ''}</p>
                                </div>

                                {(item?.tags && item.tags.length > 0) && (
                                    <div className="mt-5 sm:mt-6 flex flex-wrap gap-2">
                                        {item.tags.map((tag, i) => (
                                            <span key={i} className="badge bg-background-secondary/50 text-[0.75rem] sm:text-[0.8rem]">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}