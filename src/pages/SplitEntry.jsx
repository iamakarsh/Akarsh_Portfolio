import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Code2, Layers } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function SplitEntry() {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();

  const leftClip =
    hovered === 'fullstack'
      ? 'inset(0 42% 0 0)'
      : hovered === 'ml'
        ? 'inset(0 58% 0 0)'
        : 'inset(0 50% 0 0)';

  const dividerLeft =
    hovered === 'fullstack' ? '58%' : hovered === 'ml' ? '42%' : '50%';

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[#060911] select-none">
      {/* RIGHT LAYER — ML / AI DEV (Desktop only; mobile uses stacked cards below) */}
      <div
        onMouseEnter={() => setHovered('ml')}
        onMouseLeave={() => setHovered(null)}
        className="absolute inset-0 hidden flex-col justify-center bg-[#030806] text-zinc-100 scanlines md:flex"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, rgba(0, 255, 136, 0.16), transparent 50%)',
          }}
        />
        <div
          className={`relative ml-auto flex w-1/2 flex-col items-start px-12 transition-all duration-300 lg:px-20 ${
            hovered === 'fullstack' ? 'translate-x-12 opacity-40' : 'translate-x-0 opacity-100'
          }`}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-3 py-1 font-mono text-xs text-neon">
            <BrainCircuit className="h-3.5 w-3.5" />
            TRACK 02 // ML &amp; AI DEV
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white lg:text-5xl">
            ML / AI <span className="text-neon">Engineer</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400 lg:text-base">
            Computer vision, YOLOv8 object/pose detection, OpenCV pipelines,
            and Scikit-learn data science workflows.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-zinc-300">
            {['Python', 'YOLOv8', 'OpenCV', 'TensorFlow', 'Scikit-learn'].map((tag) => (
              <span
                key={tag}
                className="rounded border border-neon/25 bg-surface px-2.5 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/portfolio?track=ml')}
            className="chamfer-btn mt-8 inline-flex items-center gap-2 bg-neon px-6 py-3 font-mono text-sm font-bold text-obsidian transition hover:bg-mint"
          >
            Enter ML / AI Track <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* LEFT LAYER — FULL-STACK DEV (Light Grid, Desktop only) */}
      <div
        onMouseEnter={() => setHovered('fullstack')}
        onMouseLeave={() => setHovered(null)}
        style={{
          clipPath: leftClip,
          transition: 'clip-path 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="light-grid-bg absolute inset-0 z-10 hidden flex-col justify-center text-zinc-900 md:flex"
      >
        <div
          className={`flex w-1/2 flex-col items-start px-12 transition-all duration-300 lg:px-20 ${
            hovered === 'ml' ? '-translate-x-12 opacity-40' : 'translate-x-0 opacity-100'
          }`}
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-3 py-1 font-mono text-xs font-semibold text-zinc-700">
            <Code2 className="h-3.5 w-3.5" />
            TRACK 01 // FULL-STACK DEV
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 lg:text-5xl">
            Full-Stack <span className="text-emerald-600">Developer</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-600 lg:text-base">
            MERN stack applications, TypeScript dashboards, JWT-secured REST
            APIs, and responsive interfaces built for real users.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-zinc-700">
            {['React.js', 'Node.js', 'MongoDB', 'TypeScript', 'MySQL'].map((tag) => (
              <span
                key={tag}
                className="rounded border border-zinc-300 bg-white px-2.5 py-1 shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => navigate('/portfolio?track=fullstack')}
            className="chamfer-btn mt-8 inline-flex items-center gap-2 bg-zinc-900 px-6 py-3 font-mono text-sm font-bold text-white transition hover:bg-emerald-600"
          >
            Enter Full-Stack Track <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* MOBILE STACKED CARD FALLBACK */}
      <div className="relative z-20 flex h-full flex-col justify-between bg-[#030806] p-5 scanlines md:hidden">
        <div className="rounded-xl border border-zinc-300 bg-white/95 p-5 text-zinc-900 shadow-lg">
          <span className="font-mono text-[11px] font-bold text-emerald-700">
            TRACK 01 // FULL-STACK DEV
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold">Full-Stack Developer</h2>
          <p className="mt-2 text-xs text-zinc-600">
            MERN, TypeScript, REST APIs &amp; Responsive UI.
          </p>
          <button
            type="button"
            onClick={() => navigate('/portfolio?track=fullstack')}
            className="chamfer-btn mt-4 inline-flex items-center gap-2 bg-zinc-900 px-4 py-2 font-mono text-xs font-bold text-white"
          >
            Full-Stack View <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="my-2 flex items-center justify-center">
          <span className="rounded-full border border-neon/40 bg-obsidian px-3 py-1 font-display text-xs font-bold text-neon">
            VS
          </span>
        </div>

        <div className="rounded-xl border border-neon/30 bg-surface/95 p-5 text-zinc-100 shadow-lg">
          <span className="font-mono text-[11px] font-bold text-neon">
            TRACK 02 // ML &amp; AI DEV
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold">ML / AI Engineer</h2>
          <p className="mt-2 text-xs text-zinc-400">
            Python, YOLOv8, OpenCV &amp; Scikit-learn pipelines.
          </p>
          <button
            type="button"
            onClick={() => navigate('/portfolio?track=ml')}
            className="chamfer-btn mt-4 inline-flex items-center gap-2 bg-neon px-4 py-2 font-mono text-xs font-bold text-obsidian"
          >
            ML / AI View <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('/portfolio?track=all')}
          className="mt-3 w-full rounded-lg border border-zinc-700 bg-obsidian/90 py-2.5 font-mono text-xs text-zinc-300"
        >
          View Combined Portfolio →
        </button>
      </div>

      {/* DESKTOP CENTER VS DIVIDER */}
      <div
        style={{
          left: dividerLeft,
          transition: 'left 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute top-0 bottom-0 z-20 hidden -translate-x-1/2 flex-col items-center justify-center md:flex"
      >
        <div className="h-full w-px bg-gradient-to-b from-transparent via-neon/70 to-transparent" />
        <div className="absolute flex h-12 w-12 items-center justify-center rounded-full border border-neon bg-obsidian font-display text-sm font-extrabold text-neon shadow-[0_0_25px_rgba(0,255,136,0.4)]">
          VS
        </div>
      </div>

      {/* TOP BRAND & BOTTOM COMBINED PILL (DESKTOP) */}
      <div className="pointer-events-none absolute top-6 left-1/2 z-30 hidden -translate-x-1/2 md:block">
        <div className="rounded-full border border-zinc-700/70 bg-obsidian/85 px-4 py-1.5 font-mono text-xs text-zinc-200 backdrop-blur">
          {profile.name} · Portfolio
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 md:block">
        <button
          type="button"
          onClick={() => navigate('/portfolio?track=all')}
          className="inline-flex items-center gap-2 rounded-full border border-neon/35 bg-obsidian/90 px-5 py-2 font-mono text-xs text-zinc-200 backdrop-blur transition hover:border-neon hover:text-neon"
        >
          <Layers className="h-3.5 w-3.5 text-neon" />
          Explore Both Tracks Together →
        </button>
      </div>
    </div>
  );
}
