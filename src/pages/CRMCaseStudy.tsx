import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Monitor,
  Play,
  UserCheck,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Sparkles,
  ChevronDown,
  X,
  FileText,
  Eye,
  Clock,
  Filter,
  Kanban,
  PhoneCall,
  Users,
  Compass,
  ArrowUpRight,
  SplitSquareVertical,
  Workflow,
  Sparkle,
  Search,
  Check,
  SlidersHorizontal,
  ChevronRight,
  Calendar,
  Phone,
  BarChart3,
  Flame,
  LayoutGrid,
  Maximize2
} from 'lucide-react';
import { Project } from '../types.ts';
import { projectsData } from '../data/portfolioData.ts';
import { CaseStudyNav, CaseStudyNavSection } from '../components/CaseStudyNav.tsx';
import { CaseStudyPagination } from '../components/CaseStudyPagination.tsx';

interface CRMCaseStudyProps {
  project: Project;
  onBack: () => void;
  onSelectProject: (project: Project) => void;
}

const CRM_SECTIONS: CaseStudyNavSection[] = [
  { id: 'context', number: '01', title: 'Context' },
  { id: 'process', number: '02', title: 'Process' },
  { id: 'contributions', number: '03', title: 'What I Worked On' },
  { id: 'design-system', number: '04', title: 'Design System' },
  { id: 'design-decisions', number: '05', title: 'Design Decisions' },
  { id: 'impact', number: '06', title: 'Design Impact' },
  { id: 'final-output', number: '07', title: 'Product Demo Video' },
];

