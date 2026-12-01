import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Globe,
  Layout,
  Code2,
  Smartphone,
  Building2,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { Project } from '../types';
import { projectsData } from '../data/portfolioData';
import { CaseStudyPagination } from '../components/CaseStudyPagination';
import { ToolIcon } from '../components/ToolsSection';

interface CrystaliteCaseStudyProps {
  project: Project;
  onBack: () => void;
  onSelectProject: (project: Project) => void;
}

export const CrystaliteCaseStudy: React.FC<CrystaliteCaseStudyProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const prevProject =
    projectsData.find((p) => p.slug === 'edsuite-crm') || projectsData[0];
  const nextProject =
    projectsData.find((p) => p.slug === 'exam-portal') || projectsData[2];

  const liveUrl = project.liveLink || 'https://crystaliteaac.com/';

  const siteSections = [
    {
      icon: Building2,
      title: 'Brand Presence & Positioning',
      description:
        'Introduced Crystalite AAC Block Private Limited with a clear hero showcase highlighting Grade 1 ISI-marked AAC blocks and core material benefits — lightweight, high strength, and thermal efficiency.',
    },
    {
      icon: Layers,
      title: 'Structured Product Showcase',
      description:
        'Organized the AAC block range across standard sizes (4", 5", 6", 8", and 9" blocks) with dimensions and clear visual presentation so buyers can identify suitable options for internal and external walls.',
    },
    {
      icon: Layout,
      title: 'Manufacturing & Applications',
      description:
        'Presented manufacturing standards (German precision cutting, steam-cured strength, fly ash composition, zero-waste process) alongside construction use cases across residential, commercial, industrial, and institutional builds.',
    },
    {
      icon: Smartphone,
      title: 'Responsive Pages & Inquiry Flow',
      description:
        'Built responsive layouts across Home, About Us, About AAC, and Contact Us pages with regional Maharashtra coverage, FAQs, and direct project inquiry pathways across desktop and mobile.',
    },
  ];

  const interactionHighlights = [
    {
      number: '01',
      title: 'An added enquiry form',
      detail:
        'Ideated and introduced an enquiry form that was not part of the initial website, giving visitors an extra, direct way to reach the business.',
    },
    {
      number: '02',
      title: 'Interactive location cards',
      detail:
        'Separated the Head Office and Manufacturing Unit into two clickable address cards that update the embedded map and pin to the selected location.',
    },
    {
      number: '03',
      title: 'Interactive block-size selector',
      detail:
        'Built a “Check Your Block Size” selector with five block options that respond with subtle color changes to guide practical product discovery.',
    },
    {
      number: '04',
      title: 'Subtle motion and transitions',
      detail:
        'Added restrained hover responses, transitions, and micro-animations across sections so the site feels responsive without competing with the content.',
    },
    {
      number: '05',
      title: 'Creative testimonial presentation',
      detail:
        'Presented the existing customer testimonials in a more engaging visual format instead of a plain text list while preserving the live feedback.',
    },
    {
      number: '06',
      title: 'Connected user journey',
      detail:
        'Linked navigation items, buttons, calls to action, and contact pathways so visitors move smoothly to relevant details or enquiries without dead ends.',
    },
    {
      number: '07',
      title: 'Clear and accessible information',
      detail:
        'Structured product and business details with a steady visual hierarchy for quick scanning and straightforward reading without clutter.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6F0] dark:bg-[#101010] text-[#111111] dark:text-[#F5F4EF] selection:bg-[#047857] selection:text-white transition-colors duration-200 relative">
      {/* ============================================================
          1. COVER & PROJECT INTRO
          ============================================================ */}
      <section className="pt-8 sm:pt-10 pb-10 sm:pb-14 px-5 sm:px-8 max-w-6xl mx-auto border-b border-[#E5E2D6] dark:border-[#252525]">
        {/* Top Row: Back Link & Status / Category */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#605E59] dark:text-[#A8A59E] hover:text-[#111111] dark:hover:text-[#F5F4EF] transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Selected Work</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-red-600/10 dark:bg-red-500/15 text-[#DC2626] dark:text-[#EF4444] border border-red-600/25 dark:border-red-500/35">
              <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
              Live Website
            </span>
          </div>
        </div>

        {/* Hero Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#8E8D88] mb-2">
                Website Design &amp; Development
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black tracking-tight text-[#111111] dark:text-[#F5F4EF] leading-[1.08]">
                Crystalite <span className="text-[#047857] dark:text-[#34D399]">AAC</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-[#605E59] dark:text-[#B0AEA8] leading-relaxed font-normal">
              {project.shortDescription}
            </p>

            {/* Primary Live Website CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111111] dark:bg-[#F5F4EF] text-[#F7F6F0] dark:text-[#101010] hover:bg-[#047857] dark:hover:bg-[#34D399] hover:text-white dark:hover:text-[#101010] text-sm font-bold transition-all duration-200 shadow-xs group"
              >
                <Globe className="w-4 h-4" />
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right: Live Website Visual */}
          <div className="lg:col-span-6">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#EFECE3] dark:bg-[#1C1C1C] border border-black/[0.08] dark:border-white/[0.12] shadow-md"
              title="Open crystaliteaac.com in a new tab"
            >
              <img
                src="/crystalite/hero-img.png"
                alt="Crystalite AAC manufacturing facility and brand showcase"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
              />
            </a>
          </div>
        </div>

        {/* Concise Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 mt-10 pt-8 border-t border-black/[0.06] dark:border-white/[0.08]">
          <div className="lg:col-span-3">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D88] mb-1">
              My Role
            </p>
            <p className="text-sm font-bold text-[#111111] dark:text-[#F5F4EF]">
              UI/UX Designer &amp; Website Developer
            </p>
          </div>
          <div className="lg:col-span-3">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D88] mb-1">
              Category
            </p>
            <p className="text-sm font-bold text-[#111111] dark:text-[#F5F4EF]">
              Business Website / Web Design
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D88] mb-1">
              Timeline
            </p>
            <p className="text-sm font-bold text-[#111111] dark:text-[#F5F4EF]">
              Aug – Sept 2026
            </p>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#8E8D88] mb-1.5">
              Tools Used
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-[#1A1A1A] border border-black/[0.08] dark:border-white/[0.12] text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="#21759B" aria-hidden="true">
                  <path d="M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0" />
                </svg>
                <span>WordPress</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-[#1A1A1A] border border-black/[0.08] dark:border-white/[0.12] text-xs font-bold text-[#111111] dark:text-[#F5F4EF]">
                <ToolIcon name="ChatGPT" className="w-3.5 h-3.5 shrink-0" />
                <span>ChatGPT</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          2. CONCISE OVERVIEW & MY CONTRIBUTION
          ============================================================ */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14 sm:space-y-16">
        {/* About the Project + End-to-End Scope */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8E8D88]">
              01 · Overview &amp; Contribution
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] dark:text-[#F5F4EF] mt-2 leading-tight">
              From UI/UX design through live website delivery.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              Crystalite AAC Block Private Limited is a Maharashtra-based manufacturer of Grade 1 ISI-marked Autoclaved Aerated Concrete (AAC) blocks, with its head office in Pune and manufacturing facility in Phaltan, Satara.
            </p>
            <p className="text-sm sm:text-base text-[#605E59] dark:text-[#B0AEA8] leading-relaxed">
              This was a real client website project that I handled end-to-end — covering both UI/UX design and website development through live deployment. The goal was to establish a clear digital brand presence, structure the product showcase, and make essential product and contact information straightforward to navigate across desktop and mobile.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12]">
                <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399] mb-2">
                  <Layout className="w-4 h-4" />
                  <span>UI/UX Design</span>
                </div>
                <p className="text-xs sm:text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed">
                  Structured content hierarchy, page layouts, product presentation, and product-focused navigation across key website pages.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12]">
                <div className="flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399] mb-2">
                  <Code2 className="w-4 h-4" />
                  <span>Website Development</span>
                </div>
                <p className="text-xs sm:text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed">
                  Implemented the responsive website layouts across breakpoints and carried the finished build through live deployment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Website Structure */}
        <section className="pt-10 border-t border-[#E5E2D6] dark:border-[#252525]">
          <div className="mb-8">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8E8D88]">
              02 · Website Structure
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] dark:text-[#F5F4EF] mt-2">
              What’s on the live website
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {siteSections.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-3xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] flex flex-col gap-3"
                >
                  <div className="w-10 h-10 rounded-2xl bg-[#F7F6F0] dark:bg-[#222222] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-center text-[#047857] dark:text-[#34D399]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#111111] dark:text-[#F5F4EF] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interaction Design Highlights */}
        <section className="pt-10 border-t border-[#E5E2D6] dark:border-[#252525] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#8E8D88]">
              03 · Interaction Design
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[#111111] dark:text-[#F5F4EF] mt-2 leading-tight">
              Small interactions. Thoughtful experiences.
            </h2>
            <p className="text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed mt-3">
              Beyond presenting company and product information, small interaction details were designed to keep navigation connected and make exploring the site intuitive.
            </p>
          </div>

          <div className="lg:col-span-8 rounded-3xl bg-white/70 dark:bg-[#181818]/70 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] divide-y divide-black/[0.06] dark:divide-white/[0.08]">
            {interactionHighlights.map((item) => (
              <div
                key={item.number}
                className="px-5 py-4 sm:px-6 sm:py-4.5 flex items-start gap-4"
              >
                <span className="text-xs font-mono font-bold text-[#047857] dark:text-[#34D399] pt-0.5 shrink-0">
                  {item.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-[15px] font-extrabold text-[#111111] dark:text-[#F5F4EF] tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed mt-0.5">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Live Website Card */}
        <section className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-[#181818]/80 backdrop-blur-xl border border-black/[0.08] dark:border-white/[0.12] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399]">
              <CheckCircle2 className="w-4 h-4" />
              <span>Live Deployed Project</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#111111] dark:text-[#F5F4EF]">
              Explore the live Crystalite AAC website
            </h3>
            <p className="text-sm text-[#605E59] dark:text-[#A8A59E] leading-relaxed">
              Visit the live website in a new tab to browse the complete product lineup, manufacturing details, and responsive layout directly.
            </p>
          </div>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111111] dark:bg-[#F5F4EF] text-[#F7F6F0] dark:text-[#101010] hover:bg-[#047857] dark:hover:bg-[#34D399] hover:text-white dark:hover:text-[#101010] text-sm font-bold transition-all duration-200 shrink-0 group"
          >
            <span>Open crystaliteaac.com</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </section>

        {/* Case Study Pagination */}
        <CaseStudyPagination
          prevProject={prevProject}
          nextProject={nextProject}
          onSelectProject={onSelectProject}
        />
      </main>
    </div>
  );
};
