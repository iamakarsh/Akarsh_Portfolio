import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Award,
  BrainCircuit,
  ChevronDown,
  Code2,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Search,
  Send,
  Split,
  Terminal,
  X,
} from 'lucide-react';
import {
  certificates,
  profile,
  projects,
  stats,
  timeline,
  tracks,
} from '../data/portfolio';
import CustomCursor from '../components/CustomCursor';
import CornerCard from '../components/CornerCard';
import ScrambleHeading from '../components/ScrambleHeading';
import TechGlobe from '../components/TechGlobe';
import SocialMarquee from '../components/SocialMarquee';

gsap.registerPlugin(ScrollTrigger);

const TRACK_LABELS = {
  all: 'All Tracks',
  fullstack: 'Full-Stack Dev',
  ml: 'ML / AI Dev',
};

const TRACK_SHORT = {
  all: 'All',
  fullstack: 'Full-Stack',
  ml: 'ML / AI',
};

function scrollToSection(id) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function NavRollLink({ sectionId, label }) {
  return (
    <button
      type="button"
      onClick={() => scrollToSection(sectionId)}
      className="nav-roll cursor-pointer hover:text-neon"
    >
      <span>
        <span className="block">{label}</span>
        <span className="block text-neon">{label}</span>
      </span>
    </button>
  );
}

