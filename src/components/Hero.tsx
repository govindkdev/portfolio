import React from 'react';
import { motion } from 'framer-motion';
import { 
  FolderGit2, 
  FileDown, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  CheckCircle2, 
  Code2 
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useTypewriter } from '../hooks/useTypewriter';
import { InteractiveIcon } from './InteractiveIcon';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface HeroProps {
  onOpenResumeModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal: _onOpenResumeModal }) => {
  const { text } = useTypewriter({
    phrases: personalData.roles,
    typingSpeed: 70,
    deletingSpeed: 35,
    pauseDuration: 2000,
  });

  // Static tech badge hover styles matching tech identities
  const getTechBadgeHover = (skill: string) => {
    switch (skill.toLowerCase()) {
      case 'python':
        return 'hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.7),inset_0_0_8px_rgba(59,130,246,0.25)] hover:bg-[#14233c] text-[#93C5FD]';
      case 'react':
        return 'hover:border-[#06B6D4] hover:shadow-[0_0_24px_rgba(6,182,212,0.7),inset_0_0_8px_rgba(6,182,212,0.25)] hover:bg-[#0f2638] text-[#67E8F9]';
      case 'javascript':
        return 'hover:border-[#F59E0B] hover:shadow-[0_0_24px_rgba(245,158,11,0.7),inset_0_0_8px_rgba(245,158,11,0.25)] hover:bg-[#272113] text-[#FDE047]';
      case 'typescript':
        return 'hover:border-[#38bdf8] hover:shadow-[0_0_24px_rgba(56,189,248,0.7),inset_0_0_8px_rgba(56,189,248,0.25)] hover:bg-[#0c2e4e] text-[#7DD3FC]';
      case 'sql':
      default:
        return 'hover:border-[#10B981] hover:shadow-[0_0_24px_rgba(16,185,129,0.7),inset_0_0_8px_rgba(16,185,129,0.25)] hover:bg-[#0c2f25] text-[#6EE7B7]';
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#080B12]"
    >
      {/* Background ambient lighting - rich neon depth */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B82F6]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/3 w-80 h-80 bg-[#06B6D4]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Hero Presentation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            {/* Small Greeting & Status with Neon Glow on Hover */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-xs font-mono tracking-wider text-[#06B6D4] hover:border-[#06B6D4] hover:shadow-[0_0_24px_rgba(6,182,212,0.65),inset_0_0_10px_rgba(6,182,212,0.2)] hover:bg-[#0f2638] hover:text-white transition-all cursor-default">
                <Terminal className="w-3.5 h-3.5" />
                <span>HELLO, I&apos;M</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111B2B] border border-emerald-500/40 text-xs font-mono text-emerald-400 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.7),inset_0_0_10px_rgba(16,185,129,0.2)] hover:bg-[#0c2f25] hover:text-white transition-all cursor-default">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,1)]" />
                </span>
                <span>Open to Opportunities</span>
              </div>
            </div>

            {/* Name Heading with Radiant Glow on Hover */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-[#F5F7FF] mb-2 hover:drop-shadow-[0_0_35px_rgba(59,130,246,0.7)] transition-all">
              {personalData.name}
            </h1>

            {/* Main Title & Typewriter */}
            <div className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#A78BFA] to-[#22D3EE] mb-4 min-h-[1.3em] flex items-center drop-shadow-[0_0_25px_rgba(59,130,246,0.5)]">
              <span>{text}</span>
              <span 
                className="inline-block w-[3px] h-[0.9em] ml-1.5 bg-[#06B6D4] rounded-sm shadow-[0_0_14px_rgba(6,182,212,1)] animate-pulse" 
                aria-hidden="true" 
              />
            </div>

            {/* Supporting Headline */}
            <h2 className="text-lg sm:text-xl font-medium text-[#F5F7FF]/90 mb-4">
              {personalData.headline}
            </h2>

            {/* Introduction Paragraphs */}
            <div className="space-y-3 text-sm sm:text-base text-[#9AA8BC] leading-relaxed max-w-2xl mb-6">
              <p>
                &ldquo;I&apos;m Govind Kushwaha, a final-year B.Tech Computer Science student passionate about software development and full-stack engineering.
              </p>
              <p>
                I&apos;m developing my skills in Python programming, frontend development, backend technologies, REST APIs, and database management while building practical web applications.&rdquo;
              </p>
            </div>

            {/* Additional Information Badges with Vibrant Static Neon Glow on Hover */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] text-xs font-mono text-[#60A5FA] hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.65),inset_0_0_10px_rgba(59,130,246,0.25)] hover:bg-[#14233c] hover:scale-105 transition-all cursor-default">
                <GraduationCap className="w-3.5 h-3.5 text-[#60A5FA]" />
                B.Tech CSE | Class of 2027
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] text-xs font-mono text-[#22D3EE] hover:border-[#06B6D4] hover:shadow-[0_0_24px_rgba(6,182,212,0.65),inset_0_0_10px_rgba(6,182,212,0.25)] hover:bg-[#0f2638] hover:scale-105 transition-all cursor-default">
                <MapPin className="w-3.5 h-3.5 text-[#22D3EE]" />
                GCRG Group of Institutions, Lucknow
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] text-xs font-mono text-emerald-400 hover:border-emerald-400 hover:shadow-[0_0_24px_rgba(16,185,129,0.65),inset_0_0_10px_rgba(16,185,129,0.25)] hover:bg-[#0c2f25] hover:scale-105 transition-all cursor-default">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                India
              </span>
            </div>

            {/* Technology Highlights: Python | React | JavaScript | SQL with Static Neon Glow */}
            <div className="mb-8">
              <span className="text-xs font-mono text-[#9AA8BC]/70 uppercase tracking-wider block mb-2">
                Technology Highlights:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {personalData.heroSkills.map((skill) => (
                  <span
                    key={skill}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D1421] border border-[rgba(148,163,184,0.2)] text-xs font-mono hover:scale-105 transition-all cursor-default ${getTechBadgeHover(skill)}`}
                  >
                    <Code2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* HERO BUTTONS: Explore Projects, Download Resume, Contact Me */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              {/* 1. Explore Projects (Primary button with intense Neon Blue & Cyan lighting) */}
              <a
                href="#projects"
                className="neon-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4 text-white" />
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {/* 2. Download Resume (Secondary button with Neon Purple lighting) */}
              <div className="inline-flex rounded-xl shadow-sm">
                <a
                  href={personalData.resume.pdfUrl}
                  download={personalData.resume.filename}
                  className="neon-btn-secondary inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#F5F7FF] cursor-pointer"
                  title="Download Resume PDF"
                >
                  <FileDown className="w-4 h-4 text-[#A78BFA]" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* 3. Contact Me (Outline button with Neon Cyan lighting) */}
              <a
                href="#contact"
                className="neon-btn-outline inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#F5F7FF] cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#22D3EE]" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Connect Icons with High-Impact Neon Glow */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#9AA8BC]/70 uppercase tracking-wider mr-1">
                Connect:
              </span>
              <InteractiveIcon
                variant="github"
                size="md"
                href={personalData.github}
                target="_blank"
                ariaLabel="Govind Kushwaha on GitHub"
                icon={<GithubIcon className="w-5 h-5" />}
              />
              <InteractiveIcon
                variant="linkedin"
                size="md"
                href={personalData.linkedin}
                target="_blank"
                ariaLabel="Govind Kushwaha on LinkedIn"
                icon={<LinkedinIcon className="w-5 h-5" />}
              />
              <InteractiveIcon
                variant="email"
                size="md"
                href={`mailto:${personalData.email}`}
                ariaLabel="Send Email to Govind Kushwaha"
                icon={<Mail className="w-5 h-5 text-[#A78BFA]" />}
              />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Professional Photograph with Multi-Layer Neon Lighting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center relative"
          >
            {/* Ambient Halos */}
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-[#3B82F6]/25 blur-[90px] -top-6 -left-6 pointer-events-none" />
            <div className="absolute w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-[#8B5CF6]/25 blur-[100px] -bottom-6 -right-6 pointer-events-none" />

            {/* Portrait Card */}
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Card Container with Radiant Multi-Colored Neon Gradient Border & Pulsing Aura */}
              <div className="relative p-1 rounded-3xl bg-gradient-to-tr from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] shadow-[0_0_45px_rgba(59,130,246,0.4),0_0_90px_rgba(139,92,246,0.3)] transition-all duration-500 group-hover:shadow-[0_0_85px_rgba(59,130,246,0.85),0_0_150px_rgba(139,92,246,0.65),0_0_60px_rgba(6,182,212,0.6)] group-hover:scale-[1.03]">
                
                {/* Inner Bezel */}
                <div className="relative rounded-[22px] overflow-hidden bg-[#080B12]">
                  <img
                    src={personalData.profileImage}
                    alt="Govind Kushwaha - Python Full Stack Developer"
                    className="w-full h-auto aspect-square object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="eager"
                  />

                  {/* Soft Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>

              {/* Floating Badge 1: Python Full Stack Developer with Electric Blue Neon Aura */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-4 -left-3 sm:-bottom-5 sm:-left-4 bg-[#111B2B]/95 border border-[rgba(148,163,184,0.2)] hover:border-[#3B82F6] p-3 rounded-2xl shadow-xl hover:shadow-[0_0_35px_rgba(59,130,246,0.7),inset_0_0_15px_rgba(59,130,246,0.25)] hover:bg-[#14233c] backdrop-blur-xl flex items-center gap-3 transition-all cursor-default hover:scale-105"
              >
                <div className="w-9 h-9 rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/50 flex items-center justify-center text-[#60A5FA] shadow-[0_0_15px_rgba(59,130,246,0.6)]">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#9AA8BC]">Specialization</div>
                  <div className="text-xs font-bold text-[#F5F7FF]">Python Full Stack Developer</div>
                </div>
              </motion.div>

              {/* Floating Badge 2: Class of 2027 with Cyber Purple Neon Aura */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -top-4 -right-3 sm:-top-5 sm:-right-4 bg-[#111B2B]/95 border border-[rgba(148,163,184,0.2)] hover:border-[#8B5CF6] p-3 rounded-2xl shadow-xl hover:shadow-[0_0_35px_rgba(139,92,246,0.7),inset_0_0_15px_rgba(139,92,246,0.25)] hover:bg-[#1a1b38] backdrop-blur-xl flex items-center gap-3 transition-all cursor-default hover:scale-105"
              >
                <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 flex items-center justify-center text-[#A78BFA] shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-[#9AA8BC]">Graduation 2027</div>
                  <div className="text-xs font-bold text-[#F5F7FF]">B.Tech CSE &bull; AKTU</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
