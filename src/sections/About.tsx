import React from 'react';
import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import { Card, CardContent } from '../components/ui/card';

const skills = [
    { name: 'Node.js', level: 'Advanced' },
    { name: 'React', level: 'Intermediate' },
    { name: 'TypeScript', level: 'Intermediate' },
    { name: 'Tailwind CSS', level: 'Advanced' },
    { name: 'Git', level: 'Advanced' },
    { name: 'MongoDB', level: 'Intermediate' },
];

export const About: React.FC = () => {
    return (
        <section id="about" className="py-20 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
                        About <span className="neon-text">Me</span>
                    </h2>
                    <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                        <p>
                            I am a Backend-focused Full Stack Developer with strong expertise in Node.js, React, TypeScript, and modern web technologies. I enjoy building scalable and user-centered applications, with attention to clean code and practical solutions.

                        </p>
                        <p>
                            Outside of coding, I like exploring new technologies, reading webcomics, watching movies, and staying active through sports.


                        </p>
                    </div>
                    <Card className="mt-12 bg-card/50 backdrop-blur-sm border-white/10 overflow-hidden">
                        <CardContent className="p-8">
                            <h3 className="text-xl font-semibold text-foreground mb-6">Tech Stack</h3>
                            <div className="relative mask-linear-gradient">
                                <Marquee gradient={false} speed={40} pauseOnHover={true}>
                                    {skills.map((skill) => (
                                        <div key={skill.name} className="mx-4 flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all w-32 h-32 group">
                                            <span className="font-bold text-foreground group-hover:text-primary transition-colors">{skill.name}</span>
                                            <span className="text-xs text-muted-foreground mt-2">{skill.level}</span>
                                        </div>
                                    ))}
                                </Marquee>
                            </div>
                        </CardContent>
                    </Card>

                </motion.div>
            </div>
        </section>
    );
};
