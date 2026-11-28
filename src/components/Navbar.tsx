import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  FileDown, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { personalData } from '../data/personal';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { InteractiveIcon } from './InteractiveIcon';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface NavbarProps {
  onOpenResumeModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Exactly 7 items as per Section 4 (DSA excluded)
  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Training', href: '#training', id: 'training' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const activeSection = useScrollSpy(navLinks.map((l) => l.id), 110);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[#080B12]/95 backdrop-blur-xl border-b border-[rgba(148,163,184,0.18)] shadow-[0_4px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(59,130,246,0.15)]'
          : 'py-4 sm:py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo with Intense Neon Border & Glow on Hover */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 text-white font-extrabold text-xl tracking-tight"
            aria-label="Govind Kushwaha - Portfolio Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#0D1421] to-[#111B2B] border border-[rgba(148,163,184,0.2)] group-hover:border-[#3B82F6] shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:shadow-[0_0_35px_rgba(59,130,246,0.8),inset_0_0_15px_rgba(59,130,246,0.35)] transition-all duration-300">
              <span className="font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-[#60A5FA] via-[#A78BFA] to-[#22D3EE] group-hover:scale-110 transition-transform">
                GK
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4] animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-sm sm:text-base leading-none text-[#F5F7FF] group-hover:text-[#60A5FA] group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] transition-all">
                GOVIND
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-[#9AA8BC] group-hover:text-cyan-300 uppercase mt-0.5 transition-colors">
                KUSHWAHA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (7 items) with Neon Active Pill & Strong Hover */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#0D1421]/90 px-3 py-1.5 rounded-full border border-[rgba(148,163,184,0.2)] backdrop-blur-md shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-[#F5F7FF] font-semibold'
                      : 'text-[#9AA8BC] hover:text-white hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] hover:bg-[#14233c] hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#3B82F6]/35 to-[#8B5CF6]/35 border border-[#3B82F6] shadow-[0_0_20px_rgba(59,130,246,0.65),inset_0_0_8px_rgba(59,130,246,0.25)] -z-10"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons & Resume CTA with Radiant Neon Glow */}
          <div className="hidden lg:flex items-center gap-3">
            <InteractiveIcon
              variant="github"
              size="sm"
              href={personalData.github}
              target="_blank"
              ariaLabel="GitHub Profile"
              icon={<GithubIcon className="w-4 h-4" />}
            />
            <InteractiveIcon
              variant="linkedin"
              size="sm"
              href={personalData.linkedin}
              target="_blank"
              ariaLabel="LinkedIn Profile"
              icon={<LinkedinIcon className="w-4 h-4" />}
            />

            <div className="flex items-center gap-2 pl-1">
              <a
                href={personalData.resume.pdfUrl}
                download={personalData.resume.filename}
                className="neon-btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
                aria-label="Download Resume"
              >
                <FileDown className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>

              {onOpenResumeModal && (
                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="px-3 py-2 rounded-xl text-xs font-mono text-[#9AA8BC] hover:text-[#F5F7FF] bg-[#111B2B] border border-[rgba(148,163,184,0.2)] hover:border-[#06B6D4] hover:shadow-[0_0_22px_rgba(6,182,212,0.6),inset_0_0_8px_rgba(6,182,212,0.25)] transition-all cursor-pointer"
                  title="Preview Resume"
                >
                  Preview
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <InteractiveIcon
              variant="github"
              size="sm"
              href={personalData.github}
              target="_blank"
              ariaLabel="GitHub"
              className="sm:hidden"
              icon={<GithubIcon className="w-4 h-4" />}
            />
            <InteractiveIcon
              variant="nav"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              ariaLabel={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              icon={mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#080B12]/98 backdrop-blur-2xl border-b border-[rgba(148,163,184,0.18)] px-4 pt-4 pb-6 mt-2 shadow-2xl"
          >
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-[#3B82F6]/30 to-[#8B5CF6]/30 border border-[#3B82F6] text-[#F5F7FF] font-semibold shadow-[0_0_25px_rgba(59,130,246,0.6)]'
                        : 'text-[#9AA8BC] hover:text-[#F5F7FF] hover:bg-[#14233c] hover:border-[#3B82F6]/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.35)]'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive ? (
                      <Sparkles className="w-4 h-4 text-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-[#9AA8BC]/60" />
                    )}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-[rgba(148,163,184,0.18)] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <InteractiveIcon
                    variant="github"
                    size="sm"
                    href={personalData.github}
                    target="_blank"
                    ariaLabel="GitHub"
                    icon={<GithubIcon className="w-4 h-4" />}
                  />
                  <InteractiveIcon
                    variant="linkedin"
                    size="sm"
                    href={personalData.linkedin}
                    target="_blank"
                    ariaLabel="LinkedIn"
                    icon={<LinkedinIcon className="w-4 h-4" />}
                  />
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={personalData.resume.pdfUrl}
                    download={personalData.resume.filename}
                    onClick={() => setMobileMenuOpen(false)}
                    className="neon-btn-primary flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-white shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download Resume</span>
                  </a>
                  {onOpenResumeModal && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenResumeModal();
                      }}
                      className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs font-mono text-[#9AA8BC] hover:text-[#F5F7FF] bg-[#111B2B] border border-[rgba(148,163,184,0.18)] hover:border-[#06B6D4] hover:shadow-[0_0_18px_rgba(6,182,212,0.5)]"
                    >
                      Preview
                    </button>
                  )}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
