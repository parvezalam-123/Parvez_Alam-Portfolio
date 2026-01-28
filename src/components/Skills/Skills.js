import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import './Skills.css';

const Skills = () => {
    const categories = [...new Set(skillsData.map(skill => skill.category))];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section className="skills section" id="skills">
            <div className="container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    <motion.h2 className="section-title" variants={itemVariants}>
                        Skills & Technologies
                    </motion.h2>

                    {categories.map((category) => (
                        <div key={category} className="skill-category">
                            <h3>{category}</h3>
                            <div className="skills-grid">
                                {skillsData
                                    .filter(skill => skill.category === category)
                                    .map((skill) => (
                                        <motion.div
                                            key={skill.name}
                                            className="skill-card glass-card"
                                            variants={itemVariants}
                                            whileHover={{ scale: 1.05, y: -5 }}
                                        >
                                            <div className="skill-icon" style={{ background: skill.color }}>
                                                {skill.icon ? <skill.icon className="icon" /> : skill.name.charAt(0)}
                                            </div>
                                            <h4>{skill.name}</h4>
                                            <div className="skill-progress">
                                                <div className="progress-bar">
                                                    <motion.div
                                                        className="progress-fill"
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${skill.level}%` }}
                                                        viewport={{ once: true }}
                                                        transition={{ duration: 1, delay: 0.2 }}
                                                        style={{ background: skill.color }}
                                                    />
                                                </div>
                                                <span className="skill-level">{skill.level}%</span>
                                            </div>
                                        </motion.div>
                                    ))}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
