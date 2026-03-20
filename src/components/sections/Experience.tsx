"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { Briefcase, Award } from "lucide-react";

export const Experience = () => {
  return (
    <SectionWrapper id="experience">
      <div className="grid md:grid-cols-2 gap-12">
        
        {/* Experience / Training */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="text-primary w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight">Experience & Training</h2>
          </div>

          <div className="relative pl-6 border-l border-border space-y-8">
            <div className="relative">
              <div className="absolute w-3 h-3 bg-primary rounded-full -left-[28.5px] top-1.5 ring-4 ring-background" />
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-foreground">Application of AI & ML in Real World</h3>
                <p className="text-sm font-medium text-primary">Lovely Professional University | June 2025 – July 2025</p>
                <ul className="list-disc pl-4 text-muted-foreground space-y-1 text-sm mt-3">
                  <li>Worked on real-world Machine Learning projects.</li>
                  <li>Built the SAVIOUR system as the final capstone project.</li>
                  <li>Applied predictive modeling, computer vision, and AI design constraints.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <Award className="text-primary w-6 h-6" />
            <h2 className="text-2xl font-bold tracking-tight">Certifications & Achievements</h2>
          </div>

          <div className="space-y-6">
            <div className="p-5 rounded-xl border border-border bg-background/50 backdrop-blur-sm">
              <h3 className="text-base font-bold text-foreground">Certifications</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
                  <span>Cloud Computing – NPTEL (2025)</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl border border-border bg-background/50 backdrop-blur-sm">
              <h3 className="text-base font-bold text-foreground">Achievements</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
                  <span>Appreciation at Hack IoT Hackathon (2025)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-secondary shrink-0"/>
                  <span>1st Position in College Debate Competition (2023)</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

      </div>
    </SectionWrapper>
  );
};
