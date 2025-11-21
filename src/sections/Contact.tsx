import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Card } from '../components/ui/card';

export const Contact: React.FC = () => {
    const socialLinks = [
        {
            name: 'GitHub',
            icon: FiGithub,
            url: 'https://github.com/kshitizMainaly/',
            color: 'text-white',
            bg: 'bg-white/5',
            hoverBg: 'group-hover:bg-white/10',
            description: 'Check out my open source projects and contributions.'
        },
        {
            name: 'LinkedIn',
            icon: FiLinkedin,
            url: 'https://www.linkedin.com/in/kshitiz-mainaly/',
            color: 'text-blue-400',
            bg: 'bg-blue-500/5',
            hoverBg: 'group-hover:bg-blue-500/10',
            description: 'Connect with me professionally and view my career journey.'
        },
        {
            name: 'Email',
            icon: FiMail,
            url: 'mailto:kshitizmainaly3334@gmail.com',
            color: 'text-red-400',
            bg: 'bg-red-500/5',
            hoverBg: 'group-hover:bg-red-500/10',
            description: 'Shoot me an email for collaborations or just to say hi.'
        }
    ];

    return (
        <section id="contact" className="py-24 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                        Let's <span className="neon-text">Connect</span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {socialLinks.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group"
                        >
                            <Card className={`h-full p-8 border-white/5 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]`}>
                                <div className="flex flex-col items-center text-center space-y-6">
                                    <div className={`p-6 rounded-full ${link.bg} ${link.hoverBg} transition-colors duration-300`}>
                                        <link.icon size={40} className={link.color} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-foreground mb-2">{link.name}</h3>
                                        <p className="text-muted-foreground">{link.description}</p>
                                    </div>
                                    <div className="flex items-center text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span>Visit Profile</span>
                                        <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Card>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
};
