import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import './Projects.css';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const categories = ['All', ...new Set(projectsData.map(p => p.category))];

    const filteredProjects = filter === 'All'
        ? projectsData
        : projectsData.filter(p => p.category === filter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 },
        },
    };

    return (
        <section className="projects section" id="projects">
            <div className="container">
                <motion.div
                    whileInView="visible"
                    variants={containerVariants}
                >
                    <motion.h2 className="section-title" variants={itemVariants}>
                        Featured Projects
                    </motion.h2>

                    <motion.div className="project-filters" variants={itemVariants}>
                        {categories.map((category) => (
                            <button
                                key={category}
                                className={`filter-btn ${filter === category ? 'active' : ''}`}
                                onClick={() => setFilter(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </motion.div>

                    <motion.div className="projects-grid" variants={containerVariants}>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                className="project-card glass-card"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                                layout
                            >
                                <div className="project-image">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/400x250?text=' + project.title;
                                        }}
                                    />
                                    <div className="project-overlay">
                                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                            Live Demo
                                        </a>
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                            GitHub
                                        </a>
                                    </div>
                                </div>

                                <div className="project-content">
                                    <span className="project-category">{project.category}</span>
                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>

                                    <div className="project-tags">
                                        {project.tags.map((tag, index) => (
                                            <span key={index} className="tag">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
