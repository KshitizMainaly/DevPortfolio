import React from 'react';


export const Footer: React.FC = () => {
    return (
        <footer className="bg-background border-t border-white/10 py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-4">
                    <div className="mb-4">
                        <span className="text-2xl font-bold relative inline-block group cursor-default">
                            <span className="absolute top-0 left-0 -ml-1 text-primary opacity-0 group-hover:opacity-70 animate-pulse transition-opacity">Portfolio</span>
                            <span className="absolute top-0 left-0 ml-1 text-accent-cyan opacity-0 group-hover:opacity-70 animate-pulse delay-75 transition-opacity">Portfolio</span>
                            <span className="relative z-10 text-foreground group-hover:text-white transition-colors">Portfolio</span>
                        </span>
                    </div>

                    <p className="text-muted-foreground text-sm">
                        © {new Date().getFullYear()} Kshitiz
                        <span className="neon-text">.</span> All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};
