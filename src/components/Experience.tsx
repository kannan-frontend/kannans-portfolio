import React, { useState } from "react";
import { experiences } from "../data/portfolioData";

const Experience: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [fade, setFade] = useState(true);

  const handleSelect = (i: number) => {
    if (i === activeIdx) return;
    setFade(false);
    setTimeout(() => {
      setActiveIdx(i);
      setFade(true);
    }, 150);
  };

  const active = experiences[activeIdx];

  return (
    <section id="experience" className="py-24 bg-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="font-mono text-primary text-sm tracking-widest uppercase">Career journey</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mt-2">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-3 gap-8 animate-on-scroll">
          {/* Left: Company list */}
          <div className="lg:col-span-1 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {experiences.map((exp, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`flex-shrink-0 lg:flex-shrink text-left px-4 py-4 rounded-xl border transition-all duration-250 cursor-pointer ${
                  activeIdx === i
                    ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/10"
                    : "border-border bg-surface hover:border-primary/30 hover:bg-primary/[0.03]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div
                      className={`font-display font-semibold text-sm leading-tight truncate ${
                        activeIdx === i ? "text-primary" : "text-white"
                      }`}
                    >
                      {exp.company}
                    </div>
                    <div className="text-muted text-xs font-body mt-0.5 whitespace-nowrap">{exp.period}</div>
                  </div>
                  {exp.current && (
                    <span className="flex-shrink-0 text-xs font-mono bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded-full">
                      Now
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Right: Detail card */}
          <div
            className="lg:col-span-2 bg-surface border border-border rounded-2xl p-6 sm:p-8 card-glow transition-opacity duration-150"
            style={{ opacity: fade ? 1 : 0 }}
          >
            {/* Role header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-tight">
                  {active.role}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className="font-body text-primary text-sm font-medium">{active.company}</span>
                  <span className="text-border">•</span>
                  <span className="font-mono text-muted text-xs">{active.location}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="font-mono text-xs text-muted bg-card px-3 py-1 rounded-full border border-border">
                  {active.period}
                </span>
                <span className="font-mono text-xs text-text/50 bg-dark px-3 py-1 rounded-full border border-border">
                  {active.type}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-primary/30 via-border to-transparent mb-6" />

            {/* Highlights */}
            <ul className="space-y-3">
              {active.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-5 h-5 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mt-0.5">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                  </span>
                  <span className="font-body text-text/80 text-sm leading-relaxed">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
