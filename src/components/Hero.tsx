import React, { useState, useEffect } from "react";
import { personalInfo } from "../data/portfolioData";

const Hero: React.FC = () => {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = personalInfo.taglines[taglineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else {
      setIsDeleting(false);
      setTaglineIndex((i) => (i + 1) % personalInfo.taglines.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, taglineIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-dark bg-grid overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float pointer-events-none" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"
        style={{ animation: "float 8s ease-in-out infinite reverse" }}
      />
      <div
        className="absolute top-1/2 right-1/3 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"
        style={{ animation: "float 7s ease-in-out infinite 2s" }}
      />

      {/* Decorative corner lines */}
      <div className="absolute top-24 left-8 w-20 h-20 border-l-2 border-t-2 border-primary/30 hidden lg:block" />
      <div className="absolute bottom-24 right-8 w-20 h-20 border-r-2 border-b-2 border-primary/30 hidden lg:block" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6 animate-fade-up">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="font-mono text-primary text-xs tracking-wider">
                Available for opportunities
              </span>
            </div>

            <h1
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-none mb-4 animate-fade-up"
              style={{ animationDelay: "0.1s" }}
            >
              <span className="text-white block">Hi, I'm</span>
              <span className="text-gradient block mt-1">Kannan S</span>
            </h1>

            {/* Typewriter */}
            <div
              className="font-mono text-lg sm:text-xl text-primary mb-6 h-8 animate-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              <span>{displayed}</span>
              <span className="typing-cursor" />
            </div>

            <p
              className="text-text/70 font-body text-base sm:text-lg leading-relaxed mb-8 max-w-lg animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              {personalInfo.summary}
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-4 mb-10 animate-fade-up"
              style={{ animationDelay: "0.4s" }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group px-6 py-3 bg-primary text-dark font-display font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                View Projects
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="px-6 py-3 border border-border text-text font-body text-sm rounded-xl hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div
              className="flex items-center gap-6 animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-primary transition-colors text-sm font-mono flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-primary transition-colors text-sm font-mono flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right — Stats card */}
          <div className="relative flex justify-center lg:justify-end animate-fade-up" style={{ animationDelay: "0.4s" }}>
            <div className="relative">
              {/* Main card */}
              <div className="bg-surface border border-border rounded-2xl p-8 w-80 card-glow">
                {/* Avatar placeholder */}
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary/20 to-blue-500/20 border border-primary/30 flex items-center justify-center mb-6 mx-auto">
                  <span className="font-display font-bold text-4xl text-gradient">K</span>
                </div>

                <div className="text-center mb-6">
                  <div className="font-display font-bold text-xl text-white">{personalInfo.name}</div>
                  <div className="text-muted text-sm font-body mt-1">{personalInfo.title}</div>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    <span className="text-green-400 text-xs font-mono">Available Now</span>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: personalInfo.experience, label: "Years Exp." },
                    { value: personalInfo.projects, label: "Projects" },
                    { value: personalInfo.perfImproved, label: "Perf Boost" },
                    { value: personalInfo.teamLed, label: "Team Led" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-dark rounded-xl p-3 text-center border border-border"
                    >
                      <div className="font-display font-bold text-xl text-primary">{stat.value}</div>
                      <div className="text-muted text-xs font-body mt-0.5">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating tags */}
              <div className="absolute -top-4 -right-4 bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
                <span className="font-mono text-xs text-primary">React.js</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
                <span className="font-mono text-xs text-blue-400">TypeScript</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="font-mono text-xs text-muted">scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
