import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from 'react-icons/fa';
import { SiMongodb, SiExpress } from 'react-icons/si';

export const projectsData = [
    {
        id: 1,
        title: "Sara E-Commerce",
        description: "A web-based shopping platform with admin dashboard for managing products, orders, and reviews.",
        image: "/assets/My Img.jpg",
        tags: ["HTML5", "CSS3", "JavaScript"],
        category: "Frontend",
        github: "https://github.com/parvezalam-123",
        live: "https://sara-ecomerce.netlify.app/",
    },
    {
        id: 2,
        title: "Login Page",
        description: "Secure authentication system with user role management and modern UI design.",
        image: "/assets/Login.jpg",
        tags: ["HTML5", "CSS3"],
        category: "Frontend",
        github: "https://github.com/parvezalam-123",
        live: "https://animated-panda-e74601.netlify.app/",
    },
    {
        id: 3,
        title: "Hotel Booking",
        description: "Full-stack MERN application for hotel search, booking, and management with admin panel.",
        image: "/assets/hotel-booking-hero.png",
        tags: ["MongoDB", "Express", "React", "Node.js"],
        category: "Full Stack",
        github: "https://github.com/parvezalam-123",
        live: "https://hotel-booking-3i1d.onrender.com/",
    },
];

export const skillsData = [
    { name: "HTML5", level: 90, category: "Frontend", color: "#E34F26", icon: FaHtml5 },
    { name: "CSS3", level: 85, category: "Frontend", color: "#1572B6", icon: FaCss3Alt },
    { name: "JavaScript", level: 85, category: "Frontend", color: "#F7DF1E", icon: FaJs },
    { name: "MongoDB", level: 80, category: "MERN Stack", color: "#47A248", icon: SiMongodb },
    { name: "Express.js", level: 80, category: "MERN Stack", color: "#000000", icon: SiExpress },
    { name: "React", level: 85, category: "MERN Stack", color: "#61DAFB", icon: FaReact },
    { name: "Node.js", level: 80, category: "MERN Stack", color: "#339933", icon: FaNodeJs },
];
