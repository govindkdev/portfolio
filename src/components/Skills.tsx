import React from 'react';
import { motion } from 'framer-motion';
import { 
  Atom, 
  FileCode2, 
  Code2, 
  Palette, 
  Layout, 
  Sparkles, 
  Terminal, 
  Server, 
  Cpu, 
  Database, 
  Table, 
  GitBranch, 
  Code, 
  Zap, 
  Network, 
  Boxes, 
  Layers, 
  Shield, 
  FileSpreadsheet, 
  Send, 
  Package, 
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import { skillCategories } from '../data/skills';
import { GithubIcon } from './BrandIcons';

export const Skills: React.FC = () => {
  // Map string icon names to Lucide icon components with static vibrant neon colors
  const renderIcon = (name: string, accent: 'blue' | 'purple' | 'cyan') => {
    const iconColor = 
      accent === 'blue' 
        ? 'text-[#60A5FA]' 
        : accent === 'purple' 
        ? 'text-[#A78BFA]' 
        : 'text-[#22D3EE]';
    const iconClass = `w-4 h-4 sm:w-5 sm:h-5 ${iconColor}`;

    switch (name) {
      case 'Atom': return <Atom className={iconClass} />;
      case 'FileCode2': return <FileCode2 className={iconClass} />;
      case 'Code2': return <Code2 className={iconClass} />;
      case 'Palette': return <Palette className={iconClass} />;
      case 'Layout': return <Layout className={iconClass} />;
      case 'Sparkles': return <Sparkles className={iconClass} />;
      case 'Terminal': return <Terminal className={iconClass} />;
      case 'Server': return <Server className={iconClass} />;
      case 'Cpu': return <Cpu className={iconClass} />;
      case 'Database': return <Database className={iconClass} />;
      case 'Table': return <Table className={iconClass} />;
      case 'GitBranch': return <GitBranch className={iconClass} />;
      case 'Github': return <GithubIcon className={iconClass} />;
      case 'Code': return <Code className={iconClass} />;
      case 'Zap': return <Zap className={iconClass} />;
      case 'Network': return <Network className={iconClass} />;
      case 'Boxes': return <Boxes className={iconClass} />;
      case 'Shield': return <Shield className={iconClass} />;
      case 'FileSpreadsheet': return <FileSpreadsheet className={iconClass} />;
      case 'Send': return <Send className={iconClass} />;
      case 'Package': return <Package className={iconClass} />;
      default: return <Layers className={iconClass} />;
    }
  };

  const getAccentStyles = (accent: 'blue' | 'purple' | 'cyan') => {
    switch (accent) {
      case 'purple':
        return {
          pill: 'bg-[#8B5CF6]/20 border-[#8B5CF6]/50 text-[#A78BFA] shadow-[0_0_15px_rgba(139,92,246,0.4)]',
          dot: 'bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]',
          borderHover: 'hover:border-[#8B5CF6] hover:shadow-[0_0_35px_rgba(139,92,246,0.65),inset_0_0_15px_rgba(139,92,246,0.25)] hover:bg-[#1a1b38]',
          iconBg: 'bg-[#8B5CF6]/20 border-[#8B5CF6]/50 text-[#A78BFA] shadow-[0_0_15px_rgba(139,92,246,0.4)]',
          cardHover: 'hover:border-[#8B5CF6] hover:shadow-[0_0_50px_rgba(139,92,246,0.35)]',
          textHover: 'group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(139,92,246,0.8)]',
        };
      case 'cyan':
        return {
          pill: 'bg-[#06B6D4]/20 border-[#06B6D4]/50 text-[#22D3EE] shadow-[0_0_15px_rgba(6,182,212,0.4)]',
          dot: 'bg-[#06B6D4] shadow-[0_0_10px_#06B6D4]',
          borderHover: 'hover:border-[#06B6D4] hover:shadow-[0_0_35px_rgba(6,182,212,0.65),inset_0_0_15px_rgba(6,182,212,0.25)] hover:bg-[#0f2638]',
          iconBg: 'bg-[#06B6D4]/20 border-[#06B6D4]/50 text-[#22D3EE] shadow-[0_0_15px_rgba(6,182,212,0.4)]',
          cardHover: 'hover:border-[#06B6D4] hover:shadow-[0_0_50px_rgba(6,182,212,0.35)]',
          textHover: 'group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(6,182,212,0.8)]',
        };
      case 'blue':
      default:
        return {
          pill: 'bg-[#3B82F6]/20 border-[#3B82F6]/50 text-[#60A5FA] shadow-[0_0_15px_rgba(59,130,246,0.4)]',
          dot: 'bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]',
          borderHover: 'hover:border-[#3B82F6] hover:shadow-[0_0_35px_rgba(59,130,246,0.65),inset_0_0_15px_rgba(59,130,246,0.25)] hover:bg-[#14233c]',
          iconBg: 'bg-[#3B82F6]/20 border-[#3B82F6]/50 text-[#60A5FA] shadow-[0_0_15px_rgba(59,130,246,0.4)]',
          cardHover: 'hover:border-[#3B82F6] hover:shadow-[0_0_50px_rgba(59,130,246,0.35)]',
          textHover: 'group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]',
        };
    }
  };

  const getStatusBadge = (status?: 'Comfortable' | 'Familiar' | 'Currently Learning') => {
    switch (status) {
      case 'Comfortable':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/50 text-emerald-400 shrink-0 shadow-[0_0_12px_rgba(16,185,129,0.4)]">
            Comfortable
          </span>
        );
      case 'Currently Learning':
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#8B5CF6]/20 border border-[#8B5CF6]/60 text-[#A78BFA] shrink-0 font-medium shadow-[0_0_14px_rgba(139,92,246,0.5)]">
            Currently Learning
          </span>
        );
      case 'Familiar':
      default:
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-[#06B6D4]/15 border border-[#06B6D4]/50 text-[#22D3EE] shrink-0 shadow-[0_0_12px_rgba(6,182,212,0.4)]">
            Familiar
          </span>
        );
    }
  };

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#60A5FA] text-xs font-mono mb-4 hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.6)] hover:bg-[#14233c] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] animate-pulse" />
            03. TECHNICAL SKILLS
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            Technical Skills
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            Organized Technical Competencies.
          </p>

          {/* Transparent Status Legend with Neon Glows */}
          <div className="flex flex-wrap items-center gap-3 mt-4 text-xs font-mono">
            <span className="text-[#9AA8BC]">Legend:</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
              <span className="text-emerald-400">Comfortable</span>
              <span className="text-[#9AA8BC]/60">(Production / Core)</span>
            </div>
            <span className="text-[#9AA8BC]/40">&bull;</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] shadow-[0_0_8px_#06B6D4]" />
              <span className="text-[#22D3EE]">Familiar</span>
              <span className="text-[#9AA8BC]/60">(Academic / Practical)</span>
            </div>
            <span className="text-[#9AA8BC]/40">&bull;</span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA] shadow-[0_0_8px_#8B5CF6]" />
              <span className="text-[#A78BFA]">Currently Learning</span>
              <span className="text-[#9AA8BC]/60">(Active DUCAT training)</span>
            </div>
          </div>
        </div>

        {/* 5 Organized Categories Grid with Neon Card Glows */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category) => {
            const styles = getAccentStyles(category.accent);
            return (
              <motion.div
                key={category.categoryNumber}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`rounded-2xl p-6 sm:p-7 bg-[#111B2B] border border-[rgba(148,163,184,0.18)] ${styles.cardHover} shadow-xl flex flex-col justify-between transition-all duration-300`}
              >
                <div>
                  {/* Category Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5 pb-4 border-b border-[rgba(148,163,184,0.14)]">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${styles.dot}`} />
                        <span className="text-xs font-mono text-[#9AA8BC]">Category {category.categoryNumber}</span>
                        <span className="text-xs text-[#9AA8BC]/50">&bull;</span>
                        <h3 className="text-lg sm:text-xl font-heading font-bold text-[#F5F7FF]">
                          {category.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#9AA8BC] mt-1 max-w-md">
                        {category.description}
                      </p>
                    </div>
                    <span className={`text-[11px] font-mono px-2.5 py-1 rounded-md border w-fit shrink-0 ${styles.pill}`}>
                      {category.skills.length} Skills
                    </span>
                  </div>

                  {/* Skills Items Grid with High-Impact Neon Hover */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.skills.map((skill, sIndex) => (
                      <motion.div
                        key={sIndex}
                        whileHover={{ y: -4, scale: 1.03 }}
                        transition={{ duration: 0.2 }}
                        className={`flex items-start gap-3 p-3.5 rounded-xl bg-[#0D1421]/90 border border-[rgba(148,163,184,0.16)] ${styles.borderHover} transition-all duration-300 group cursor-default`}
                      >
                        <div className={`p-2.5 rounded-lg border shrink-0 ${styles.iconBg} transition-transform group-hover:scale-110 mt-0.5`}>
                          {renderIcon(skill.icon, category.accent)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5 mb-1">
                            <span className={`text-xs sm:text-sm font-semibold text-[#F5F7FF] ${styles.textHover} transition-all truncate`}>
                              {skill.name}
                            </span>
                            {getStatusBadge(skill.status)}
                          </div>
                          {skill.description && (
                            <p className="text-[11px] text-[#9AA8BC] group-hover:text-slate-200 leading-relaxed transition-colors">
                              {skill.description}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Ethical Recruiter Guarantee Note with Neon Border on Hover */}
        <div className="mt-10 p-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all flex items-center justify-between flex-wrap gap-3 text-xs text-[#9AA8BC]">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
            <span>
              <strong className="text-[#F5F7FF]">Integrity Commitment:</strong> All skills reflect active computer science coursework at AKTU and hands-on training at DUCAT. No inflated percentages or simulated expertise.
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[#06B6D4] text-[11px]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Honest Evaluation</span>
          </div>
        </div>

      </div>
    </section>
  );
};
