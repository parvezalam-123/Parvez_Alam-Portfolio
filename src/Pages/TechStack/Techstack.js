import React from 'react'
import "./Techstack.css"
import { motion } from 'framer-motion';
import { TechstackList } from '../Utils/TechstackList'

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    }
};

const Techstack = () => {
    return (
        <>
            <div className='container techstack' id='tech'>
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h2
                        className='col-12 mt-3 mb-1 text-center text-uppercase'
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                        Technologies Stack
                    </motion.h2>
                    <hr />
                    <p className='pb-3 text-center'>👉 Including Programming Languages, Database, Front-End with "HTML, CSS, JavaScript", MERN STACK Developer, C++, React Js & Machine Learning.</p>
                </motion.div>
                <motion.div
                    className='row'
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {TechstackList.map((tech) => (
                        <motion.div
                            key={tech._id}
                            variants={cardVariants}
                            whileHover={{
                                scale: 1.1,
                                rotate: [0, -3, 3, -3, 0],
                                boxShadow: "0px 10px 30px rgba(0,0,0,0.3)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            className='col-md-3'
                        >
                            <div className='card m-2'>
                                <div className='card-content'>
                                    <div className='card-body'>
                                        <div className='media d-flex justify-content-center'>
                                            <div className='align-self-center'>
                                                < tech.icon className='tech-icons' />
                                            </div>
                                            <div className='media-body'>
                                                <h5>{tech.name}</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </>
    )
}

export default Techstack