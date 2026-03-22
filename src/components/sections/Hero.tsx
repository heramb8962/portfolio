"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export const Hero = () => {
  return (
    <SectionWrapper id="hero" className="min-h-screen flex flex-col justify-center items-center text-center !pt-0">
      
      <div className="space-y-6 max-w-4xl relative z-10">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/50 backdrop-blur-md text-sm text-primary font-medium"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          BTech CSE Student | Backend & AI Developer
        </motion.div>

        <motion.h1 
          className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          I'm Heramb Pandey.
        </motion.h1>
        
        <motion.h2
          className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Backend & AI Developer
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Building intelligent machine learning systems and highly scalable architectures.
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 pt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link href="#projects">
            <MagneticButton className="bg-primary hover:opacity-90 text-background px-8 py-4 gap-2 font-medium">
              View Projects <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </Link>
          <a href="/resume.pdf" download="Heramb_Pandey_Resume.pdf">
            <MagneticButton className="bg-secondary/10 hover:bg-secondary/20 text-foreground border border-secondary/20 px-8 py-4 gap-2 font-medium">
              <Download className="w-4 h-4" /> Resume
            </MagneticButton>
          </a>
          <Link href="#contact">
            <MagneticButton className="bg-muted hover:bg-border text-foreground px-8 py-4 gap-2 border border-border">
              Contact Me
            </MagneticButton>
          </Link>
        </motion.div>

      </div>
    </SectionWrapper>
  );
};
