"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { GraduationCap } from "lucide-react";

const educationDetails = [
  {
    degree: "B.Tech Computer Science and Engineering",
    institution: "Lovely Professional University",
    score: "CGPA: 8.62",
    date: "Current",
  },
  {
    degree: "Class 12",
    institution: "Kendriya Vidyalaya No.1",
    score: "Percentage: 93%",
    date: "Passed",
  }
];

export const Education = () => {
  return (
    <SectionWrapper id="education">
      <div className="space-y-8 max-w-3xl mx-auto">
        <div className="flex items-center gap-3 justify-center mb-10">
          <GraduationCap className="text-primary w-8 h-8" />
          <h2 className="text-3xl font-bold tracking-tight">Education</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {educationDetails.map((edu, idx) => (
            <div 
              key={idx}
              className="group p-6 rounded-2xl border border-border bg-background/50 hover:bg-muted/50 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-colors" />
              
              <div className="relative z-10 space-y-2">
                <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                <p className="text-muted-foreground font-medium">{edu.institution}</p>
                
                <div className="pt-4 flex items-center justify-between">
                  <span className="inline-flex items-center rounded-md bg-secondary/10 px-2 py-1 text-xs font-medium text-secondary ring-1 ring-inset ring-secondary/20">
                    {edu.score}
                  </span>
                  <span className="text-xs text-muted-foreground">{edu.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
