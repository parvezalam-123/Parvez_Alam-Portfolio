import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './Education.css';

const Education = () => {
    const educationData = [
        {
            id: 1,
            degree: "B.Tech in Computer Science Engineering",
            specialization: "Artificial Intelligence & Machine Learning",
            institution: "Khwaja Moinuddin Chishti Language University",
            location: "Lucknow, India",
            duration: "2022 - 2025",
            description: "Specialized in AI/ML with focus on modern web technologies, data structures, algorithms, and machine learning applications.",
            achievements: [
                "CGPA: 7.0/10",
                "Completed multiple AI/ML projects",
                "Active participant in coding competitions"
            ]
        },
        {
            id: 2,
            degree: "Diploma in Electrical Engineering",
            institution: "Banaras Institute of Polytechnic & Engineering",
            location: "Varanasi, India",
            duration: "2019 - 2022",
            description: "Strong foundation in core engineering principles, problem-solving, and analytical thinking.",
            achievements: [
                "Percentage: 75%",
                "Hands-on experience with electrical systems",
                "Technical project development"
            ]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="education section" id="education">
            <div className="container">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    <motion.h2 className="section-title" variants={itemVariants}>
                        Education
                    </motion.h2>

                    <div className="education-timeline">
                        {educationData.map((edu, index) => (
                            <motion.div
                                key={edu.id}
                                className="education-card glass-card"
                                variants={itemVariants}
                                whileHover={{ y: -10, scale: 1.02 }}
                            >
                                <div className="education-icon">
                                    <FaGraduationCap />
                                </div>

                                <div className="education-content">
                                    <h3>{edu.degree}</h3>
                                    {edu.specialization && (
                                        <h4 className="specialization">{edu.specialization}</h4>
                                    )}

                                    <div className="education-meta">
                                        <div className="meta-item">
                                            <FaMapMarkerAlt />
                                            <span>{edu.institution}</span>
                                        </div>
                                        <div className="meta-item">
                                            <FaCalendar />
                                            <span>{edu.duration}</span>
                                        </div>
                                    </div>

                                    <p className="education-description">{edu.description}</p>

                                    <ul className="achievements">
                                        {edu.achievements.map((achievement, idx) => (
                                            <li key={idx}>{achievement}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="education-number">{String(index + 1).padStart(2, '0')}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Education;
