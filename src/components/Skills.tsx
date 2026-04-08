import React from "react";
import { skillCategories } from "../data/portfolioData";

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="font-mono text-primary text-sm tracking-widest uppercase">What I know</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mt-2">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        {/* Skill Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.category}
              className="animate-on-scroll bg-card border border-border rounded-2xl p-5 card-glow group"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-display font-bold text-sm text-white">{cat.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-text/70 bg-dark px-2.5 py-1 rounded-lg border border-border group-hover:border-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Strip */}
        <div className="mt-16 animate-on-scroll">
          <div className="flex flex-wrap justify-center gap-6 text-muted">
            {["React.js", "TypeScript", "Redux Toolkit", "Tailwind CSS", "Jest", "Docker", "Vite", "Figma"].map(
              (tech) => (
                <div key={tech} className="flex items-center gap-2 group">
                  <span className="w-1 h-1 bg-primary rounded-full group-hover:scale-150 transition-transform" />
                  <span className="font-mono text-sm group-hover:text-primary transition-colors">{tech}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
