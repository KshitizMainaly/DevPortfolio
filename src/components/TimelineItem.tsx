import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { fadeInUp, scaleOnHover } from '@/utils/motionVariants';

interface TimelineItemProps {
    year: string;
    title: string;
    description: string;
    icon: LucideIcon;
    isLeft: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
    year,
    title,
    description,
    icon: Icon,
    isLeft,
}) => {
    return (
        <motion.div
            variants={fadeInUp}
            className={`flex items-center justify-between w-full mb-8 ${isLeft ? 'flex-row-reverse' : ''
                }`}
        >
            <div className="w-5/12"></div>

            <div className="z-20 flex items-center justify-center w-8 h-8 bg-primary rounded-full ring-4 ring-background shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <Icon size={16} className="text-primary-foreground" />
            </div>

            <motion.div
                className="w-5/12"
                variants={scaleOnHover}
                whileHover="hover"
            >
                <Card className="border-primary/20 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors duration-300">
                    <CardHeader className="p-4 pb-2">
                        <div className="flex justify-between items-start mb-2">
                            <Badge variant="neon">{year}</Badge>
                        </div>
                        <CardTitle className="text-lg text-foreground">{title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <CardDescription className="text-muted-foreground">
                            {description}
                        </CardDescription>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
};
