import React from "react";
import { projects, type Project } from "../data/portfolioData";

// ── SVG icon components ────────────────────────────────────────────────
const TaskFlowIcon = ({ color }: { color: string }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    {/* Board columns */}
    <rect x="6" y="14" width="14" height="36" rx="3" stroke={color} strokeWidth="2" fill={`${color}10`} />
    <rect x="25" y="14" width="14" height="36" rx="3" stroke={color} strokeWidth="2" fill={`${color}10`} />
    <rect x="44" y="14" width="14" height="36" rx="3" stroke={color} strokeWidth="2" fill={`${color}10`} />
    {/* Cards in col 1 */}
    <rect x="9" y="18" width="8" height="5" rx="1.5" fill={color} opacity="0.7" />
    <rect x="9" y="26" width="8" height="5" rx="1.5" fill={color} opacity="0.4" />
    {/* Cards in col 2 */}
    <rect x="28" y="18" width="8" height="5" rx="1.5" fill={color} opacity="0.7" />
    {/* Card in col 3 */}
    <rect x="47" y="18" width="8" height="5" rx="1.5" fill={color} opacity="0.4" />
    {/* Check mark on col 3 card */}
    <path d="M49 21l1.5 1.5 3-3" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    {/* Moving arrow */}
    <path d="M21 32h3M37 32h3" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
  </svg>
);

const IntranetIcon = ({ color }: { color: string }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    {/* Building outline */}
    <rect x="10" y="20" width="44" height="34" rx="3" stroke={color} strokeWidth="2" fill={`${color}10`} />
    {/* Roof / header bar */}
    <rect x="10" y="20" width="44" height="10" rx="3" fill={color} opacity="0.25" />
    {/* Door */}
    <rect x="27" y="38" width="10" height="16" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
    {/* Windows */}
    <rect x="15" y="34" width="8" height="7" rx="1.5" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
    <rect x="41" y="34" width="8" height="7" rx="1.5" stroke={color} strokeWidth="1.5" fill={`${color}15`} />
    {/* Flag pole */}
    <line x1="32" y1="20" x2="32" y2="10" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M32 10 L40 13 L32 16" fill={color} opacity="0.6" />
    {/* Network dots */}
    <circle cx="18" cy="25" r="1.5" fill={color} opacity="0.8" />
    <circle cx="32" cy="25" r="1.5" fill={color} opacity="0.8" />
    <circle cx="46" cy="25" r="1.5" fill={color} opacity="0.8" />
    <line x1="19.5" y1="25" x2="30" y2="25" stroke={color} strokeWidth="1" opacity="0.5" />
    <line x1="34" y1="25" x2="44.5" y2="25" stroke={color} strokeWidth="1" opacity="0.5" />
  </svg>
);

const JobPortalIcon = ({ color }: { color: string }) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    {/* Briefcase body */}
    <rect x="10" y="24" width="44" height="30" rx="4" stroke={color} strokeWidth="2" fill={`${color}10`} />
    {/* Briefcase handle */}
    <path d="M22 24v-5a2 2 0 012-2h16a2 2 0 012 2v5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    {/* Center divider */}
    <line x1="10" y1="37" x2="54" y2="37" stroke={color} strokeWidth="1.5" opacity="0.4" />
    {/* Lock clasp */}
    <rect x="28" y="33" width="8" height="8" rx="2" stroke={color} strokeWidth="1.5" fill={`${color}20`} />
    <circle cx="32" cy="37" r="1.5" fill={color} opacity="0.8" />
    {/* Stethoscope hint (medical) */}
    <path d="M18 44 Q18 50 24 50 Q30 50 30 44" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
    <circle cx="30" cy="44" r="2" fill={color} opacity="0.5" />
    {/* Plus cross */}
    <line x1="43" y1="44" x2="43" y2="50" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    <line x1="40" y1="47" x2="46" y2="47" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
  </svg>
);

const iconMap: Record<Project["icon"], React.FC<{ color: string }>> = {
  taskflow: TaskFlowIcon,
  intranet: IntranetIcon,
  jobportal: JobPortalIcon,
};

// ── Main component ─────────────────────────────────────────────────────
const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="font-mono text-primary text-sm tracking-widest uppercase">What I've built</span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mt-2">
            Key <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mt-4" />
        </div>

        {/* Project cards */}
        <div className="space-y-6">
          {projects.map((project, i) => {
            const IconComponent = iconMap[project.icon];
            return (
              <div
                key={project.title}
                className="animate-on-scroll bg-card border border-border rounded-2xl overflow-hidden card-glow group"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="grid md:grid-cols-5 gap-0">
                  {/* Icon panel */}
                  <div
                    className="md:col-span-1 min-h-[6px] md:min-h-0 relative overflow-hidden flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${project.color}18, ${project.color}06)` }}
                  >
                    {/* Mobile top bar */}
                    <div className="md:hidden w-full h-1.5" style={{ background: project.color, opacity: 0.4 }} />
                    {/* Desktop icon */}
                    <div
                      className="hidden md:flex w-20 h-20 items-center justify-center transition-transform duration-300 group-hover:scale-110"
                    >
                      <IconComponent color={project.color} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-4 p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        {/* Mobile inline icon */}
                        <div className="md:hidden w-10 h-10 flex-shrink-0">
                          <IconComponent color={project.color} />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                            {project.title}
                          </h3>
                          <p className="text-muted text-sm font-body mt-1">{project.subtitle}</p>
                        </div>
                      </div>
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0 mt-1.5"
                        style={{ backgroundColor: project.color, boxShadow: `0 0 10px ${project.color}60` }}
                      />
                    </div>

                    {/* Tech stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-xs px-2.5 py-1 rounded-lg border"
                          style={{
                            borderColor: `${project.color}40`,
                            color: project.color,
                            background: `${project.color}08`,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Live link */}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mb-5 text-xs font-mono px-3 py-1.5 rounded-lg border transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          borderColor: `${project.color}50`,
                          color: project.color,
                          background: `${project.color}10`,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: project.color }} />
                        Live Demo →
                      </a>
                    )}

                    {/* Highlights */}
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {project.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full" style={{ backgroundColor: project.color }} />
                          <span className="text-text/70 text-sm font-body leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
