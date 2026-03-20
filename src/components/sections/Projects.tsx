"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { TiltCard } from "@/components/ui/TiltCard";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "CloudGuard",
    date: "Feb 2026 – Present",
    description: "Secure Cloud Cost Analyzer Backend. Architected secure backend using layered architecture setup with robust exception handling and encryption.",
    tags: ["Spring Boot", "Spring Security", "JPA", "MySQL", "JWT"],
    github: "https://github.com/heramb8962/cloudguard",
    live: "#",
  },
  {
    title: "Student Performance Clustering",
    date: "2025",
    description: "Machine learning clustering system to identify academic patterns for targeted student support and performance enhancement.",
    tags: ["Python", "Pandas", "NumPy", "Scikit-learn", "K-Means"],
    github: "https://github.com/heramb8962/student-performance-clustering2",
    live: "#",
  },
  {
    title: "SAVIOUR",
    date: "2025",
    description: "Smart Vehicle Safety System for AI-based accident detection & emergency response. Optimized using multithreading & IoT-ready architecture.",
    tags: ["CNN", "MediaPipe", "Whisper AI", "OpenCV"],
    github: "https://github.com/heramb8962/Saviour-smart-road-safety-system",
    live: "#",
  },
  {
    title: "PROMETHEUS",
    date: "2024",
    description: "AI Career Counselling App. Platform offering skill-gap analysis and personalized roadmaps via AI integrations.",
    tags: ["Flask", "OpenAI API", "Python"],
    github: "https://github.com/heramb8962/Prometheus-the-career_chatbot",
    live: "#",
  },
];

export const Projects = () => {
  return (
    <SectionWrapper id="projects">
      <div className="space-y-12">
        <div className="space-y-4 text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Featured Work</h2>
          <p className="text-muted-foreground text-lg">
            A selection of projects that showcase my focus on scalable backend systems and intelligent machine learning solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 relative">
          {projects.map((project, idx) => (
            <TiltCard key={idx} className="flex flex-col h-full">
              <div className="flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <div className="flex gap-2">
                    <a href={project.github} className="text-muted-foreground hover:text-primary transition-colors" aria-label="GitHub">
                      <Github size={20} />
                    </a>
                    <a href={project.live} className="text-muted-foreground hover:text-primary transition-colors" aria-label="Live Demo">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <p className="text-sm font-medium text-primary">{project.date}</p>
                <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                
                <div className="pt-4 flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-md border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
