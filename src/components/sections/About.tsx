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
      { name: "NumPy", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg" },
      { name: "Pandas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg" },
      { name: "Matplotlib", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matplotlib/matplotlib-original.svg" },
      { name: "JPA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "MediaPipe" }
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "Postman", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" },
      { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      { name: "Kaggle", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kaggle/kaggle-original.svg" }
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "REST APIs", icon: "https://cdn.worldvectorlogo.com/logos/api-1.svg" },
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg" }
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

export const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">About Me</h2>
            <div className="w-12 h-1 bg-primary rounded-full" />
          </div>
          
          <div className="prose prose-lg dark:prose-invert text-muted-foreground leading-relaxed">
            <p>
              I am a Computer Science engineering student at Lovely Professional University, obsessively driven by the mechanics of backend systems, artificial intelligence, and highly scalable software architectures. I thrive on diving deep into complex infrastructure and surfacing with elegant, high-performing code.
            </p>
            <p>
              Whether I am forging fiercely secure APIs, orchestrating machine learning models, or engineering real-time data flow systems (like my IoT-ready accident detection networks), my core philosophy remains the same: <strong className="text-foreground">technology is best used to solve real human problems seamlessly.</strong>
            </p>
            <p>
              I am constantly pushing the boundaries of what I can build, translating aggressive curiosity into tangible, production-ready solutions using modern tech stacks.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {skills.map((skillGroup, idx) => (
            <motion.div 
              key={skillGroup.category}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
                {skillGroup.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skillGroup.items.map((item) => (
                  <span 
                    key={item.name} 
                    className="flex text-sm font-medium items-center gap-2 px-3 py-1.5 rounded-full bg-muted border border-border text-foreground hover:border-primary/50 transition-colors shadow-sm"
                  >
                    {item.icon && (
                      <div className="w-4 h-4 flex items-center justify-center bg-white/90 rounded-full p-[1px]">
                         <img src={item.icon} alt={item.name} className="w-full h-full object-contain" />
                      </div>
                    )}
                    {item.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
