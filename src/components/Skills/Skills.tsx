import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/portfolioData';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const skillVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

    const renderSkillCategory = (title: string, skillList: any[]) => (
        <div className="flex flex-col gap-6">
            <h3 className="text-[1.25rem] text-text-primary border-l-[3px] border-accent-cyan pl-4 mb-2 font-bold">{title}</h3>
            <motion.div
                className="flex flex-wrap gap-3"
                variants={containerVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
            >
                {skillList.map(skill => (
                    <motion.div
                        key={skill.name}
                        className="flex items-center gap-2.5 bg-background-card p-2.5 px-[18px] rounded-md border border-border-subtle transition-all duration-300 cursor-default hover:border-accent-violet hover:bg-background-card-hover hover:-translate-y-[3px] group hover:shadow-[0_8px_20px_rgba(124,58,237,0.15)]"
                        variants={skillVariants}
                    >
                        <span className="text-[1.2rem]">{skill.icon}</span>
                        <span className="text-[0.95rem] font-semibold text-text-secondary group-hover:text-text-primary transition-colors">{skill.name}</span>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );

    return (
        <section id="skills" className="section bg-background-secondary" ref={ref}>
            <div className="container relative z-[2]">
                <div className="section-header text-center">
                    <span className="section-tag">Internal Stack</span>
                    <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
                    <div className="divider" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 relative z-[2]">
                    {renderSkillCategory('Generative AI & Prompting', skills.ai)}
                    {renderSkillCategory('AWS Cloud & Serverless', skills.cloud)}
                    {renderSkillCategory('Backend & Full-Stack', [...skills.programming, ...skills.frontend])}
                    {renderSkillCategory('Databases & DevTools', [...skills.databases, ...skills.tools])}
                </div>

                {/* Floating background glow effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] sm:w-[400px] h-[260px] sm:h-[400px] bg-accent-violet/10 blur-[100px] pointer-events-none z-[1] rounded-full" />
            </div>
        </section>
    );
}
