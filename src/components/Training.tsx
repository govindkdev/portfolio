import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  MapPin, 
  CheckCircle2, 
  Clock, 
  Layers, 
  ShieldCheck,
  BookOpen
} from 'lucide-react';
import { trainingData } from '../data/personal';

export const Training: React.FC = () => {
  return (
    <section id="training" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#A78BFA] text-xs font-mono mb-4 hover:border-[#8B5CF6] hover:shadow-[0_0_24px_rgba(139,92,246,0.6)] hover:bg-[#1a1b38] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6] animate-pulse" />
            06. TRAINING
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(139,92,246,0.5)] transition-all">
            Professional Training
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            Python Full Stack Development &mdash; DUCAT, Noida.
          </p>
        </div>

        {/* Training Showcase Card with Neon Purple / Blue Lighting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group rounded-3xl p-6 sm:p-10 bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] shadow-2xl hover:shadow-[0_0_60px_rgba(139,92,246,0.45),0_0_110px_rgba(59,130,246,0.25)] transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle Top Gradient Accent with Radiant Aura */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] shadow-[0_0_20px_rgba(139,92,246,0.9)]" />

          {/* Top Banner Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-[rgba(148,163,184,0.14)]">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#A78BFA] mb-2 font-semibold">
                <Terminal className="w-4 h-4 shadow-[0_0_8px_#8B5CF6]" />
                <span>Training Institute: {trainingData.provider} &bull; Noida</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-[#F5F7FF] group-hover:text-white transition-colors">
                {trainingData.title}
              </h3>
              <div className="flex items-center gap-4 text-xs sm:text-sm text-[#9AA8BC] mt-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#9AA8BC]" />
                  {trainingData.location}
                </span>
                <span className="flex items-center gap-1.5 text-[#22D3EE] font-mono shadow-sm">
                  <Clock className="w-3.5 h-3.5" />
                  Active Enrollment
                </span>
              </div>
            </div>

            {/* Status Pill with Pulsing Neon Aura */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D1421] border border-[#8B5CF6]/60 hover:border-[#8B5CF6] text-[#A78BFA] text-xs font-mono font-semibold shadow-[0_0_18px_rgba(139,92,246,0.5)] hover:shadow-[0_0_30px_rgba(139,92,246,0.85)] hover:bg-[#1a1b38] transition-all w-fit cursor-default">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6] animate-ping" />
              <span>{trainingData.status}</span>
            </div>
          </div>

          {/* Training Description */}
          <p className="text-sm sm:text-base text-[#F5F7FF]/90 leading-relaxed mb-8 max-w-3xl">
            {trainingData.description}
          </p>

          {/* Verified Learning Areas with Neon Card Hover */}
          {trainingData.learningAreas && trainingData.learningAreas.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#F5F7FF]/90 mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#60A5FA]" />
                Hands-On Practical Learning Modules
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {trainingData.learningAreas.map((area, aIdx) => (
                  <div
                    key={aIdx}
                    className="p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_35px_rgba(139,92,246,0.65),inset_0_0_15px_rgba(139,92,246,0.25)] hover:bg-[#1a1b38] hover:scale-[1.03] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-default"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F7FF] mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.9)] shrink-0" />
                        <span>{area.topic}</span>
                      </div>
                      <p className="text-xs text-[#9AA8BC] leading-relaxed group-hover:text-slate-200 transition-colors">
                        {area.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Curriculum Modules with Neon Hover Glow */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#F5F7FF]/90 mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#22D3EE]" />
              Covered Curriculum Modules ({trainingData.modules.length})
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {trainingData.modules.map((module, mIdx) => (
                <div
                  key={mIdx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:text-white hover:shadow-[0_0_18px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] hover:scale-105 transition-all text-xs text-[#F5F7FF]/90 cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_6px_#06B6D4]" />
                  <span className="font-medium">{module}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transparency & Recruiter Note */}
          <div className="p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.45)] hover:bg-[#14233c] transition-all flex items-start gap-3 text-xs text-[#9AA8BC]">
            <ShieldCheck className="w-4 h-4 text-[#60A5FA] shadow-[0_0_8px_#3B82F6] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-[#F5F7FF]">Recruiter Disclosure: </span>
              This professional track at DUCAT Noida is actively ongoing. It focuses on hands-on project creation, full-stack architectural design, and modern framework implementation to prepare for entry-level software engineering roles by April 2027.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
