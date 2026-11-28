import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ArrowRight,
  Copy, 
  Check, 
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { personalData } from '../data/personal';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Client-side validation
    if (!formData.name.trim()) {
      setValidationError('Please enter your full name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setValidationError('Please provide a valid email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setValidationError('Please enter a message with at least 10 characters.');
      return;
    }

    const recipient = personalData.email;
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hello Govind,\n\nName: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}\n\n-- Sent via Govind Kushwaha Portfolio`
    );

    // Launch mailto link with encoded payload
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-[#080B12]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center md:text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#60A5FA] text-xs font-mono mb-4 hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.6)] hover:bg-[#14233c] transition-all cursor-default">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] shadow-[0_0_8px_#3B82F6] animate-pulse" />
            07. LET&apos;S CONNECT
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F5F7FF] tracking-tight hover:drop-shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all">
            Let&apos;s Connect.
          </h2>
          <p className="mt-2 text-base text-[#9AA8BC] max-w-2xl">
            I&apos;m open to opportunities, collaborations, and professional conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* LEFT: Contact Channels with Neon Hover Glows */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Direct Email Card */}
            <div className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_40px_rgba(59,130,246,0.65),inset_0_0_15px_rgba(59,130,246,0.25)] hover:bg-[#14233c] hover:-translate-y-2 transition-all duration-300 shadow-xl group cursor-default">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-3 rounded-xl bg-[#0D1421] border border-[#3B82F6]/50 text-[#60A5FA] shadow-[0_0_18px_rgba(59,130,246,0.45)] group-hover:shadow-[0_0_30px_rgba(59,130,246,0.85)] group-hover:scale-110 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#60A5FA] font-semibold block mb-0.5 group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${personalData.email}`}
                      className="text-sm sm:text-base font-semibold text-[#F5F7FF] group-hover:text-white transition-colors break-all"
                    >
                      {personalData.email}
                    </a>
                    <span className="text-xs text-[#9AA8BC] block mt-1">
                      Direct response within 24-48 hours
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.2)] hover:border-[#3B82F6] hover:shadow-[0_0_18px_rgba(59,130,246,0.6)] text-[#9AA8BC] hover:text-[#F5F7FF] transition-all cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400 shadow-[0_0_6px_#10B981]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location & Academic Base Card */}
            <div className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_40px_rgba(6,182,212,0.65),inset_0_0_15px_rgba(6,182,212,0.25)] hover:bg-[#0f2638] hover:-translate-y-2 transition-all duration-300 shadow-xl group cursor-default">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-[#0D1421] border border-[#06B6D4]/50 text-[#22D3EE] shadow-[0_0_18px_rgba(6,182,212,0.45)] group-hover:shadow-[0_0_30px_rgba(6,182,212,0.85)] group-hover:scale-110 transition-all">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE] font-semibold block mb-0.5 group-hover:drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
                    Current Location &amp; Mobility
                  </span>
                  <div className="text-sm sm:text-base font-semibold text-[#F5F7FF] group-hover:text-white transition-colors">
                    {personalData.location}
                  </div>
                  <span className="text-xs text-[#9AA8BC] block mt-1">
                    Available for Onsite, Hybrid &amp; Remote Software Roles across India
                  </span>
                </div>
              </div>
            </div>

            {/* Opportunities Status Card */}
            <div className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-emerald-400 hover:shadow-[0_0_40px_rgba(16,185,129,0.65),inset_0_0_15px_rgba(16,185,129,0.25)] hover:bg-[#0c2f25] hover:-translate-y-2 transition-all duration-300 shadow-xl group cursor-default">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-[#0D1421] border border-emerald-500/50 text-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.45)] group-hover:shadow-[0_0_30px_rgba(16,185,129,0.85)] group-hover:scale-110 transition-all">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold block mb-0.5 group-hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]">
                    Career Availability
                  </span>
                  <div className="text-sm sm:text-base font-semibold text-[#F5F7FF] group-hover:text-white transition-colors">
                    Entry-Level Python Full Stack Roles
                  </div>
                  <span className="text-xs text-[#9AA8BC] block mt-1">
                    Actively interviewing &amp; ready for placement opportunities (April 2027)
                  </span>
                </div>
              </div>
            </div>

            {/* Social Network Bar */}
            <div className="p-6 rounded-2xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#8B5CF6] hover:shadow-[0_0_35px_rgba(139,92,246,0.5)] transition-all">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA] font-semibold block mb-3">
                Professional Networks &amp; Code Repositories
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_24px_rgba(59,130,246,0.65),inset_0_0_10px_rgba(59,130,246,0.2)] hover:bg-[#14233c] text-xs font-mono font-medium text-[#F5F7FF] transition-all group"
                >
                  <GithubIcon className="w-4 h-4 text-slate-300 group-hover:text-white" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-[#9AA8BC] opacity-60" />
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#0284c7] hover:shadow-[0_0_24px_rgba(14,165,233,0.65),inset_0_0_10px_rgba(14,165,233,0.2)] hover:bg-[#0c2e4e] text-xs font-mono font-medium text-[#F5F7FF] transition-all group"
                >
                  <LinkedinIcon className="w-4 h-4 text-sky-400 group-hover:text-white" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-[#9AA8BC] opacity-60" />
                </a>
              </div>
            </div>

          </motion.div>

          {/* RIGHT: Direct Message Form with High-Glow Inputs */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-10 rounded-3xl bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#3B82F6] hover:shadow-[0_0_60px_rgba(59,130,246,0.45),0_0_110px_rgba(139,92,246,0.25)] transition-all duration-300 shadow-2xl relative">
              <div className="flex items-center gap-2 text-xs font-mono text-[#06B6D4] mb-2 font-semibold">
                <MessageSquare className="w-4 h-4 shadow-[0_0_6px_#06B6D4]" />
                <span>Send a Direct Message</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-[#F5F7FF] mb-2">
                Start a Conversation
              </h3>
              <p className="text-xs sm:text-sm text-[#9AA8BC] mb-6">
                Fill in the details below to initiate contact. Your message will be formatted directly for an email dispatch.
              </p>

              {validationError && (
                <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-500/50 shadow-[0_0_18px_rgba(244,63,94,0.35)] flex items-center gap-2.5 text-xs text-rose-300 mb-6">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 shadow-[0_0_6px_#F43F5E]" />
                  <span>{validationError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label 
                      htmlFor="contact-name" 
                      className="block text-xs font-mono text-[#F5F7FF]/90 mb-1.5 font-medium"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Smith"
                      value={formData.name}
                      onChange={(e) => {
                        setValidationError(null);
                        setFormData({ ...formData, name: e.target.value });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#F5F7FF] text-sm placeholder:text-[#9AA8BC]/50 hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-[#111e33] focus:outline-none focus:border-[#3B82F6] focus:shadow-[0_0_25px_rgba(59,130,246,0.7),inset_0_0_10px_rgba(59,130,246,0.25)] focus:bg-[#132238] transition-all"
                    />
                  </div>

                  <div>
                    <label 
                      htmlFor="contact-email" 
                      className="block text-xs font-mono text-[#F5F7FF]/90 mb-1.5 font-medium"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setValidationError(null);
                        setFormData({ ...formData, email: e.target.value });
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#F5F7FF] text-sm placeholder:text-[#9AA8BC]/50 hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-[#111e33] focus:outline-none focus:border-[#3B82F6] focus:shadow-[0_0_25px_rgba(59,130,246,0.7),inset_0_0_10px_rgba(59,130,246,0.25)] focus:bg-[#132238] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label 
                    htmlFor="contact-subject" 
                    className="block text-xs font-mono text-[#F5F7FF]/90 mb-1.5 font-medium"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Python Full Stack Opportunity / Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#F5F7FF] text-sm placeholder:text-[#9AA8BC]/50 hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-[#111e33] focus:outline-none focus:border-[#3B82F6] focus:shadow-[0_0_25px_rgba(59,130,246,0.7),inset_0_0_10px_rgba(59,130,246,0.25)] focus:bg-[#132238] transition-all"
                  />
                </div>

                <div>
                  <label 
                    htmlFor="contact-message" 
                    className="block text-xs font-mono text-[#F5F7FF]/90 mb-1.5 font-medium"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Hello Govind, I would like to discuss..."
                    value={formData.message}
                    onChange={(e) => {
                      setValidationError(null);
                      setFormData({ ...formData, message: e.target.value });
                    }}
                    className="w-full px-4 py-3 rounded-xl bg-[#0D1421] border border-[rgba(148,163,184,0.18)] text-[#F5F7FF] text-sm placeholder:text-[#9AA8BC]/50 hover:border-[#3B82F6] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:bg-[#111e33] focus:outline-none focus:border-[#3B82F6] focus:shadow-[0_0_25px_rgba(59,130,246,0.7),inset_0_0_10px_rgba(59,130,246,0.25)] focus:bg-[#132238] transition-all resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="neon-btn-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm text-white shadow-[0_0_25px_rgba(59,130,246,0.5)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                    <ArrowRight className="w-4 h-4 opacity-80" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-xs text-[#9AA8BC] hover:text-[#F5F7FF] bg-[#0D1421] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] hover:bg-[#0f2638] transition-all cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400 shadow-[0_0_6px_#10B981]" />
                        <span>Email Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </button>
                </div>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/50 shadow-[0_0_25px_rgba(16,185,129,0.4)] flex items-start gap-3 text-xs text-emerald-300 mt-4"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 shadow-[0_0_6px_#10B981]" />
                    <div>
                      <strong>Email Client Launched:</strong> If your browser didn&apos;t automatically launch your email client, feel free to directly send an email to <span className="underline font-mono">{personalData.email}</span>.
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
