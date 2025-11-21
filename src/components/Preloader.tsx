import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [text, setText] = useState('');
    const [show, setShow] = useState(true);

    const fullText = "> INITIALIZING SYSTEM...\n> LOADING ASSETS...\n> ESTABLISHING CONNECTION...\n> ACCESS GRANTED.";

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
                setTimeout(() => {
                    setShow(false);
                    setTimeout(onComplete, 500);
                }, 800);
            }
        }, 40);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-0 z-[100] bg-black flex items-center justify-center font-mono"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="w-80">
                        <div className="text-primary text-sm md:text-base whitespace-pre-line min-h-[100px]">
                            {text}
                            <span className="animate-pulse">_</span>
                        </div>
                        <div className="mt-4 h-1 w-full bg-secondary/30 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-primary"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2.5, ease: "easeInOut" }}
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