export const CRMCaseStudy: React.FC<CRMCaseStudyProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const [activeSection, setActiveSection] = useState<string>('context');
  const [activeDashScreen, setActiveDashScreen] = useState<number>(1);
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const coverVideoRef = useRef<HTMLVideoElement | null>(null);
  const demoVideoRef = useRef<HTMLVideoElement | null>(null);
  const isClickNavigatingRef = useRef<boolean>(false);
  const clickTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Scroll to top on initial mount and ensure cover video plays
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (coverVideoRef.current) {
      coverVideoRef.current.play().catch(() => {});
    }
  }, []);

  // Keyboard navigation: Escape key returns to portfolio overview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  // Deterministic scroll spy ensuring consistent active pill without flickering
  useEffect(() => {
    const handleScroll = () => {
      if (isClickNavigatingRef.current) return;

      const scrollPosition = window.scrollY + 160;

      let currentSection = CRM_SECTIONS[0].id;
      for (const section of CRM_SECTIONS) {
        const el = document.getElementById(`section-${section.id}`);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top - 20) {
            currentSection = section.id;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    isClickNavigatingRef.current = true;
    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      isClickNavigatingRef.current = false;
    }, 900);

    const el = document.getElementById(`section-${id}`);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleJumpToOutput = () => {
    scrollToSection('final-output');
  };

  const prevProject = projectsData.find((p) => p.slug === 'exam-portal') || projectsData[2];
  const nextProject = projectsData.find((p) => p.slug === 'karagir') || projectsData[1];

  return (
    <div className="min-h-screen bg-[#F7F6F0] dark:bg-[#101010] text-[#111111] dark:text-[#F5F4EF] selection:bg-[#0284C7] selection:text-white transition-colors duration-200 relative">
      
      {/* ============================================================
          1. HERO VIEWPORT & IMMERSIVE PROJECT OPENING
          Clean cover video showcase + concise metadata card
          ============================================================ */}
      <section className="w-full pt-4 pb-8 px-4 sm:px-6 max-w-6xl mx-auto border-b border-black/[0.08] dark:border-white/[0.08]">
        {/* Cover Video Frame — CRM Intro Video looping preview */}
        <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-black/10 dark:border-white/10 bg-[#0B1420] aspect-video flex items-center justify-center relative">
          <video
            ref={coverVideoRef}
            src="/edsuite/EdSuit_CRM_logo_intro_202607131741.mp4"
            poster="/edsuite/CRM dash 1.png"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.src.includes('EdSuit_CRM_logo_intro')) {
                target.src = '/edsuite/EdSuit_CRM_logo_intro_202607131741.mp4';
                target.play().catch(() => {});
              }
            }}
            className="w-full h-full object-contain block select-none"
          >
            <source src="/edsuite/EdSuit_CRM_logo_intro_202607131741.mp4" type="video/mp4" />
            <source src="/edsuite/CRM.mp4" type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        </div>

        {/* Project Metadata Card */}
        <div className="mt-8 bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-sans font-bold tracking-widest text-[#0284C7] dark:text-[#38BDF8] uppercase block mb-1">
              PRODUCT & UI DESIGN · B2B SAAS
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              edsuit CRM
            </h1>
            <p className="text-sm font-sans text-[#605E59] dark:text-[#8E8D88] mt-1 max-w-xl">
              A computer tool that helps sales teams keep track of incoming calls, organize leads, and remember daily follow-ups.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-[#E5E2D6] dark:border-[#2A2A2A] md:pl-8 text-xs font-sans">
            <div>
              <span className="text-[#8E8D88] uppercase block mb-1 font-medium">My Role</span>
              <span className="font-bold text-[#111111] dark:text-[#F5F4EF] block">
                UX & UI Designer
              </span>
            </div>
            <div>
              <span className="text-[#8E8D88] uppercase block mb-1 font-medium">Key Deliverables</span>
              <span className="font-bold text-[#111111] dark:text-[#F5F4EF] block">
                Figma Screens & Design System
              </span>
            </div>
            <div>
              <span className="text-[#8E8D88] uppercase block mb-1 font-medium">Industry</span>
              <span className="font-bold text-[#111111] dark:text-[#F5F4EF] block">
                B2B SaaS
              </span>
            </div>
            <div>
              <span className="text-[#8E8D88] uppercase block mb-1 font-medium">Timeline</span>
              <span className="font-bold text-[#111111] dark:text-[#F5F4EF] block">
                Summer Internship · 2026
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. STICKY FLOATING CAPSULE NAVIGATION
          ============================================================ */}
      <CaseStudyNav
        sections={CRM_SECTIONS}
        activeSectionId={activeSection}
        onSectionSelect={scrollToSection}
        accent="crm"
        onJumpToOutput={handleJumpToOutput}
        onBack={onBack}
      />

      {/* ============================================================
          3. MAIN CASE STUDY CONTENT: VISUAL-FIRST STORYTELLING
          ============================================================ */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-24">

        {/* ------------------------------------------------------------
            01. CONTEXT: WHY THIS EXISTS & THE OPERATIONAL BREAKDOWN
            ------------------------------------------------------------ */}
        <section id="section-context" className="scroll-mt-28 space-y-10">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">01</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Context
            </h2>
          </div>

          {/* THE HUMAN DESIGN CHALLENGE STATEMENT */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-6">
            {/* Split Layout: Large Hook Statement on Left, 3 Stacked Glass Cards on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Column: Eyebrow Tag + Large 3-Line Hook Statement */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
                <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8] flex items-center gap-2">
                  <Compass className="w-3.5 h-3.5" />
                  WHY THIS EXISTS
                </span>
                <h3 className="text-2xl sm:text-3xl xl:text-[2rem] font-bold text-black dark:text-white leading-[1.3] tracking-tight">
                  Every day, new enquiries come in from multiple channels. Someone has to{' '}
                  <span className="text-[#0284C7] dark:text-[#38BDF8]">
                    capture, follow up, and move them through a pipeline
                  </span>{' '}
                  — and that’s where the challenge begins.
                </h3>
              </div>

              {/* Right Column: 3 Compact Glassmorphism Cards Stacked Vertically */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F7F6F0]/80 dark:bg-[#202020]/80 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] space-y-1">
                  <span className="font-bold block text-[11px] uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                    What is a CRM?
                  </span>
                  <p className="text-xs text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
                    A CRM is a simple computer list where sales teams keep track of phone calls and customer names.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F7F6F0]/80 dark:bg-[#202020]/80 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] space-y-1">
                  <span className="font-bold block text-[11px] uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    The problem
                  </span>
                  <p className="text-xs text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
                    Names and phone numbers were messy, so team members forgot to call people back.
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F7F6F0]/80 dark:bg-[#202020]/80 backdrop-blur-md border border-black/[0.06] dark:border-white/[0.08] space-y-1">
                  <span className="font-bold block text-[11px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    My role & work
                  </span>
                  <p className="text-xs text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
                    I refined the dashboard UI in Figma, making cards cleaner, improving spacing, and organizing numbers so daily work is easy to see.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Journey Stages: Situation · Need · Observation · Friction · Opportunity */}
          <div className="space-y-6 sm:space-y-8">
            {/* 5 Compact Stage Cards with Hand-drawn Doodle Connector Line */}
            <div className="relative">
              {/* Sequential Subtle Doodle Connector Arrows (Desktop SVG) */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
                viewBox="0 0 1000 60"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                {/* 1 -> 2: Situation to Need (Delicate micro-curve) */}
                <g className="opacity-60 hover:opacity-100 transition-opacity">
                  <path
                    d="M 191 30 C 194 27, 198 28, 201 30"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="2 1.5"
                    className="dark:stroke-[#38BDF8]"
                  />
                  <path
                    d="M 197.5 28 L 201 30 L 197.5 32"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="dark:stroke-[#38BDF8]"
                  />
                </g>

                {/* 2 -> 3: Need to Observation (Delicate micro-dip) */}
                <g className="opacity-60 hover:opacity-100 transition-opacity">
                  <path
                    d="M 394 30 C 397 32.5, 401 32, 404 30"
                    stroke="#D97706"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="2 1.5"
                    className="dark:stroke-[#F59E0B]"
                  />
                  <path
                    d="M 400.5 28 L 404 30 L 400.5 32"
                    stroke="#D97706"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="dark:stroke-[#F59E0B]"
                  />
                </g>

                {/* 3 -> 4: Observation to Friction (Delicate micro-curve) */}
                <g className="opacity-60 hover:opacity-100 transition-opacity">
                  <path
                    d="M 597 30 C 600 27.5, 604 28, 607 30"
                    stroke="#E04F4F"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="2 1.5"
                    className="dark:stroke-[#F87171]"
                  />
                  <path
                    d="M 603.5 28 L 607 30 L 603.5 32"
                    stroke="#E04F4F"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="dark:stroke-[#F87171]"
                  />
                </g>

                {/* 4 -> 5: Friction to Opportunity (Delicate micro-dip) */}
                <g className="opacity-60 hover:opacity-100 transition-opacity">
                  <path
                    d="M 800 30 C 803 32.5, 807 32, 810 30"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeDasharray="2 1.5"
                    className="dark:stroke-[#38BDF8]"
                  />
                  <path
                    d="M 806.5 28 L 810 30 L 806.5 32"
                    stroke="#0284C7"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="dark:stroke-[#38BDF8]"
                  />
                </g>
              </svg>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 relative z-10">
                {/* Situation */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/85 dark:bg-[#161616]/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-xs flex items-center justify-between gap-2 hover:bg-white/95 dark:hover:bg-[#1b1b1b]/95 transition-all group">
                  <div className="flex items-center gap-2.5">
                    <Filter className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
                    <h4 className="text-sm sm:text-base font-bold text-[#0284C7] dark:text-[#38BDF8] leading-snug">
                      Situation
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#0284C7]/60 dark:text-[#38BDF8]/60 lg:hidden">→</span>
                </div>

                {/* Need */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/85 dark:bg-[#161616]/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-xs flex items-center justify-between gap-2 hover:bg-white/95 dark:hover:bg-[#1b1b1b]/95 transition-all group">
                  <div className="flex items-center gap-2.5">
                    <PhoneCall className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
                    <h4 className="text-sm sm:text-base font-bold text-[#0284C7] dark:text-[#38BDF8] leading-snug">
                      Need
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#0284C7]/60 dark:text-[#38BDF8]/60 lg:hidden">→</span>
                </div>

                {/* Observation */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/85 dark:bg-[#161616]/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-xs flex items-center justify-between gap-2 hover:bg-white/95 dark:hover:bg-[#1b1b1b]/95 transition-all group">
                  <div className="flex items-center gap-2.5">
                    <Eye className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
                    <h4 className="text-sm sm:text-base font-bold text-[#D97706] dark:text-[#F59E0B] leading-snug">
                      Observation
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#D97706]/60 dark:text-[#F59E0B]/60 lg:hidden">→</span>
                </div>

                {/* Friction */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/85 dark:bg-[#161616]/85 backdrop-blur-md border border-black/[0.08] dark:border-white/[0.12] shadow-xs flex items-center justify-between gap-2 hover:bg-white/95 dark:hover:bg-[#1b1b1b]/95 transition-all group">
                  <div className="flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 text-[#E04F4F] shrink-0" />
                    <h4 className="text-sm sm:text-base font-bold text-[#E04F4F] leading-snug">
                      Friction
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-[#E04F4F]/60 lg:hidden">→</span>
                </div>

                {/* Opportunity */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#E0F2FE]/80 dark:bg-[#082F49]/70 backdrop-blur-md border border-[#0284C7]/30 dark:border-[#38BDF8]/30 shadow-xs flex items-center gap-2.5 hover:bg-[#E0F2FE]/95 dark:hover:bg-[#082F49]/85 transition-all">
                  <Sparkles className="w-4 h-4 text-[#0284C7] dark:text-[#38BDF8] shrink-0" />
                  <h4 className="text-sm sm:text-base font-bold text-[#0284C7] dark:text-[#38BDF8] leading-snug">
                    Opportunity
                  </h4>
                </div>
              </div>
            </div>

            {/* Panoramic Storyboard Graphic */}
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-black/[0.08] dark:border-white/[0.12] bg-[#FAF9F5] dark:bg-[#151515] shadow-sm">
              <img
                src="/edsuite/crm-context-story-light.png"
                alt="Story of how inquiries scatter across spreadsheets and notes, creating the need for a unified CRM workspace"
                className="w-full h-auto block dark:hidden select-none"
              />
              <img
                src="/edsuite/crm-context-story-dark.png"
                alt="Story of how inquiries scatter across spreadsheets and notes, creating the need for a unified CRM workspace"
                className="w-full h-auto hidden dark:block select-none"
              />
            </div>
          </div>

          {/* Visual Progression Pipeline: Fragmented Inquiries → Scattered Follow-ups → Difficult Triage → Lost Context → Unified Workspace */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-sans font-bold tracking-wider uppercase text-[#0284C7] dark:text-[#38BDF8] flex items-center gap-2">
                <Workflow className="w-4 h-4" />
                The Operational Breakdown Chain
              </span>
              <span className="text-xs font-sans text-[#8E8D88]">Problem Evolution</span>
            </div>

            {/* 5-Node Visual Flow */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
              {/* Node 1 */}
              <div className="p-4 rounded-2xl bg-[#F7F6F0] dark:bg-[#202020] border border-black/[0.06] dark:border-white/[0.08] space-y-2.5 relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-bold text-[#E04F4F]">01 · Influx</span>
                  <Flame className="w-3.5 h-3.5 text-[#E04F4F]" />
                </div>
                <h4 className="text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">Fragmented Inquiries</h4>
                <div className="space-y-1">
                  <div className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-[#151515] border border-black/[0.08] dark:border-white/[0.08] text-[#605E59] dark:text-[#A09E97]">
                    Form #1042
                  </div>
                  <div className="px-2 py-0.5 rounded text-[10px] bg-white dark:bg-[#151515] border border-black/[0.08] dark:border-white/[0.08] text-[#605E59] dark:text-[#A09E97]">
                    Inbound Dial
                  </div>
                </div>
                <p className="text-[11px] text-[#8E8D88] leading-tight">Multi-source intake without centralized triage.</p>
              </div>

              {/* Node 2 */}
              <div className="p-4 rounded-2xl bg-[#F7F6F0] dark:bg-[#202020] border border-black/[0.06] dark:border-white/[0.08] space-y-2.5 relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-bold text-[#E04F4F]">02 · Reminders</span>
                  <Clock className="w-3.5 h-3.5 text-[#E04F4F]" />
                </div>
                <h4 className="text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">Scattered Follow-ups</h4>
                <div className="p-1.5 rounded bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 text-[10px] font-handwriting text-amber-800 dark:text-amber-300">
                  "Call back 2:30 PM"
                </div>
                <p className="text-[11px] text-[#8E8D88] leading-tight">Paper notes and personal calendars get misplaced.</p>
              </div>

              {/* Node 3 */}
              <div className="p-4 rounded-2xl bg-[#F7F6F0] dark:bg-[#202020] border border-black/[0.06] dark:border-white/[0.08] space-y-2.5 relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-bold text-[#E04F4F]">03 · Velocity</span>
                  <AlertCircle className="w-3.5 h-3.5 text-[#E04F4F]" />
                </div>
                <h4 className="text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">Difficult Triage</h4>
                <div className="px-2 py-1 rounded bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800/40 text-[10px] font-mono text-red-700 dark:text-red-300">
                  50+ unassigned rows
                </div>
                <p className="text-[11px] text-[#8E8D88] leading-tight">Initial 15-minute high intent window missed.</p>
              </div>

              {/* Node 4 */}
              <div className="p-4 rounded-2xl bg-[#F7F6F0] dark:bg-[#202020] border border-black/[0.06] dark:border-white/[0.08] space-y-2.5 relative">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-bold text-[#E04F4F]">04 · UX Friction</span>
                  <SplitSquareVertical className="w-3.5 h-3.5 text-[#E04F4F]" />
                </div>
                <h4 className="text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">Lost Context</h4>
                <div className="px-2 py-1 rounded bg-white dark:bg-[#151515] border border-black/[0.08] dark:border-white/[0.08] text-[10px] text-red-600 dark:text-red-400 font-mono">
                  ❌ Table filter reset
                </div>
                <p className="text-[11px] text-[#8E8D88] leading-tight">Navigating away erases search and active filters.</p>
              </div>

              {/* Node 5: Solution Destination */}
              <div className="p-4 rounded-2xl bg-[#E0F2FE]/70 dark:bg-[#082F49]/40 border border-[#0284C7]/30 dark:border-[#38BDF8]/30 space-y-2.5 relative shadow-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-sans font-bold text-[#0284C7] dark:text-[#38BDF8]">05 · Destination</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0284C7] dark:text-[#38BDF8]" />
                </div>
                <h4 className="text-xs font-bold text-[#0369A1] dark:text-[#7DD3FC]">Unified Workspace</h4>
                <div className="px-2 py-1 rounded bg-white/90 dark:bg-[#0c1f33] border border-[#0284C7]/20 text-[10px] text-[#0284C7] dark:text-[#38BDF8] font-bold">
                  ✓ 1-Tap Triage Cockpit
                </div>
                <p className="text-[11px] text-[#0369A1]/80 dark:text-[#7DD3FC]/80 leading-tight">Persistent table, slide-over drawer, and visual pipeline.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------
            02. PROCESS: HOW I APPROACHED IT (Visual Journey & Tools)
            ------------------------------------------------------------ */}
        <section id="section-process" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">02</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Process
            </h2>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
              How I approached it: Visual thinking and rapid screen iteration.
            </h3>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Paired domain research and sales logic with Figma design tokens to build a simple, clean workspace.
            </p>
          </div>

          {/* Visual Step-by-Step Journey with Tool Markers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
                    Phase 01 · Discovery
                  </span>
                  <div
                    className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#F7F6F0] dark:bg-[#252525] border border-black/[0.06] dark:border-white/[0.08]"
                    title="Stitch & Claude"
                  >
                    <span className="sr-only">Stitch & Claude</span>
                    {/* Stitch Logo */}
                    <div title="Stitch" className="flex items-center justify-center">
                      <img
                        src="/stitch-logo.png"
                        alt="Stitch"
                        className="w-4 h-4 rounded-[4px] object-cover shrink-0"
                      />
                    </div>
                    {/* Claude Logo */}
                    <div title="Claude" className="flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 rounded-[4px] shrink-0" fill="none">
                        <rect width="24" height="24" rx="4" fill="#CC785C"/>
                        <g transform="translate(4, 4)">
                          <path
                            d="m3.127 10.604 3.135-1.76.053-.153-.053-.085H6.11l-.525-.032-1.791-.048-1.554-.065-1.505-.08-.38-.081L0 7.832l.036-.234.32-.214.455.04 1.009.069 1.513.105 1.097.064 1.626.17h.259l.036-.105-.089-.065-.068-.064-1.566-1.062-1.695-1.121-.887-.646-.48-.327-.243-.306-.104-.67.435-.48.585.04.15.04.593.456 1.267.981 1.654 1.218.242.202.097-.068.012-.049-.109-.181-.9-1.626-.96-1.655-.428-.686-.113-.411a2 2 0 0 1-.068-.484l.496-.674L4.446 0l.662.089.279.242.411.94.666 1.48 1.033 2.014.302.597.162.553.06.17h.105v-.097l.085-1.134.157-1.392.154-1.792.052-.504.25-.605.497-.327.387.186.319.456-.045.294-.19 1.23-.37 1.93-.243 1.29h.142l.161-.16.654-.868 1.097-1.372.484-.545.565-.601.363-.287h.686l.505.751-.226.775-.707.895-.585.759-.839 1.13-.524.904.048.072.125-.012 1.897-.403 1.024-.186 1.223-.21.553.258.06.263-.218.536-1.307.323-1.533.307-2.284.54-.028.02.032.04 1.029.098.44.024h1.077l2.005.15.525.346.315.424-.053.323-.807.411-3.631-.863-.872-.218h-.12v.073l.726.71 1.331 1.202 1.667 1.55.084.383-.214.302-.226-.032-1.464-1.101-.565-.497-1.28-1.077h-.084v.113l.295.432 1.557 2.34.08.718-.112.234-.404.141-.444-.08-.911-1.28-.94-1.44-.759-1.291-.093.053-.448 4.821-.21.246-.484.186-.403-.307-.214-.496.214-.98.258-1.28.21-1.016.19-1.263.112-.42-.008-.028-.092.012-.953 1.307-1.448 1.957-1.146 1.227-.274.109-.477-.247.045-.44.266-.39 1.586-2.018.956-1.25.617-.723-.004-.105h-.036l-4.212z"
                            fill="white"
                          />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Workflow & Ingestion Architecture
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97] leading-relaxed">
                  Mapped sales call lifecycles and edge cases to clarify how leads move through each step.
                </p>
              </div>
              <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.06] text-[11px] text-[#0284C7] dark:text-[#38BDF8] font-bold">
                → Lead routing & triage blueprint
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-sans font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider">
                    Phase 02 · Screen Design
                  </span>
                  <div
                    className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#F7F6F0] dark:bg-[#252525] border border-black/[0.06] dark:border-white/[0.08]"
                    title="Figma & ChatGPT"
                  >
                    <span className="sr-only">Figma & ChatGPT</span>
                    {/* Figma Logo */}
                    <div title="Figma" className="flex items-center justify-center">
                      <svg viewBox="0 0 38 57" className="w-2.5 h-4 shrink-0" fill="none">
                        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                      </svg>
                    </div>
                    {/* ChatGPT Logo */}
                    <div title="ChatGPT" className="flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 rounded-[4px] shrink-0 border border-black/10 dark:border-white/10" fill="none">
                        <rect width="24" height="24" rx="4" fill="#FFFFFF"/>
                        <g transform="translate(3.5, 3.5) scale(0.708)">
                          <path
                            d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
                            fill="#000000"
                          />
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Screen Design & Design System
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97] leading-relaxed">
                  Crafted complete views for Dashboard, All Leads, Pipeline, Follow-ups, and Team Activity in Figma.
                </p>
              </div>
              <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.06] text-[11px] text-[#0284C7] dark:text-[#38BDF8] font-bold">
                → Production Figma screens & tokens
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------
            03. WHAT I WORKED ON: VISUAL OVERVIEW OF MY CONTRIBUTION
            ------------------------------------------------------------ */}
        <section id="section-contributions" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">03</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              What I Worked On
            </h2>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
              Hands-on UI architecture across the entire operational lifecycle.
            </h3>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Every screen, interaction flow, and component state was designed to minimize clicks and eliminate lost context.
            </p>
          </div>

          {/* Visual Grid of Core Contributions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1: Dashboard */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  01
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Refined Operations Dashboard
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  High-level inquiry counters, overdue callback alarms, and daily targets organized into clean cards.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/crm-dash-after.png"
                  alt="Refined Operations Dashboard (crm dash)"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>

            {/* Card 2: Leads Management */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  02
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  All Leads Directory
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  Compact data-table with persistent search, multi-parameter filters, and 1-click contact actions.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/All leads.png"
                  alt="All Leads Management"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>

            {/* Card 3: Opportunity Pipeline */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  03
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Visual Opportunity Pipeline
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  Interactive pipeline board to drag prospects across stages with instant revenue and conversion rollups.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/Lead pipeline.png"
                  alt="Opportunity Pipeline"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>

            {/* Card 4: Scheduled Follow-ups */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  04
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Scheduled Follow-ups Queue
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  Time-stamped queue separating Overdue, Today, and Upcoming callbacks with 1-tap outcome logging.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/Follow-ups 4.png"
                  alt="Scheduled Follow-ups Queue"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>

            {/* Card 5: Team Capacity */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  05
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Team Capacity & Call Logs
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  Lead allocation by counselor workload and aggregated daily connection metrics.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/Team & agents.png"
                  alt="Team Workload Management"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>

            {/* Card 6: Design System */}
            <div className="rounded-2xl overflow-hidden bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm flex flex-col justify-between">
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                  06
                </span>
                <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                  Figma Component System
                </h4>
                <p className="text-xs text-[#605E59] dark:text-[#A09E97]">
                  Reusable status tags, dense data-table cells, button states, and modal layout specs.
                </p>
              </div>
              <div className="p-3 bg-[#FBFBFA] dark:bg-[#141414] border-t border-black/[0.06] dark:border-white/[0.08]">
                <img
                  src="/edsuite/Dsystem CRM.png"
                  alt="CRM Component System"
                  className="w-full h-40 object-cover object-top rounded-xl border border-black/[0.06] dark:border-white/[0.08]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------
            04. DESIGN SYSTEM: CURATED COMPONENT SHOWCASE
            ------------------------------------------------------------ */}
        <section id="section-design-system" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">04</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Design System
            </h2>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
              Design system components and library overview.
            </h3>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Reusable cards, tables, status tags, and button tokens created in Figma for consistent UI design.
            </p>
          </div>

          {/* Curated Component Architecture Showcase */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-6">
            
            {/* Full Figma System Overview Image */}
            <div className="space-y-3">
              <span className="text-xs font-sans font-bold text-[#8E8D88] uppercase tracking-wider block">
                Design System
              </span>
              <div className="rounded-2xl overflow-hidden border border-black/[0.08] dark:border-white/[0.12] bg-[#FAF9F5] dark:bg-[#121212] shadow-sm">
                <img
                  src="/edsuite/Dsystem CRM.png"
                  alt="CRM Component Tokens and Design System"
                  className="w-full h-auto block select-none"
                />
              </div>
            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------
            05. DESIGN DECISIONS: SCREENS & BEFORE / AFTER
            ------------------------------------------------------------ */}
        <section id="section-design-decisions" className="scroll-mt-28 space-y-16">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">05</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Design Decisions
            </h2>
          </div>

          {/* BEFORE / AFTER COMPARISON BLOCK */}
          <div className="space-y-16 py-4">
            <div className="space-y-2">
              <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8] block">
                Visual Before & After Comparisons
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
                What I changed in the UI and why
              </h3>
              <p className="text-sm text-[#605E59] dark:text-[#B0AEA8] leading-relaxed w-full">
                I refined the dashboard and core screen UIs of an existing B2B CRM product. Here is a direct side-by-side comparison showing the original screens and my redesigned versions.
              </p>
            </div>

            {/* PAIR 1: DASHBOARD */}
            <div className="space-y-6 pt-6 border-t border-black/[0.08] dark:border-white/[0.1]">
              <h4 className="text-lg font-bold text-[#111111] dark:text-[#F5F4EF]">
                1. Operations Dashboard
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* BEFORE */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      BEFORE
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-amber-500/50 dark:border-amber-400/50 shadow-sm bg-black/5">
                    <img
                      src="/edsuite/before-crm-dash.png"
                      alt="Original CRM Dashboard UI - Before"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Numbers and lists were cramped together, making daily priorities hard to spot.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Colors were inconsistent, so urgent tasks did not draw immediate attention.</span>
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0284C7] text-white">
                      AFTER
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#0284C7]/30 shadow-md bg-black/5">
                    <img
                      src="/edsuite/crm-dash-after.png"
                      alt="Refined CRM Dashboard UI - After"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Organized key metrics into clean cards so staff see important daily numbers instantly.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Improved spacing and refined colors so urgent follow-ups stand out clearly.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PAIR 2: ALL LEADS */}
            <div className="space-y-6 pt-10 border-t border-black/[0.08] dark:border-white/[0.1]">
              <h4 className="text-lg font-bold text-[#111111] dark:text-[#F5F4EF]">
                2. All Leads Directory
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* BEFORE */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      BEFORE
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-amber-500/50 dark:border-amber-400/50 shadow-sm bg-black/5">
                    <img
                      src="/edsuite/before-all-leads.png"
                      alt="Original All Leads Table - Before"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Filters and actions took up more space and were less organized.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Searching or filtering leads reset table position frequently.</span>
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0284C7] text-white">
                      AFTER
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#0284C7]/30 shadow-md bg-black/5">
                    <img
                      src="/edsuite/All leads.png"
                      alt="Redesigned All Leads Table - After"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Grouped filters beside the search bar, replaced action buttons with icons, and made page numbers easier to spot.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Kept search bar and filters visible at top so staff never lose context.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PAIR 3: LEAD PIPELINE */}
            <div className="space-y-6 pt-10 border-t border-black/[0.08] dark:border-white/[0.1]">
              <h4 className="text-lg font-bold text-[#111111] dark:text-[#F5F4EF]">
                3. Opportunity Pipeline
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* BEFORE */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      BEFORE
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-amber-500/50 dark:border-amber-400/50 shadow-sm bg-black/5">
                    <img
                      src="/edsuite/before-lead-pipeline.png"
                      alt="Original Lead Pipeline - Before"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Deal stages lacked total counts and visual progress indicators.</span>
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0284C7] text-white">
                      AFTER
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#0284C7]/30 shadow-md bg-black/5">
                    <img
                      src="/edsuite/Lead pipeline.png"
                      alt="Redesigned Lead Pipeline - After"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Structured columns with deal totals so sales reps can move cards effortlessly.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* PAIR 4: TEAM WORKLOAD */}
            <div className="space-y-6 pt-10 border-t border-black/[0.08] dark:border-white/[0.1]">
              <h4 className="text-lg font-bold text-[#111111] dark:text-[#F5F4EF]">
                4. Team Workload & Agents
              </h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* BEFORE */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      BEFORE
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-amber-500/50 dark:border-amber-400/50 shadow-sm bg-black/5">
                    <img
                      src="/edsuite/before-teams-agents.png"
                      alt="Original Teams & Agents - Before"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>Workload allocation was hidden inside nested sub-menus.</span>
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0284C7] text-white">
                      AFTER
                    </span>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-[#0284C7]/30 shadow-md bg-black/5">
                    <img
                      src="/edsuite/Team & agents.png"
                      alt="Redesigned Teams & Agents - After"
                      className="w-full h-auto object-cover object-top max-h-[380px] block"
                    />
                  </div>
                  <div className="space-y-1.5 pt-1 text-xs text-[#605E59] dark:text-[#B0AEA8]">
                    <p className="flex items-start gap-2">
                      <span className="text-[#0284C7] font-bold">✓</span>
                      <span>Clean agent cards showing active leads so managers can balance workload quickly.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------
            06. DESIGN IMPACT & KEY OUTCOMES
            ------------------------------------------------------------ */}
        <section id="section-impact" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">06</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Design Impact
            </h2>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
              Core UI improvements achieved in the redesign.
            </h3>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Synthesizing key design principles that transformed the B2B CRM into a clean, operational workspace.
            </p>
          </div>

          {/* Impact Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Principle 1 */}
            <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-3">
              <span className="text-xs font-sans font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider block">
                01 · Visual Hierarchy
              </span>
              <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                Immediate Priority Recognition
              </h4>
              <p className="text-xs text-[#605E59] dark:text-[#A09E97] leading-relaxed">
                Elevated urgent follow-ups, daily call counts, and pending tasks into clear top-level cards, allowing staff to plan their morning instantly.
              </p>
            </div>

            {/* Principle 2 */}
            <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-3">
              <span className="text-xs font-sans font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider block">
                02 · Reduced Cognitive Fatigue
              </span>
              <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                Effortless Table Scanning
              </h4>
              <p className="text-xs text-[#605E59] dark:text-[#A09E97] leading-relaxed">
                Replaced dense plain text rows with high-contrast, color-coded status badges and sticky headers so reps never lose place in long directories.
              </p>
            </div>

            {/* Principle 3 */}
            <div className="p-6 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] shadow-sm space-y-3">
              <span className="text-xs font-sans font-bold text-[#0284C7] dark:text-[#38BDF8] uppercase tracking-wider block">
                03 · Transparent Progress
              </span>
              <h4 className="text-base font-bold text-[#111111] dark:text-[#F5F4EF]">
                Clear Pipeline & Capacity
              </h4>
              <p className="text-xs text-[#605E59] dark:text-[#A09E97] leading-relaxed">
                Structured deal stages with column totals and created clean agent workload cards to give managers instant visibility into team capacity.
              </p>
            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------
            07. FINAL OUTPUT & DEMO: LIVE PRODUCT DEMO PAYOFF
            With Play and Fullscreen enabled on the video
            ------------------------------------------------------------ */}
        <section id="section-final-output" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-3 pt-4 border-t border-[#E5E2D6] dark:border-[#222222]">
            <span className="text-sm font-sans text-[#0284C7] dark:text-[#38BDF8] font-bold">07</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Product Demo Video
            </h2>
          </div>

          <div className="space-y-3 w-full">
            <h3 className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F5F4EF]">
              Product Demo Video
            </h3>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Watch the demo video below to see how the CRM interface works.
            </p>
          </div>

          {/* Sleek, Professional iPad Pro Mockup Frame Housing the Walkthrough Demo */}
          <div className="relative mx-auto max-w-5xl rounded-[22px] sm:rounded-[30px] p-2 sm:p-2.5 bg-[#121215] border border-[#2c2c31] shadow-[0_24px_55px_-12px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)] ring-1 ring-black/40">
            {/* Minimal Discreet Camera Dot on Top Bezel */}
            <div className="absolute top-1 sm:top-1.5 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none z-30" aria-hidden="true">
              <div className="w-1.5 h-1.5 rounded-full bg-[#050507] border border-white/10 ring-1 ring-white/5" />
            </div>

            {/* Inner iPad Display Screen */}
            <div className="relative aspect-video rounded-[16px] sm:rounded-[22px] overflow-hidden bg-black border border-white/5 shadow-inner flex items-center justify-center">
              <video
                ref={demoVideoRef}
                src="/edsuite/CRM-PDVid.mp4"
                controls
                playsInline
                preload="metadata"
                poster="/edsuite/crm-dash-after.png"
                className="w-full h-full object-contain"
                onPlay={() => setIsPlayingDemo(true)}
                onEnded={() => setIsPlayingDemo(false)}
                onError={(e) => {
                  const target = e.currentTarget;
                  if (!target.src.includes('CRM-PDVid.mp4')) {
                    target.src = '/edsuite/CRM-PDVid.mp4';
                  }
                }}
              >
                <source src="/edsuite/CRM-PDVid.mp4" type="video/mp4" />
                <source src="/edsuite/CRM.mp4" type="video/mp4" />
                Your browser does not support HTML5 video playback.
              </video>

              {/* Product Demo Cover Overlay using crm dash mockup */}
              {!isPlayingDemo && (
                <div
                  onClick={() => {
                    setIsPlayingDemo(true);
                    demoVideoRef.current?.play().catch(() => {});
                  }}
                  className="absolute inset-0 z-10 cursor-pointer bg-black/40 flex items-center justify-center group"
                  title="Click to play CRM Product Demo"
                  data-cursor="play"
                >
                  <img
                    src="/edsuite/crm-dash-after.png"
                    alt="Refined CRM Dashboard (crm dash) - Product Demo"
                    className="absolute inset-0 w-full h-full object-contain select-none transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-200" />
                  <div className="relative z-20 flex flex-col items-center gap-3">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0284C7] text-white shadow-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0369A1] transition-all duration-300">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5" />
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-sans font-bold bg-black/75 backdrop-blur-md text-white border border-white/20 shadow-lg tracking-wide">
                      Watch Product Demo
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ============================================================
            CLOSING: THANK YOU VISUAL
            Theme-aware visual showcase switching automatically with dark/light mode
            ============================================================ */}
        <section className="space-y-4">
          <div className="w-full rounded-2xl sm:rounded-3xl overflow-hidden border border-black/[0.08] dark:border-white/[0.12] bg-[#FAF9F5] dark:bg-[#151515] shadow-sm">
            <img
              src="/edsuite/thankyou-light-1.png"
              alt="Thank you for viewing the CRM case study"
              className="w-full h-auto block dark:hidden select-none"
            />
            <img
              src="/edsuite/thankyou-dark-1.png"
              alt="Thank you for viewing the CRM case study"
              className="w-full h-auto hidden dark:block select-none"
            />
          </div>
        </section>

        {/* ============================================================
            4. CLOSING: Card-Style Previous / Next Project Navigation
            Preserved generous vertical spacing before contact footer!
            ============================================================ */}
        <div className="pt-8 pb-24 sm:pb-32">
          <CaseStudyPagination
            prevProject={prevProject}
            nextProject={nextProject}
            onSelectProject={onSelectProject}
          />
        </div>
      </main>
    </div>
  );
};
