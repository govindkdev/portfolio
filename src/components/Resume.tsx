import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FileDown, 
  Copy, 
  Check, 
  Sparkles, 
  GraduationCap, 
  Code, 
  Terminal, 
  Briefcase, 
  Mail, 
  Phone, 
  MapPin
} from 'lucide-react';
import { personalData, educationData, trainingData } from '../data/personal';
import { projectsData } from '../data/projects';

export const Resume: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyTextResume = () => {
    const textContent = `
GOVIND KUSHWAHA
${personalData.identity}
Email: ${personalData.email} | Phone: ${personalData.phone}
Location: ${personalData.location}
GitHub: ${personalData.github} | LinkedIn: ${personalData.linkedin}

--------------------------------------------------
CAREER OBJECTIVE
--------------------------------------------------
${personalData.careerGoal}

--------------------------------------------------
PROFESSIONAL SUMMARY
--------------------------------------------------
${personalData.bio.join('\n\n')}

--------------------------------------------------
EDUCATION
--------------------------------------------------
- ${educationData[0].degree} in ${educationData[0].field}
  ${educationData[0].institution} (${educationData[0].affiliation})
  Duration: ${educationData[0].duration} | CGPA: ${educationData[0].score}
  Coursework: ${educationData[0].coursework?.join(', ')}

- ${educationData[1].degree}
  ${educationData[1].institution} | Score: ${educationData[1].score} (${educationData[1].duration})

- ${educationData[2].degree}
  ${educationData[2].institution} | Score: ${educationData[2].score} (${educationData[2].duration})

--------------------------------------------------
TECHNICAL SKILLS
--------------------------------------------------
- Programming Languages: Python, JavaScript, TypeScript, C, SQL
- Frontend Development: HTML5, CSS3, JavaScript ES6+, React.js, TypeScript, Tailwind CSS, Responsive Web Design
- Backend Development: Python, Django, FastAPI (Learning), Flask, REST APIs, OOP, Authentication
- Database Management: MySQL, PostgreSQL (Learning), SQLite, SQL, Database Design
- Tools & Technologies: Git, GitHub, VS Code, Postman, Vite, npm

--------------------------------------------------
FEATURED PROJECTS
--------------------------------------------------
1. ${projectsData[0].title} - ${projectsData[0].subtitle}
   Contribution: ${projectsData[0].myContribution}
   Status: ${projectsData[0].status}
   Tech: ${projectsData[0].technologies.join(', ')}

2. ${projectsData[1].title} - ${projectsData[1].subtitle}
   Contribution: ${projectsData[1].myContribution}
   Status: ${projectsData[1].status}
   Tech: ${projectsData[1].technologies.join(', ')}

3. ${projectsData[2].title} - ${projectsData[2].subtitle}
   Contribution: ${projectsData[2].myContribution}
   Status: ${projectsData[2].status}
   Tech: ${projectsData[2].technologies.join(', ')}

--------------------------------------------------
TRAINING
--------------------------------------------------
- ${trainingData.title} | ${trainingData.provider}, ${trainingData.location}
  Status: ${trainingData.status}
  Curriculum: ${trainingData.modules.join(' • ')}
    `.trim();

    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#22D3EE] text-xs font-mono mb-4 hover:border-[#06B6D4] hover:shadow-[0_0_24px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4] animate-pulse" />
            RESUME &amp; CREDENTIALS
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
                Curriculum Vitae Document
              </h2>
              <p className="mt-2 text-base text-[#9AA8BC] max-w-xl">
                Current verified resume data with instant digital preview and direct PDF download.
              </p>
            </div>

            {/* Action Buttons with High-Impact Neon Glow */}
            <div className="flex flex-wrap items-center gap-3">
              {personalData.resume.hasPdf && (
                <a
                  href={personalData.resume.pdfUrl}
                  download={personalData.resume.filename}
                  className="neon-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download PDF Resume</span>
                </a>
              )}

              <button
                type="button"
                onClick={handleCopyTextResume}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#9AA8BC] hover:text-[#F5F7FF] bg-[#0D1421] hover:bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] transition-all cursor-pointer hover:scale-105"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 shadow-[0_0_6px_#10B981]" /> : <Copy className="w-3.5 h-3.5 text-[#9AA8BC]" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Digital Interactive CV Sheet with Neon Hover Border */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group rounded-3xl p-6 sm:p-10 md:p-12 bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] shadow-2xl hover:shadow-[0_0_55px_rgba(59,130,246,0.4),0_0_100px_rgba(139,92,246,0.2)] relative overflow-hidden text-left transition-all duration-300"
        >
          {/* Subtle Top Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#06B6D4] shadow-[0_0_16px_rgba(59,130,246,0.9)]" />

          {/* CV Header: Name & Contact Bar */}
          <div className="pb-8 mb-8 border-b border-[rgba(148,163,184,0.14)] flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div>
              <h3 className="text-3xl sm:text-4xl font-heading font-black text-[#F5F7FF] tracking-tight group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.7)] transition-all">
                {personalData.name}
              </h3>
              <p className="text-sm sm:text-base font-mono text-[#22D3EE] font-medium mt-1">
                {personalData.identity}
              </p>
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-[#9AA8BC] mt-3">
                <span className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#A78BFA]" />
                  {personalData.email}
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#60A5FA]" />
                  {personalData.phone}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#22D3EE]" />
                  {personalData.location}
                </span>
              </div>
            </div>

            {/* Quick Profile Summary Badge */}
            <div className="p-3.5 rounded-2xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all flex flex-col gap-1 text-xs font-mono">
              <span className="text-[#60A5FA] font-bold">Target Qualification:</span>
              <span className="text-[#F5F7FF]">B.Tech Computer Science (2027)</span>
              <span className="text-[#9AA8BC]">Specializing in Python Full Stack Development</span>
            </div>
          </div>

          {/* Section: Career Objective */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#60A5FA] font-bold mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shadow-[0_0_6px_#3B82F6]" />
              Career Objective
            </h4>
            <p className="text-xs sm:text-sm text-[#F5F7FF]/90 leading-relaxed bg-[#0D1421] p-4 rounded-xl border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6]/50 transition-all">
              {personalData.careerGoal}
            </p>
          </div>

          {/* Section: Education Credentials */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#A78BFA] font-bold mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 shadow-[0_0_6px_#8B5CF6]" />
              Educational Credentials
            </h4>
            <div className="space-y-3">
              {educationData.map((edu) => (
                <div key={edu.id} className="p-3.5 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:bg-[#1a1b38] transition-all text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <span className="font-bold text-sm text-[#F5F7FF]">
                      {edu.degree} {edu.field ? `in ${edu.field}` : ''}
                    </span>
                    <span className="font-mono text-[#22D3EE] font-semibold">
                      {edu.scoreLabel}: {edu.score}
                    </span>
                  </div>
                  <div className="text-[#9AA8BC]">
                    {edu.institution} {edu.affiliation ? `(${edu.affiliation})` : ''} &bull; {edu.duration}
                  </div>
                  {edu.coursework && (
                    <div className="text-[11px] text-[#9AA8BC]/80 mt-1">
                      Coursework: {edu.coursework.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Section: Technical Competencies */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] font-bold mb-3 flex items-center gap-2">
              <Code className="w-4 h-4 shadow-[0_0_6px_#06B6D4]" />
              Technical Competencies
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.45)] hover:bg-[#14233c] transition-all">
                <span className="text-[#60A5FA] font-mono block mb-1 font-semibold">01. Programming Languages:</span>
                <span className="text-[#F5F7FF] font-medium">Python, JavaScript, TypeScript, C, SQL</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all">
                <span className="text-[#22D3EE] font-mono block mb-1 font-semibold">02. Frontend Development:</span>
                <span className="text-[#F5F7FF] font-medium">HTML5, CSS3, JavaScript ES6+, React.js, TypeScript, Tailwind CSS, Responsive Design</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_20px_rgba(139,92,246,0.45)] hover:bg-[#1a1b38] transition-all">
                <span className="text-[#A78BFA] font-mono block mb-1 font-semibold">03. Backend Development:</span>
                <span className="text-[#F5F7FF] font-medium">Python, Django, FastAPI (Learning), Flask, REST APIs, OOP, Authentication</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.45)] hover:bg-[#14233c] transition-all">
                <span className="text-[#60A5FA] font-mono block mb-1 font-semibold">04. Database Management:</span>
                <span className="text-[#F5F7FF] font-medium">MySQL, PostgreSQL (Learning), SQLite, SQL, Database Design</span>
              </div>
              <div className="p-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.45)] hover:bg-[#0f2638] transition-all sm:col-span-2">
                <span className="text-[#22D3EE] font-mono block mb-1 font-semibold">05. Tools &amp; Technologies:</span>
                <span className="text-[#F5F7FF] font-medium">Git, GitHub, VS Code, Postman, Vite, npm</span>
              </div>
            </div>
          </div>

          {/* Section: Project Highlights */}
          <div className="mb-8">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#22D3EE] font-bold mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 shadow-[0_0_6px_#06B6D4]" />
              Featured Projects
            </h4>
            <div className="space-y-3">
              {projectsData.map((proj) => (
                <div key={proj.id} className="p-3.5 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:bg-[#0f2638] transition-all text-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <span className="font-bold text-sm text-[#F5F7FF]">
                      {proj.title} <span className="font-normal text-[#9AA8BC]">&mdash; {proj.subtitle}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#A78BFA]">
                      {proj.status}
                    </span>
                  </div>
                  <div className="text-[#F5F7FF]/80 leading-relaxed mb-1.5">
                    {proj.myContribution}
                  </div>
                  <div className="text-[#9AA8BC] font-mono text-[11px]">
                    Technologies: {proj.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Ongoing Training */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#A78BFA] font-bold mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 shadow-[0_0_6px_#8B5CF6]" />
              Professional Training
            </h4>
            <div className="p-3.5 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:bg-[#1a1b38] transition-all text-xs">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-bold text-[#F5F7FF] text-sm">
                  {trainingData.title}
                </span>
                <span className="text-[11px] font-mono text-[#22D3EE]">
                  {trainingData.status}
                </span>
              </div>
              <div className="text-[#9AA8BC] mb-1">
                {trainingData.provider}, {trainingData.location}
              </div>
              <div className="text-[#F5F7FF]/80">
                {trainingData.modules.join(' • ')}
              </div>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="mt-8 pt-4 border-t border-[rgba(148,163,184,0.18)] flex flex-wrap items-center justify-between text-[11px] font-mono text-[#9AA8BC]/60">
            <span>Asset: {personalData.resume.filename}</span>
            <span>Last Verified: {personalData.resume.lastUpdated}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
