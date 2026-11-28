import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Terminal, 
  Sparkles, 
  Layers, 
  Mail, 
  FileDown, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { personalData, aboutCards } from '../data/personal';

interface AboutProps {
  onOpenResumeModal?: () => void;
}

export const About: React.FC<AboutProps> = ({ onOpenResumeModal }) => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#60A5FA] text-xs font-mono mb-4 hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.6)] hover:bg-[#14233c] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] animate-pulse" />
            02. ABOUT ME
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            About Me
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            My Journey in Software Development.
          </p>
        </div>

        {/* PRIMARY BIOGRAPHY CARD with High-Impact Neon Hover Aura */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group rounded-3xl p-6 sm:p-10 md:p-12 bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] shadow-2xl hover:shadow-[0_0_60px_rgba(59,130,246,0.45),0_0_110px_rgba(139,92,246,0.25)] transition-all duration-300 relative overflow-hidden mb-12"
        >
          {/* Subtle Top Accent Gradient Line with Radiant Glow */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] shadow-[0_0_20px_rgba(59,130,246,0.9)]" />
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-4xl space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#06B6D4]">
                <Sparkles className="w-4 h-4 shadow-[0_0_8px_#06B6D4]" />
                <span>Professional Background</span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FF] leading-snug">
                Final-Year Computer Science Student &amp; Aspiring Full-Stack Software Engineer
              </h3>

              {/* Biographical Content */}
              <div className="space-y-3 text-sm sm:text-base text-[#9AA8BC] leading-relaxed">
                <p>
                  I am a final-year B.Tech Computer Science student at <strong className="text-[#F5F7FF]">GCRG Group of Institutions</strong>, affiliated with <strong className="text-[#F5F7FF]">Dr. A.P.J. Abdul Kalam Technical University (AKTU)</strong>, Lucknow. My passion lies in building functional, reliable, and user-centric web applications.
                </p>
                <p>
                  To bridge academic computer science principles with production software engineering, I am currently undergoing intensive <strong className="text-[#F5F7FF]">Python Full Stack Development</strong> training at <strong className="text-[#F5F7FF]">DUCAT, Noida</strong>.
                </p>
                <p>
                  I work across both frontend and backend technologies&mdash;developing interactive clients with React, JavaScript, and Tailwind CSS, while architecting structured backends and REST APIs using Python, Django, FastAPI, and relational SQL databases.
                </p>
                <p>
                  I enjoy turning conceptual ideas into clean, practical software solutions with high code clarity and maintainability. My primary career objective is to become a proficient <strong className="text-[#60A5FA]">Python Full Stack Developer / Software Engineer</strong> contributing to high-impact products.
                </p>
              </div>

              {/* Career Objective Highlight Pill with Neon Glow on Hover */}
              <div className="pt-2">
                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#080B12]/80 border border-[#3B82F6]/40 hover:border-[#3B82F6] hover:shadow-[0_0_25px_rgba(59,130,246,0.6),inset_0_0_10px_rgba(59,130,246,0.2)] hover:bg-[#14233c] text-xs text-[#9AA8BC] hover:text-[#F5F7FF] transition-all cursor-default">
                  <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />
                  <span>
                    <strong className="text-[#F5F7FF]">Primary Target:</strong> Securing a Python Full Stack Developer / Software Engineer role by April 2027.
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions Panel */}
            <div className="shrink-0 flex flex-col gap-3 min-w-[220px]">
              <a
                href={personalData.resume.pdfUrl}
                download={personalData.resume.filename}
                className="neon-btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] cursor-pointer"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="neon-btn-outline inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-xs text-[#9AA8BC] hover:text-white cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#06B6D4]" />
                <span>Get in Touch</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              {onOpenResumeModal && (
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="text-xs font-mono text-[#9AA8BC] hover:text-[#06B6D4] hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-colors py-1 cursor-pointer text-center"
                >
                  Or preview online &rarr;
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* 3 SUMMARY CARDS BELOW THE TEXT with High-Impact Neon Lighting & Static Colors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Education (Electric Blue Neon) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_40px_rgba(59,130,246,0.7),inset_0_0_20px_rgba(59,130,246,0.25)] hover:bg-[#14233c] transition-all duration-300 hover:-translate-y-2 relative group cursor-default"
          >
            <div className="w-11 h-11 rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/50 flex items-center justify-center text-[#60A5FA] mb-4 shadow-[0_0_18px_rgba(59,130,246,0.45)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.9)] group-hover:scale-110 transition-all">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono text-[#60A5FA] uppercase tracking-wider mb-1 font-semibold group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">
              {aboutCards[0].title}
            </div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7FF] mb-2 group-hover:text-white transition-colors">
              {aboutCards[0].detail}
            </h4>
            <p className="text-xs text-[#9AA8BC] leading-relaxed group-hover:text-slate-200 transition-colors">
              {aboutCards[0].institution}
            </p>
          </motion.div>

          {/* Card 2: Specialization (Cyber Purple Neon) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_40px_rgba(139,92,246,0.7),inset_0_0_20px_rgba(139,92,246,0.25)] hover:bg-[#1a1b38] transition-all duration-300 hover:-translate-y-2 relative group cursor-default"
          >
            <div className="w-11 h-11 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 flex items-center justify-center text-[#A78BFA] mb-4 shadow-[0_0_18px_rgba(139,92,246,0.45)] group-hover:shadow-[0_0_30px_rgba(139,92,246,0.9)] group-hover:scale-110 transition-all">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono text-[#A78BFA] uppercase tracking-wider mb-1 font-semibold group-hover:drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]">
              {aboutCards[1].title}
            </div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7FF] mb-2 group-hover:text-white transition-colors">
              {aboutCards[1].detail}
            </h4>
            <p className="text-xs text-[#9AA8BC] leading-relaxed group-hover:text-slate-200 transition-colors">
              {aboutCards[1].institution}
            </p>
          </motion.div>

          {/* Card 3: Focus (Radiant Aqua/Cyan Neon) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_40px_rgba(6,182,212,0.7),inset_0_0_20px_rgba(6,182,212,0.25)] hover:bg-[#0f2638] transition-all duration-300 hover:-translate-y-2 relative group cursor-default"
          >
            <div className="w-11 h-11 rounded-xl bg-[#06B6D4]/20 border border-[#06B6D4]/50 flex items-center justify-center text-[#22D3EE] mb-4 shadow-[0_0_18px_rgba(6,182,212,0.45)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.9)] group-hover:scale-110 transition-all">
              <Layers className="w-5 h-5" />
            </div>
            <div className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider mb-1 font-semibold group-hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">
              {aboutCards[2].title}
            </div>
            <h4 className="font-heading font-bold text-lg text-[#F5F7FF] mb-2 group-hover:text-white transition-colors">
              {aboutCards[2].detail}
            </h4>
            <p className="text-xs text-[#9AA8BC] leading-relaxed group-hover:text-slate-200 transition-colors">
              {aboutCards[2].institution}
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
