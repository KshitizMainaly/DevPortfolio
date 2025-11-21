import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Database, Layout, Rocket } from 'lucide-react';
import { TimelineItem } from '@/components/TimelineItem';
import { staggerContainer } from '@/utils/motionVariants';

const timelineData = [
    {
        year: '2022',
        title: 'Started Coding',
        description: 'Began my journey into software development, learning HTML, CSS, and JavaScript fundamentals.',
        icon: Code2,
    },
    {
        year: '2023',
        title: 'Learned React',
        description: 'Deep dived into the React ecosystem, mastering hooks, state management, and component patterns.',
        icon: Layout,
    },
    {
        year: '2024',
        title: 'Full Stack Development',
        description: 'Expanded skills to the backend with Node.js, Express, and database like MongoDB.',
        icon: Database,
    },
    {
        year: '2025',
        title: 'Building Portfolio',
        description: 'Creating modern, accessible, and performant web applications using the latest technologies.',
        icon: Rocket,
    },
];

export const Timeline: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });
    const heightTransform = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);
    return (
        <section id="timeline" className="py-20 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={staggerContainer}
                >
                    <motion.div variants={staggerContainer} className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            My <span className="neon-text">Journey</span>
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            A timeline of my growth and milestones in the world of software development.
                        </p>
                    </motion.div>

                    <div className="relative" ref={containerRef}>
                        {/* Vertical Line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border">
                            <motion.div
                                className="w-full bg-gradient-to-b from-primary via-accent to-primary"
                                style={{ height: heightTransform }}
                            />
                        </div>

                        <div className="space-y-8">
                            {timelineData.map((item, index) => (
                                <TimelineItem
                                    key={item.year}
                                    {...item}
                                    isLeft={index % 2 === 0}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
