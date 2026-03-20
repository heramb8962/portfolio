"use client";

import { SectionWrapper } from "@/components/SectionWrapper";

export const About = () => {
  return (
    <SectionWrapper id="about">
      <div className="max-w-4xl mx-auto space-y-8 text-center pt-8">
        
        <div className="space-y-4 flex flex-col items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">About Me</h2>
          <div className="w-16 h-1.5 bg-primary rounded-full mb-8" />
        </div>
        
        <div className="prose prose-lg md:prose-xl dark:prose-invert text-muted-foreground leading-relaxed mx-auto text-center">
          <p>
            I am a Computer Science engineering student at Lovely Professional University, obsessively driven by the mechanics of backend systems, artificial intelligence, and highly scalable software architectures. I thrive on diving deep into complex infrastructure and surfacing with elegant, high-performing code.
          </p>
          <p className="py-2">
            Whether I am forging fiercely secure APIs, orchestrating machine learning models, or engineering real-time data flow systems (like my IoT-ready accident detection networks), my core philosophy remains the same: <strong className="text-foreground">technology is best used to solve real human problems seamlessly.</strong>
          </p>
          <p>
            I am constantly pushing the boundaries of what I can build, translating aggressive curiosity into tangible, production-ready solutions using modern tech stacks.
          </p>
        </div>

      </div>
    </SectionWrapper>
  );
};
