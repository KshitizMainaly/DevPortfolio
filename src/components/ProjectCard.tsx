import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ProjectCardProps {
    title: string;
    description: string;
    tags: string[];
    imageUrl: string;
    githubUrl?: string;
    liveUrl?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    description,
    tags,
    imageUrl,
    githubUrl,
    liveUrl,
}) => {
    return (
        <motion.div
            className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 group h-full flex flex-col relative"
            whileHover={{ y: -10, scale: 1.02 }}
            transition={{ duration: 0.3 }}
        >
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="relative h-48 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-background/80 rounded-full text-foreground hover:text-primary hover:bg-background transition-colors"
                            title="View Code"
                        >
                            <FiGithub size={20} />
                        </a>
                    )}
                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-background/80 rounded-full text-foreground hover:text-primary hover:bg-background transition-colors"
                            title="View Live Demo"
                        >
                            <FiExternalLink size={20} />
                        </a>
                    )}
                </div>
            </div>
            <CardHeader>
                <CardTitle className="text-xl mb-2 text-foreground">{title}</CardTitle>
                <div className="flex flex-wrap gap-2 mb-2">
                    {tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/50 text-secondary-foreground border-white/5">
                            {tag}
                        </Badge>
                    ))}
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <CardDescription className="text-muted-foreground line-clamp-3">
                    {description}
                </CardDescription>
            </CardContent>
        </motion.div>
    );
};
