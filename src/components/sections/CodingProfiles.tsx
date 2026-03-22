"use client";

import { SectionWrapper } from "@/components/SectionWrapper";
import { motion } from "framer-motion";
import { ExternalLink, Trophy, Code2 } from "lucide-react";

const profiles = [
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/heramb8962", // Default assuming this is the username
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 fill-[#FFA116]">
        <title>LeetCode</title>
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.939 5.939 0 0 0 1.271 1.541l5.967 5.68c.8.765 2.053.765 2.853 0l5.967-5.68a5.939 5.939 0 0 0 1.271-1.541 5.83 5.83 0 0 0 .349-1.017 5.527 5.527 0 0 0 .062-2.362 5.35 5.35 0 0 0-.125-.513 5.266 5.266 0 0 0-1.209-2.104L13.483 0zm-2.846 13.626h8.21c.54 0 .978.438.978.978s-.438.978-.978.978h-8.21a.978.978 0 0 1-.978-.978.978.978 0 0 1 .978-.978z"/>
      </svg>
    ),
    description: "Solving algorithmic challenges and mastering data structures.",
    stats: ["Problem Solving", "Data Structures", "Algorithms"]
  }
];

export const CodingProfiles = () => {
  return (
    <SectionWrapper id="coding-profiles">
      <div className="space-y-16">
        
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">LeetCode Profile</h2>
          <p className="text-muted-foreground text-lg">
            A reflection of my consistency and problem-solving journey on LeetCode.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {profiles.map((profile, idx) => (
            <motion.a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: "spring", stiffness: 100 }}
              className="group relative block p-8 rounded-3xl bg-muted/40 border border-border/50 hover:bg-muted transition-colors overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-300 transform translate-x-12 -translate-y-12">
                 {profile.icon}
              </div>

              <div className="relative z-10 flex flex-col gap-6">
                <div className="flex justify-between items-start">
                  <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                    {profile.icon}
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{profile.name}</h3>
                  <p className="text-muted-foreground line-clamp-2">
                    {profile.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {profile.stats.map(stat => (
                    <span key={stat} className="px-3 py-1 bg-background border border-border rounded-full text-xs font-medium text-foreground">
                      {stat}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
        
      </div>
    </SectionWrapper>
  );
};
