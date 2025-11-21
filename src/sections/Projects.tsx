import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

const projects = [
    {
        title: 'ShareHub - Secure File Sharing Platform',
        description: 'A full-stack, secure file-sharing application with password protection, expiration controls, and real-time analytics. Built to demonstrate modern backend development practices.',
        tags: ['Node.js', 'Cloudinary', 'Express', 'MongoDB', 'EJS'],
        imageUrl: 'https://github.com/KshitizMainaly/ShareHub/blob/main/screenshots/success-page.png?raw=true',
        githubUrl: 'https://github.com/KshitizMainaly/ShareHub',
        liveUrl: 'https://sharehub-6gj8.onrender.com/',
        fullDescription: 'A full-stack, secure file-sharing platform that allows users to upload and share files with custom controls. Files can be protected with passwords, set to automatically expire after a selected time or number of downloads, and tracked with real-time analytics. Designed to demonstrate modern backend architecture, security best practices, and clean API design.'
    },
    {
        title: 'User Management Dashboard',
        description: 'A React-based admin panel for managing users with full CRUD operations.',
        tags: ['React', 'Tailwind CSS', 'Ant Design', 'React Router'],
        imageUrl: 'https://github.com/KshitizMainaly/USERMANAGEMENTAPP/blob/main/image.png?raw=true',
        githubUrl: 'https://github.com/KshitizMainaly/USERMANAGEMENTAPP',
        liveUrl: 'https://usermanagementap.netlify.app/',
        fullDescription: 'A user administration dashboard that enables viewing, creating, editing, and deleting user profiles. Built with React and styled using Tailwind CSS and Ant Design components. Includes routing with React Router and persists data locally using localStorage. Designed to practice UI/UX patterns, state management, and CRUD functionality in modern front-end development.'
    },

    {
        title: 'Live Tracker',
        description: 'A real-time location tracking web application where users can share and view GPS locations on an interactive map.',
        tags: ['Node.js', 'Express', 'Socket.IO', 'Leaflet', 'HTML5', 'JavaScript', 'EJS'],
        imageUrl: 'https://github.com/KshitizMainaly/live-tracker/blob/main/public/images/devView.png?raw=true',
        githubUrl: 'https://github.com/KshitizMainaly/Live-Tracker',
        liveUrl: '#',
        fullDescription:
            'A real-time GPS tracking application that enables users to share their live location and view other users on an interactive Leaflet map. Built with Node.js, Express, and Socket.IO for real-time updates and WebSocket communication. Features include live location markers, user connection tracking, responsive viewing interface, and OpenStreetMap integration. Designed to demonstrate real-time communication, geolocation handling, and practical map visualization.'
    },

    {
        title: 'Coming Soon',
        description: 'A Backend focused Project is Currently underDevelopment',
        tags: ['Development', 'NodeJs', 'Express', 'MongoDB', 'Typescript'],
        imageUrl: 'https://private-user-images.githubusercontent.com/104638035/516166681-c69e061b-face-4014-b35a-68a09cfb4a3d.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjM3NDUyOTUsIm5iZiI6MTc2Mzc0NDk5NSwicGF0aCI6Ii8xMDQ2MzgwMzUvNTE2MTY2NjgxLWM2OWUwNjFiLWZhY2UtNDAxNC1iMzVhLTY4YTA5Y2ZiNGEzZC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMTIxJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTEyMVQxNzA5NTVaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT05OGU3ZGE0ZTAwNGIxZTdjYTE4Mzc1MzY1YjEzMjQ4MTY1NTY4YzQxOThhYmY5ODI1NDViMGFmYzYzMzgwYzc1JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.lPxyWKplrJxFmSZA9_a7l4bY4hj5y-7t9EI3pJtu7oY',
        githubUrl: '#',
        liveUrl: '#',
        fullDescription: 'This project is currently under construction. i am  working hard to bring something more robust and amazing. Check back soon for more details!'
    },
    {
        title: 'Coming Soon',
        description: 'Another exciting project in the pipeline. More details to be revealed.',
        tags: ['Future', 'NodeJs', 'Express', 'MongoDB', 'Typescript'],
        imageUrl: 'https://private-user-images.githubusercontent.com/104638035/516162327-c65c6d07-a17c-4fef-a6b4-fd405ed4a7eb.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjM3NDUyOTUsIm5iZiI6MTc2Mzc0NDk5NSwicGF0aCI6Ii8xMDQ2MzgwMzUvNTE2MTYyMzI3LWM2NWM2ZDA3LWExN2MtNGZlZi1hNmI0LWZkNDA1ZWQ0YTdlYi5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMTIxJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTEyMVQxNzA5NTVaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT1kYjBjMWEyMjdiODIwYTEwMmMwOWVjMTUyNTFjNzVhOGM5YzUxZjMzMzlmYTFiYTBkOTQ3MjcxY2UzYmJhMDQ3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.AaGmZxktty92zFEMFyBc5wqSuwirwhcI_3qSqV13eA0',
        githubUrl: '#',
        liveUrl: '#',
        fullDescription: 'i am trying to learn something new and soon planning to make application with this latest equipped skills and knowledge.'
    },
];

export const Projects: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

    return (
        <section id="projects" className="py-20 bg-background relative z-10">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                        Featured <span className="neon-text">Projects</span>
                    </h2>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <div key={project.title} onClick={() => setSelectedProject(project)} className="cursor-pointer">
                                <ProjectCard {...project} />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
            <ProjectModal
                project={selectedProject ? { ...selectedProject, image: selectedProject.imageUrl } : null}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
};
