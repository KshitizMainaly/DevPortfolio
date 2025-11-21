import React from "react";
import { motion } from "framer-motion";
import { Button } from "../components/Button";
import profileImage from "../assets/myProfile.jpg";

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-16 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-background to-background overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left Column: Text Content */}
        <motion.div
          className="flex-1 text-center md:text-left order-2 md:order-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-sm font-semibold text-primary tracking-widest uppercase mb-4">
            Welcome to my portfolio
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Building digital <br />
            <span className="relative inline-block">
              <span className="absolute top-0 left-0 -ml-1 text-primary opacity-70 animate-pulse">experiences</span>
              <span className="absolute top-0 left-0 ml-1 text-accent-cyan opacity-70 animate-pulse delay-75">experiences</span>
              <span className="relative z-10 neon-text">experiences</span>
            </span>
          </h1>
          <p className="max-w-2xl text-xl text-muted-foreground mb-10 mx-auto md:mx-0">
            Backend-focused Full Stack Developer creating scalable web applications with Node.js and modern technologies.

          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button
              size="lg"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact Me
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Profile Image */}
        <motion.div
          className="flex-1 flex justify-center items-center order-1 md:order-2 relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="relative w-64 h-64 md:w-96 md:h-96">
            {/* Glowing Background Blob */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-3xl opacity-30 animate-pulse" />

            {/* Floating Image Container */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full h-full rounded-full border-2 border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.3)]"
            >
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
