import React from "react";
import { personalInfo, navLinks } from "../data/portfolioData";

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="font-display font-bold text-xl tracking-tight">
            <span className="text-primary">&lt;</span>
            <span className="text-white">KS</span>
            <span className="text-primary">/&gt;</span>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-muted hover:text-primary font-mono text-xs transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="text-muted font-mono text-xs">
            © 2026 {personalInfo.name}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