export default function WebPortfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTrack = searchParams.get('track');
  const [activeTrack, setActiveTrack] = useState(
    initialTrack === 'fullstack' || initialTrack === 'ml' ? initialTrack : 'all'
  );
  const [openAccordion, setOpenAccordion] = useState(
    initialTrack === 'ml' ? 'ml' : 'fullstack'
  );
  const [showAllWorks, setShowAllWorks] = useState(false);
  const [certCategory, setCertCategory] = useState('All');
  const [certSearch, setCertSearch] = useState('');
  const [activeCert, setActiveCert] = useState(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const [formState, setFormState] = useState({ status: 'idle', message: '' });

  const containerRef = useRef(null);
  const workSectionRef = useRef(null);
  const workTrackRef = useRef(null);
  const timelineDotRef = useRef(null);
  const timelineWrapRef = useRef(null);

  useEffect(() => {
    const param = searchParams.get('track');
    if (param === 'fullstack' || param === 'ml' || param === 'all') {
      setActiveTrack(param);
      if (param === 'fullstack' || param === 'ml') {
        setOpenAccordion(param);
      }
    }
  }, [searchParams]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % profile.roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // Close certificate modal on Escape key
  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const handleTrackChange = (track) => {
    setActiveTrack(track);
    setSearchParams(track === 'all' ? {} : { track });
    if (track === 'fullstack' || track === 'ml') {
      setOpenAccordion(track);
    }
  };

  const visibleProjects = useMemo(() => {
    const base = showAllWorks ? projects : projects.filter((p) => p.featured);
    if (activeTrack === 'all') return base;
    return base.filter((p) => p.category === activeTrack);
  }, [activeTrack, showAllWorks]);

  const filteredCerts = useMemo(() => {
    return certificates.filter((c) => {
      const matchCat = certCategory === 'All' || c.category === certCategory;
      const q = certSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [certCategory, certSearch]);

  // GSAP ScrollTrigger for timeline glowing dot + desktop horizontal pinned projects
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      if (timelineDotRef.current && timelineWrapRef.current) {
        gsap.to(timelineDotRef.current, {
          y: () => Math.max(0, timelineWrapRef.current.offsetHeight - 24),
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 65%',
            end: 'bottom 65%',
            scrub: true,
          },
        });
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (showAllWorks || !workSectionRef.current || !workTrackRef.current) return;
        const trackEl = workTrackRef.current;
        const viewportEl = workSectionRef.current;
        const distance = trackEl.scrollWidth - viewportEl.clientWidth;
        if (distance <= 40) return;

        gsap.to(trackEl, {
          x: -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: viewportEl,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.8,
            start: 'top 80px',
            end: () => `+=${distance}`,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [showAllWorks, activeTrack, visibleProjects.length],
      revertOnUpdate: true,
    }
  );

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setFormState({ status: 'sending', message: 'Sending request...' });
    try {
      const res = await fetch(profile.formspreeUrl, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setFormState({ status: 'success', message: 'Message sent. I will reply soon.' });
    } catch {
      setFormState({
        status: 'error',
        message: 'Could not send. Please email me directly.',
      });
    }
  };

  return (
    <div ref={containerRef} className="relative min-h-screen bg-obsidian text-zinc-100 scanlines">
      <CustomCursor />

      {/* AMBIENT RADIAL EMERALD GLOWS */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-neon/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-neon/10 blur-[140px]"
      />

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-neon/15 bg-obsidian/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="flex items-center gap-2.5 font-display text-sm font-bold tracking-wider"
          >
            <span className="grid h-8 w-8 place-items-center rounded border border-neon/50 bg-neon/10 text-neon">
              {profile.initials}
            </span>
            <span className="hidden sm:inline">AKARSH</span>
          </button>

          <nav className="hidden items-center gap-6 font-mono text-xs uppercase tracking-wider text-zinc-400 md:flex">
            <NavRollLink sectionId="about" label="ABOUT" />
            <NavRollLink sectionId="what-i-do" label="TRACKS" />
            <NavRollLink sectionId="work" label="WORK" />
            <NavRollLink sectionId="skills" label="SKILLS" />
            <NavRollLink sectionId="certificates" label="CERTS" />
            <NavRollLink sectionId="contact" label="CONTACT" />
          </nav>

          <div className="flex items-center gap-2">
            {/* TRACK SWITCHER (VISIBLE ON ALL SCREENS) */}
            <div className="flex rounded-lg border border-zinc-800 bg-surface p-0.5 font-mono text-[11px]">
              {Object.entries(TRACK_SHORT).map(([key, shortLabel]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleTrackChange(key)}
                  className={`rounded-md px-2 py-1 transition sm:px-2.5 ${
                    activeTrack === key
                      ? 'bg-neon font-bold text-obsidian'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <span className="sm:hidden">{shortLabel}</span>
                  <span className="hidden sm:inline">{TRACK_LABELS[key]}</span>
                </button>
              ))}
            </div>

            <Link
              to="/"
              title="Back to Split Screen"
              aria-label="Back to Split Screen"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 px-2.5 py-1.5 font-mono text-xs text-zinc-300 hover:border-neon hover:text-neon"
            >
              <Split className="h-3.5 w-3.5" />
              <span className="hidden lg:inline">Split</span>
            </Link>
          </div>
        </div>
      </header>

      {/* FIXED LEFT SOCIAL RAIL (DESKTOP) */}
      <aside
        aria-label="Social rail"
        className="fixed bottom-6 left-5 z-40 hidden flex-col items-center gap-3 xl:flex"
      >
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="rounded-lg border border-zinc-800 bg-obsidian/90 p-2.5 text-zinc-400 transition hover:-translate-y-0.5 hover:border-neon hover:text-neon"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="rounded-lg border border-zinc-800 bg-obsidian/90 p-2.5 text-zinc-400 transition hover:-translate-y-0.5 hover:border-neon hover:text-neon"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${profile.email}`}
          aria-label="Email"
          className="rounded-lg border border-zinc-800 bg-obsidian/90 p-2.5 text-zinc-400 transition hover:-translate-y-0.5 hover:border-neon hover:text-neon"
        >
          <Mail className="h-4 w-4" />
        </a>
        <div className="h-12 w-px bg-gradient-to-b from-neon/60 to-transparent" />
      </aside>

      {/* FLOATING RESUME PILL */}
      <a
        href={profile.resumeUrl}
        download="Akarsh_Pratap_Singh_Resume.pdf"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-neon/50 bg-obsidian/90 px-4 py-2.5 font-mono text-xs font-bold text-neon shadow-[0_0_24px_rgba(0,255,136,0.22)] backdrop-blur transition hover:bg-neon hover:text-obsidian"
      >
        <FileText className="h-3.5 w-3.5" />
        RESUME
      </a>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-5">
        {/* HERO */}
        <section className="grid items-center gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="font-mono text-sm text-neon">Hello! I&apos;m</p>
            <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name.toUpperCase()}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-sm">
              <span className="rounded border border-neon/35 bg-neon/10 px-3 py-1 text-neon shadow-[0_0_16px_rgba(0,255,136,0.15)]">
                {activeTrack === 'fullstack'
                  ? 'FULL-STACK DEVELOPER'
                  : activeTrack === 'ml'
                    ? 'ML / AI DEVELOPER'
                    : profile.roles[roleIdx].toUpperCase()}
              </span>
              <span className="inline-flex items-center gap-1.5 text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-neon" />
                {profile.location}
              </span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              {profile.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('work')}
                className="chamfer-btn inline-flex items-center gap-2 bg-neon px-6 py-3 font-mono text-sm font-bold text-obsidian shadow-[0_0_24px_rgba(0,255,136,0.28)] transition hover:bg-mint"
              >
                VIEW WORK
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="chamfer-btn inline-flex items-center gap-2 border border-neon/50 bg-surface px-6 py-3 font-mono text-sm font-bold text-neon transition hover:bg-neon/10"
              >
                HIRE ME
              </button>
            </div>

            <div className="mt-7 flex items-center gap-4 font-mono text-xs text-zinc-400 xl:hidden">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-neon"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-neon"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-neon"
              >
                <Mail className="h-4 w-4" /> Email
              </a>
            </div>
          </div>

          {/* PORTRAIT CARD */}
          <div className="mx-auto w-full max-w-xs">
            <div className="relative overflow-hidden rounded-2xl border border-neon/35 bg-surface p-2 shadow-[0_0_60px_rgba(0,255,136,0.16)]">
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="aspect-[4/5] w-full rounded-xl object-cover object-top"
              />
              <div className="mt-2 flex items-center justify-between rounded-lg border border-zinc-800 bg-obsidian/90 px-3 py-2 font-mono text-xs">
                <span>
                  <span className="text-neon">●</span> Open to Full-Stack &amp; ML/AI
                </span>
                <span className="text-[10px] text-zinc-500">v2.0</span>
              </div>
            </div>
          </div>
        </section>

        {/* STATS STRIP */}
        <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-surface p-5 transition hover:bg-obsidian sm:p-6">
              <div className="font-display text-2xl font-bold whitespace-nowrap text-neon sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-xs text-zinc-400">{s.label}</div>
            </div>
          ))}
        </section>

        {/* ABOUT */}
        <section id="about" className="py-16 md:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">
            // about.me
          </p>
          <ScrambleHeading
            text="Bridging Full-Stack Engineering & Applied AI."
            className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
          />
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-zinc-400">
            I&apos;m pursuing my B.Tech in Computer Science (Artificial Intelligence) at Galgotias
            University (2023–2027). Whether architecting JWT-secured MERN applications or training
            YOLOv8 computer vision models, I focus on shipping practical, maintainable software.
          </p>
        </section>

        {/* WHAT I DO — FULL-STACK & ML DEV */}
        <section id="what-i-do" className="py-10">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">
            // what.i.do
          </p>
          <ScrambleHeading
            text="WHAT I DO"
            className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {Object.values(tracks).map((t) => {
              const isOpen = openAccordion === t.id;
              const Icon = t.id === 'fullstack' ? Code2 : BrainCircuit;
              return (
                <CornerCard key={t.id} active={isOpen}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : t.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 text-left"
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neon">
                        <Icon className="h-3.5 w-3.5" /> {t.badge}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold text-white">
                        {t.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400">{t.tagline}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-neon transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800 pt-4">
                      {t.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-neon/25 bg-obsidian px-2.5 py-1 font-mono text-xs text-zinc-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </CornerCard>
              );
            })}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">
            // career &amp; education
          </p>
          <ScrambleHeading
            text="Education & Internships"
            className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
          />

          <div ref={timelineWrapRef} className="relative mt-8 space-y-5 border-l border-neon/30 pl-6">
            <span
              ref={timelineDotRef}
              aria-hidden="true"
              className="absolute top-3 -left-[7px] h-3.5 w-3.5 rounded-full bg-neon shadow-[0_0_16px_#00ff88]"
            />
            {timeline.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-zinc-800 bg-surface p-5 transition hover:border-neon/35"
              >
                <span className="font-mono text-xs text-neon">{item.period}</span>
                <h3 className="mt-1 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="font-mono text-xs text-zinc-400">{item.org}</p>
                <p className="mt-2 text-sm text-zinc-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS (PINNED HORIZONTAL ON DESKTOP FOR FEATURED, GRID FOR ALL) */}
        <section id="work" ref={workSectionRef} className="py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-neon">
                // selected.work
              </p>
              <ScrambleHeading
                text="Projects"
                className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              {Object.entries(TRACK_LABELS).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleTrackChange(key)}
                  className={`rounded-lg border px-3 py-1.5 transition ${
                    activeTrack === key
                      ? 'border-neon bg-neon/15 text-neon'
                      : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 overflow-hidden">
            <div
              ref={workTrackRef}
              className={
                showAllWorks || visibleProjects.length <= 2
                  ? 'grid gap-6 md:grid-cols-2'
                  : 'grid gap-6 md:grid-cols-2 lg:flex lg:w-max lg:gap-6'
              }
            >
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  className={`flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-surface transition hover:border-neon/50 ${
                    showAllWorks || visibleProjects.length <= 2 ? '' : 'lg:w-[440px] lg:shrink-0'
                  }`}
                >
                  {project.image ? (
                    <div className="aspect-video overflow-hidden border-b border-zinc-800 bg-obsidian">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-video items-center justify-center border-b border-zinc-800 bg-obsidian/80 p-6 font-mono text-xs text-zinc-500">
                      <div className="text-center">
                        <span className="text-neon">{project.num}</span> · {project.badge}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-neon">{project.badge}</span>
                      <span className="rounded border border-zinc-700 px-2 py-0.5 text-[10px] uppercase text-zinc-400">
                        {project.category === 'ml' ? 'ML / AI' : 'Full-Stack'}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <ul className="mt-3 flex-1 list-disc space-y-1.5 pl-4 text-sm text-zinc-400">
                      {project.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-3 border-t border-zinc-800 pt-4 font-mono text-xs">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-zinc-200 hover:text-neon"
                      >
                        <Github className="h-3.5 w-3.5" /> Source Code
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-neon hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllWorks((v) => !v)}
              className="chamfer-btn border border-neon/40 bg-surface px-6 py-2.5 font-mono text-xs font-bold text-neon hover:bg-neon/10"
            >
              {showAllWorks ? 'Back to Pinned Showcase' : `See All Works (${projects.length}) →`}
            </button>
          </div>
        </section>

        {/* TECH STACK GLOBE + TERMINAL */}
        <section id="skills" className="py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">
            // system.scan --skills
          </p>
          <ScrambleHeading
            text="TECH STACK"
            className="mt-2 mb-8 font-display text-2xl font-bold text-white md:text-4xl"
          />
          <TechGlobe activeTrack={activeTrack} />
        </section>

        {/* CERTIFICATIONS */}
        <section id="certificates" className="py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-neon">
                // verified.credentials
              </p>
              <ScrambleHeading
                text="Certifications & Internships"
                className="mt-2 font-display text-2xl font-bold text-white md:text-4xl"
              />
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={certSearch}
                onChange={(e) => setCertSearch(e.target.value)}
                placeholder="grep certificates..."
                aria-label="Search certificates"
                className="w-full rounded-lg border border-zinc-800 bg-surface py-2 pr-3 pl-9 font-mono text-xs text-zinc-200 outline-none focus:border-neon"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs">
            {['All', 'Internships', 'DSA & SQL', 'Python'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCertCategory(cat)}
                className={`rounded-md border px-3 py-1.5 ${
                  certCategory === cat
                    ? 'border-neon bg-neon/15 text-neon'
                    : 'border-zinc-800 text-zinc-400 hover:border-zinc-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCerts.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="flex flex-col items-start rounded-xl border border-zinc-800 bg-surface p-4 text-left transition hover:-translate-y-0.5 hover:border-neon/50"
              >
                <div className="flex w-full items-center justify-between font-mono text-[11px] text-neon">
                  <span>{cert.category}</span>
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="mt-2 font-display text-sm font-bold text-white">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-400">{cert.issuer}</p>
                <p className="mt-3 font-mono text-[11px] text-zinc-500">
                  {cert.date} · View →
                </p>
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-zinc-800/80 bg-surface/60 px-4 py-2.5 font-mono text-xs text-zinc-400">
            <span className="text-neon">+</span> Also completed:{' '}
            <strong className="text-zinc-200">Web Development (MERN)</strong> — Apna College (Sep – Dec 2023)
          </div>
        </section>

        {/* DUAL-ROW SOCIAL MARQUEE */}
        <SocialMarquee />

        {/* CONTACT */}
        <section id="contact" className="py-16">
          <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-xl border border-zinc-800 bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-neon">
                // send.message
              </p>
              <ScrambleHeading
                text="SEND A MESSAGE"
                className="mt-2 font-display text-2xl font-bold text-white md:text-3xl"
              />
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                Open to Full-Stack and ML/AI internships, collaborations, and interesting engineering problems.
              </p>

              <div className="mt-6 space-y-3 font-mono text-xs">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-obsidian px-4 py-3 text-zinc-200 hover:border-neon"
                >
                  <Mail className="h-4 w-4 text-neon" /> {profile.email}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-obsidian px-4 py-3 text-zinc-200 hover:border-neon"
                >
                  <Linkedin className="h-4 w-4 text-neon" /> linkedin.com/in/iamakarsh
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-obsidian px-4 py-3 text-zinc-200 hover:border-neon"
                >
                  <Github className="h-4 w-4 text-neon" /> github.com/iamakarsh
                </a>
              </div>
            </div>

            <form
              onSubmit={handleFormSubmit}
              className="rounded-xl border border-zinc-800 bg-surface p-6"
            >
              <div className="mb-5 flex items-center gap-2 border-b border-zinc-800 pb-3 font-mono text-xs text-zinc-400">
                <Terminal className="h-4 w-4 text-neon" />
                ~/contact — new-message.sh
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block font-mono text-xs">
                  <span className="text-neon">$ name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-obsidian px-3 py-2.5 text-sm text-white outline-none focus:border-neon"
                  />
                </label>

                <label className="block font-mono text-xs">
                  <span className="text-neon">$ email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-obsidian px-3 py-2.5 text-sm text-white outline-none focus:border-neon"
                  />
                </label>
              </div>

              <label className="mt-4 block font-mono text-xs">
                <span className="text-neon">$ project_type</span>
                <select
                  name="project_type"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-obsidian px-3 py-2.5 text-sm text-white outline-none focus:border-neon"
                >
                  <option value="Full-Stack Web App">Full-Stack Web App</option>
                  <option value="ML / Computer Vision">ML / Computer Vision</option>
                  <option value="Internship / Role">Internship / Role</option>
                  <option value="Collaboration">Collaboration</option>
                </select>
              </label>

              <label className="mt-4 block font-mono text-xs">
                <span className="text-neon">$ message</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Describe your idea or opportunity..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-obsidian px-3 py-2.5 text-sm text-white outline-none focus:border-neon"
                />
              </label>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={formState.status === 'sending'}
                  className="chamfer-btn inline-flex items-center gap-2 bg-neon px-6 py-2.5 font-mono text-xs font-bold text-obsidian hover:bg-mint disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {formState.status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>
                {formState.message && (
                  <p
                    className={`font-mono text-xs ${
                      formState.status === 'error' ? 'text-rose-400' : 'text-neon'
                    }`}
                  >
                    {formState.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 font-mono text-xs text-zinc-500">
          <span>© 2026 {profile.name} · Greater Noida, India</span>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-neon">Split Screen</Link>
            <button
              type="button"
              onClick={() => scrollToSection('top')}
              className="hover:text-neon"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* CERTIFICATE PREVIEW MODAL */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.title}
          onClick={() => setActiveCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-neon/40 bg-surface"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3">
              <div>
                <h3 className="font-display text-sm font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="font-mono text-xs text-zinc-400">
                  {activeCert.issuer} · {activeCert.date} · ID: {activeCert.credentialId}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
                className="rounded p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[75vh] overflow-auto bg-obsidian p-4">
              {activeCert.type === 'image' ? (
                <img
                  src={activeCert.file}
                  alt={activeCert.title}
                  className="mx-auto max-h-[68vh] rounded object-contain"
                />
              ) : (
                <iframe
                  src={activeCert.file}
                  title={activeCert.title}
                  className="h-[68vh] w-full rounded border border-zinc-800"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
