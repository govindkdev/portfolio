import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  CheckCircle2,
  Code2
} from 'lucide-react';
import { educationData } from '../data/personal';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#60A5FA] text-xs font-mono mb-4 hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.6)] hover:bg-[#14233c] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] animate-pulse" />
            05. EDUCATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            Education
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            Academic Qualifications &amp; Engineering Coursework.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[rgba(148,163,184,0.18)] ml-2 sm:ml-6 space-y-10">
          {educationData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative group"
            >
              {/* Timeline Node Dot with Vibrant Neon Aura */}
              <div 
                className={`absolute -left-[31px] sm:-left-[47px] top-2 w-5 h-5 rounded-full border-4 border-[#080B12] transition-all duration-300 ${
                  item.current 
                    ? 'bg-[#3B82F6] shadow-[0_0_25px_#3B82F6,0_0_45px_rgba(59,130,246,0.85)] scale-125' 
                    : 'bg-[#162235] group-hover:bg-[#06B6D4] group-hover:shadow-[0_0_25px_#06B6D4,0_0_45px_rgba(6,182,212,0.85)] group-hover:scale-125'
                }`} 
              />

              {/* Education Card with High-Impact Neon Hover */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_45px_rgba(59,130,246,0.65),inset_0_0_18px_rgba(59,130,246,0.25)] hover:bg-[#14233c] shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-default">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="text-xs font-mono font-medium text-[#22D3EE] flex items-center gap-1.5 mb-1 group-hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]">
                      <GraduationCap className="w-4 h-4" />
                      {item.field ? `${item.field}` : 'Foundational Schooling'}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FF] group-hover:text-white transition-colors">
                      {item.degree}
                    </h3>
                  </div>

                  {/* Score Pill with Neon Lighting */}
                  <div className="sm:text-right shrink-0">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0D1421] border border-[#3B82F6]/60 text-[#60A5FA] font-mono text-sm font-bold shadow-[0_0_18px_rgba(59,130,246,0.45)] hover:shadow-[0_0_30px_rgba(59,130,246,0.85)] hover:border-[#3B82F6] hover:bg-[#14233c] transition-all">
                      <Award className="w-4 h-4 text-[#22D3EE]" />
                      <span>{item.score}</span>
                    </div>
                    <div className="text-[11px] font-mono text-[#9AA8BC] mt-1">
                      {item.scoreLabel}
                    </div>
                  </div>
                </div>

                {/* Institution & Location */}
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-[#9AA8BC] mb-4 pb-4 border-b border-[rgba(148,163,184,0.14)]">
                  <span className="text-[#F5F7FF] font-medium flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#A78BFA]" />
                    {item.institution}
                  </span>
                  {item.affiliation && (
                    <span className="text-[#9AA8BC]">
                      &bull; {item.affiliation}
                    </span>
                  )}
                  <span className="flex items-center gap-1 text-[#9AA8BC]/70">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.duration}
                  </span>
                  <span className="flex items-center gap-1 text-[#9AA8BC]/70">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>

                {/* Relevant Coursework with Neon Pill Hover */}
                {item.coursework && item.coursework.length > 0 && (
                  <div className="mb-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-[#F5F7FF]/90 flex items-center gap-1.5 mb-2.5">
                      <Code2 className="w-3.5 h-3.5 text-[#22D3EE]" />
                      Relevant Engineering Coursework:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.coursework.map((course, cIdx) => (
                        <span
                          key={cIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:text-white hover:shadow-[0_0_18px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] hover:scale-105 transition-all text-[#9AA8BC] cursor-default"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Academic Highlights */}
                {item.highlights && item.highlights.length > 0 && (
                  <div className="space-y-1.5 pt-2">
                    {item.highlights.map((highlight, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[#9AA8BC] group-hover:text-slate-200 transition-colors">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] shadow-[0_0_8px_rgba(59,130,246,0.8)] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
