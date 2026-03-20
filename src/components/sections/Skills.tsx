"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Languages",
    items: [
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" }
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
      { name: "Scikit-learn", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg" },
      { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/opencv/opencv-original.svg" },
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg", style: "dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg", style: "dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" },
      { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg" },
      { name: "JPA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "MediaPipe", icon: "https://google.github.io/mediapipe/images/logo.png", style: "dark:invert" }
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg", style: "dark:invert opacity-90" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg", style: "dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Kaggle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kaggle/kaggle-original.svg", style: "dark:drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" }
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "REST APIs", icon: "https://cdn.worldvectorlogo.com/logos/api-1.svg", style: "dark:invert dark:opacity-80" },
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg", style: "dark:invert dark:opacity-90" }
    ],
  },
  {
    category: "Soft Skills",
    items: [
      { name: "Problem-solving" },
      { name: "Teamwork" },
      { name: "Adaptability" },
      { name: "Communication" }
    ],
  },
];

export const Skills = () => {
  return (
    <SectionWrapper id="skills">
      <div className="space-y-16">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Technical Arsenal</h2>
          <p className="text-muted-foreground text-lg">
            My go-to technologies for building highly scalable backend systems and intelligent AI solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-20">
          {skills.map((group, idx) => (
            <div key={idx} className="space-y-8">
              <h3 className="text-xl font-bold text-foreground uppercase tracking-widest text-primary border-b border-border/50 pb-4">
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-6 md:gap-8">
                {group.items.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    key={item.name} 
                    className="group w-20 flex flex-col items-center justify-start gap-3"
                  >
                    {(item as any).icon ? (
                      <div className="w-12 h-12 flex items-center justify-center group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                        <img 
                          src={(item as any).icon} 
                          alt={item.name} 
                          className={`w-full h-full object-contain ${(item as any).style || ''}`} 
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 flex items-center justify-center text-primary/80 font-bold text-3xl group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300">
                        {item.name.charAt(0)}
                      </div>
                    )}
                    <span className="text-sm font-medium text-center text-muted-foreground leading-tight group-hover:text-foreground transition-colors">
                      {item.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </SectionWrapper>
  );
};
