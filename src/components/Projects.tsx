import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  Info, 
  X, 
  Code, 
  Layers, 
  ScanFace,
  Wrench,
  ShoppingBag,
  ArrowUpRight
} from 'lucide-react';
import { projectsData } from '../data/projects';
import type { ProjectItem } from '../types';
import { InteractiveIcon } from './InteractiveIcon';
import { GithubIcon } from './BrandIcons';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const getStatusBadge = (statusType: 'ongoing' | 'concept' | 'development') => {
    switch (statusType) {
      case 'ongoing':
        return {
          label: 'In Progress',
          classes: 'bg-emerald-500/15 border-emerald-500/50 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]',
          dot: 'bg-emerald-400 shadow-[0_0_8px_#10B981] animate-pulse',
        };
      case 'concept':
        return {
          label: 'Concept / Planning Phase',
          classes: 'bg-[#8B5CF6]/15 border-[#8B5CF6]/50 text-[#A78BFA] shadow-[0_0_12px_rgba(139,92,246,0.4)]',
          dot: 'bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]',
        };
      case 'development':
      default:
        return {
          label: 'In Development',
          classes: 'bg-[#06B6D4]/15 border-[#06B6D4]/50 text-[#22D3EE] shadow-[0_0_12px_rgba(6,182,212,0.4)]',
          dot: 'bg-[#06B6D4] shadow-[0_0_8px_#06B6D4] animate-pulse',
        };
    }
  };

  const getProjectPreview = (id: string) => {
    switch (id) {
      case 'attendx':
        return {
          icon: <ScanFace className="w-7 h-7 text-[#60A5FA] shadow-[0_0_15px_rgba(59,130,246,0.8)]" />,
          mockHeader: 'AttendX OS // Smart Campus Node',
          stats: ['Face Recognition AI', 'Dynamic QR Verification', 'Attendance Analytics'],
          gradient: 'from-[#3B82F6]/30 via-[#14233c]/85 to-[#080B12]',
          cardHoverEffect: 'hover:border-[#3B82F6] hover:shadow-[0_0_55px_rgba(59,130,246,0.65),0_0_100px_rgba(59,130,246,0.35),inset_0_0_20px_rgba(59,130,246,0.2)] hover:bg-[#13223c]',
          tagHover: 'hover:border-[#3B82F6] hover:shadow-[0_0_16px_rgba(59,130,246,0.65)] hover:bg-[#14233c] hover:text-white',
          accentColor: '#3B82F6',
          titleGlow: 'group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.9)]',
        };
      case 'versetools':
        return {
          icon: <Wrench className="w-7 h-7 text-[#22D3EE] shadow-[0_0_15px_rgba(6,182,212,0.8)]" />,
          mockHeader: 'VerseTools Suite // Client Engine',
          stats: ['Zero-Upload Privacy', 'In-Browser Processors', 'Developer Utilities'],
          gradient: 'from-[#06B6D4]/30 via-[#0f2438]/85 to-[#080B12]',
          cardHoverEffect: 'hover:border-[#06B6D4] hover:shadow-[0_0_55px_rgba(6,182,212,0.65),0_0_100px_rgba(6,182,212,0.35),inset_0_0_20px_rgba(6,182,212,0.2)] hover:bg-[#0f2438]',
          tagHover: 'hover:border-[#06B6D4] hover:shadow-[0_0_16px_rgba(6,182,212,0.65)] hover:bg-[#0f2638] hover:text-white',
          accentColor: '#06B6D4',
          titleGlow: 'group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(6,182,212,0.9)]',
        };
      case 'shopsphere-ai':
      default:
        return {
          icon: <ShoppingBag className="w-7 h-7 text-[#A78BFA] shadow-[0_0_15px_rgba(139,92,246,0.8)]" />,
          mockHeader: 'ShopSphere AI // Virtual Try-On',
          stats: ['Computer Vision Fitting', 'Product Preview', 'Smart Recommendation'],
          gradient: 'from-[#8B5CF6]/30 via-[#1a1b38]/85 to-[#080B12]',
          cardHoverEffect: 'hover:border-[#8B5CF6] hover:shadow-[0_0_55px_rgba(139,92,246,0.65),0_0_100px_rgba(139,92,246,0.35),inset_0_0_20px_rgba(139,92,246,0.2)] hover:bg-[#1a1b38]',
          tagHover: 'hover:border-[#8B5CF6] hover:shadow-[0_0_16px_rgba(139,92,246,0.65)] hover:bg-[#1a1b38] hover:text-white',
          accentColor: '#8B5CF6',
          titleGlow: 'group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(139,92,246,0.9)]',
        };
    }
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#22D3EE] text-xs font-mono mb-4 hover:border-[#06B6D4] hover:shadow-[0_0_24px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4] animate-pulse" />
            04. FEATURED PROJECTS
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all">
            Featured Projects
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            A Selection of My Development Work.
          </p>
        </div>

        {/* 3 Premium Project Cards with Vibrant Static Neon Lighting */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const badge = getStatusBadge(project.statusType);
            const preview = getProjectPreview(project.id);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`group flex flex-col justify-between rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] ${preview.cardHoverEffect} shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-3`}
              >
                <div>
                  {/* Visual Header / Cover Canvas */}
                  <div className={`relative h-48 bg-gradient-to-br ${preview.gradient} p-5 flex flex-col justify-between border-b border-[rgba(148,163,184,0.14)] overflow-hidden`}>
                    
                    {/* Top Row: Tag & Status Badge */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#F5F7FF] bg-[#080B12]/85 px-2.5 py-1 rounded-md border border-[rgba(148,163,184,0.2)] shadow-sm">
                        0{index + 1} // PROJECT
                      </span>
                      <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-medium border ${badge.classes}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                        <span>{badge.label}</span>
                      </div>
                    </div>

                    {/* Interactive UI Mock Window with Neon Header */}
                    <div className="relative z-10 mt-2 p-3 rounded-xl bg-[#080B12]/90 border border-[rgba(148,163,184,0.2)] backdrop-blur-md shadow-inner">
                      <div className="flex items-center justify-between pb-2 mb-2 border-b border-[rgba(148,163,184,0.14)]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-rose-500/90 shadow-[0_0_6px_rgba(244,63,94,0.8)]" />
                          <span className="w-2 h-2 rounded-full bg-amber-500/90 shadow-[0_0_6px_rgba(245,158,11,0.8)]" />
                          <span className="w-2 h-2 rounded-full bg-emerald-500/90 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                          <span className="text-[10px] font-mono text-[#9AA8BC] ml-2 truncate">
                            {preview.mockHeader}
                          </span>
                        </div>
                        <div className="p-1 rounded bg-[#0D1421]">
                          {preview.icon}
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1">
                        {preview.stats.map((stat, sIdx) => (
                          <span key={sIdx} className="text-[10px] font-mono text-[#22D3EE] bg-[#06B6D4]/15 px-2 py-0.5 rounded border border-[#06B6D4]/35 shadow-[0_0_8px_rgba(6,182,212,0.3)]">
                            {stat}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Title Bar inside Canvas */}
                    <div className="relative z-10 pt-1">
                      <h3 className={`font-heading font-black text-xl text-[#F5F7FF] ${preview.titleGlow} transition-all`}>
                        {project.title}
                      </h3>
                      <p className="text-xs font-mono text-[#9AA8BC] truncate group-hover:text-slate-200 transition-colors">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#9AA8BC] leading-relaxed mb-5 min-h-[4rem] group-hover:text-slate-200 transition-colors">
                      {project.description}
                    </p>

                    {/* My Contribution Box with Neon Border on Hover */}
                    <div className="p-3.5 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] hover:bg-[#14233c] transition-all mb-5">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#60A5FA] uppercase tracking-wider mb-1">
                        <Code className="w-3.5 h-3.5" />
                        <span>My Contribution:</span>
                      </div>
                      <p className="text-xs text-[#F5F7FF] font-medium leading-relaxed">
                        {project.myContribution}
                      </p>
                      {project.isTeamProject && (
                        <span className="inline-block mt-1.5 text-[10px] text-amber-400 font-mono">
                          * Collaborative Team Project (Lead Frontend Contributor)
                        </span>
                      )}
                    </div>

                    {/* Key Features Preview */}
                    <div className="space-y-1.5 mb-5">
                      <div className="text-[11px] font-mono text-[#9AA8BC]/70 uppercase tracking-wider">
                        Key Features:
                      </div>
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-[#F5F7FF]/90">
                          <CheckCircle className="w-3.5 h-3.5 text-[#06B6D4] shadow-[0_0_6px_rgba(6,182,212,0.9)] shrink-0 mt-0.5" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                      {project.features.length > 3 && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-[11px] text-[#A78BFA] hover:text-white font-mono pl-5 hover:underline hover:drop-shadow-[0_0_10px_rgba(139,92,246,0.9)] text-left cursor-pointer transition-all"
                        >
                          + {project.features.length - 3} more features (View all)
                        </button>
                      )}
                    </div>

                    {/* Technologies Tag Cloud with Neon Hover Glow */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-mono bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#9AA8BC] ${preview.tagHover} hover:scale-105 transition-all cursor-default`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions with High-Power Neon Buttons */}
                <div className="px-6 pb-6 pt-3 border-t border-[rgba(148,163,184,0.14)] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-[#F5F7FF] bg-[#0D1421] border border-[rgba(148,163,184,0.2)] hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.65)] hover:bg-[#14233c] hover:scale-105 transition-all cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>View System Specs</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl ? (
                      <InteractiveIcon
                        variant="github"
                        size="sm"
                        href={project.githubUrl}
                        target="_blank"
                        ariaLabel={`GitHub Repository for ${project.title}`}
                        icon={<GithubIcon className="w-3.5 h-3.5" />}
                      />
                    ) : (
                      <span 
                        title="Repository link internal" 
                        className="text-[10px] font-mono text-[#9AA8BC]/60 px-2 py-1 rounded bg-[#080B12] border border-[rgba(148,163,184,0.14)]"
                      >
                        Internal
                      </span>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.2)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.7)] hover:bg-[#0f2638] text-[#22D3EE] hover:text-white transition-all cursor-pointer"
                        aria-label={`Live Demo of ${project.title}`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MODAL: Technical System Specifications */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-[#080B12]/85 backdrop-blur-md"
              />

              {/* Modal Box with Radiant Neon Border */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111B2B] border-2 border-[#3B82F6] shadow-[0_0_60px_rgba(59,130,246,0.6),0_0_120px_rgba(139,92,246,0.35)] p-6 sm:p-8"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between pb-4 mb-6 border-b border-[rgba(148,163,184,0.18)]">
                  <div>
                    <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider block mb-1">
                      System Architecture &amp; Technical Specs
                    </span>
                    <h3 className="text-2xl font-heading font-black text-[#F5F7FF]">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-[#9AA8BC] mt-0.5">
                      {selectedProject.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="p-2 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.2)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] text-[#9AA8BC] hover:text-[#F5F7FF] transition-all cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Details Grid */}
                <div className="space-y-6">
                  {/* Status & Project Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all">
                      <span className="text-[11px] font-mono text-[#9AA8BC] uppercase tracking-wider block mb-1">
                        Development Status
                      </span>
                      <span className="text-sm font-semibold text-[#F5F7FF]">
                        {selectedProject.status}
                      </span>
                    </div>
                    <div className="p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.45)] hover:bg-[#14233c] transition-all">
                      <span className="text-[11px] font-mono text-[#9AA8BC] uppercase tracking-wider block mb-1">
                        Project Role
                      </span>
                      <span className="text-sm font-semibold text-[#60A5FA]">
                        {selectedProject.role}
                      </span>
                    </div>
                  </div>

                  {/* My Contribution Details */}
                  <div className="p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all">
                    <span className="text-xs font-mono text-[#22D3EE] uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
                      <Code className="w-3.5 h-3.5" />
                      Detailed Contribution Breakdown:
                    </span>
                    <p className="text-xs sm:text-sm text-[#F5F7FF]/90 leading-relaxed">
                      {selectedProject.myContribution}
                    </p>
                  </div>

                  {/* All Features Checklist */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BC] mb-3 flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#60A5FA]" />
                      Complete Feature Set ({selectedProject.features.length}):
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedProject.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-2.5 rounded-lg bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_15px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all text-xs text-[#F5F7FF]/90"
                        >
                          <CheckCircle className="w-4 h-4 text-[#06B6D4] shadow-[0_0_8px_rgba(6,182,212,0.9)] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA8BC] mb-2.5">
                      Technologies &amp; Architecture:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3 py-1 rounded-lg text-xs font-mono bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_15px_rgba(59,130,246,0.6)] hover:bg-[#14233c] hover:text-white transition-all text-[#9AA8BC]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="mt-8 pt-4 border-t border-[rgba(148,163,184,0.18)] flex items-center justify-between">
                  <div className="text-xs font-mono text-[#9AA8BC]/60">
                    Transparent disclosure for recruiters &amp; technical evaluators
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="neon-btn-primary px-5 py-2.5 rounded-xl text-xs font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] cursor-pointer"
                  >
                    Close Specs
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
