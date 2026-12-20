import { useEffect, useMemo, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { tracks } from '../data/portfolio';

export default function TechGlobe({ activeTrack }) {
  const allSkills = useMemo(() => {
    const fs = tracks.fullstack.skills.map((name) => ({ name, track: 'fullstack' }));
    const ml = tracks.ml.skills.map((name) => ({ name, track: 'ml' }));
    return [...fs, ...ml];
  }, []);

  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [rotation, setRotation] = useState({ x: 14, y: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });

  // Gentle auto-spin when not dragging or hovering
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!dragRef.current.active && !hoveredSkill) {
        setRotation((r) => ({ ...r, y: r.y + 0.45 }));
      }
    }, 30);
    return () => clearInterval(id);
  }, [hoveredSkill]);

  // Fibonacci sphere distribution
  const points = useMemo(() => {
    const n = allSkills.length;
    const radius = 135;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return allSkills.map((skill, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      return {
        ...skill,
        x: Math.cos(theta) * r * radius,
        y: y * radius,
        z: Math.sin(theta) * r * radius,
      };
    });
  }, [allSkills]);

  const radX = (rotation.x * Math.PI) / 180;
  const radY = (rotation.y * Math.PI) / 180;

  const projected = points
    .map((p) => {
      // Rotate around Y then X
      const x1 = p.x * Math.cos(radY) - p.z * Math.sin(radY);
      const z1 = p.z * Math.cos(radY) + p.x * Math.sin(radY);
      const y2 = p.y * Math.cos(radX) - z1 * Math.sin(radX);
      const z2 = z1 * Math.cos(radX) + p.y * Math.sin(radX);
      const scale = (z2 + 240) / 360;
      return { ...p, sx: x1, sy: y2, sz: z2, scale };
    })
    .sort((a, b) => a.sz - b.sz);

  return (
    <div className="grid items-center gap-8 lg:grid-cols-2">
      {/* 3D DRAGGABLE SPHERE */}
      <div
        onPointerDown={(e) => {
          dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          const dx = e.clientX - dragRef.current.lastX;
          const dy = e.clientY - dragRef.current.lastY;
          dragRef.current.lastX = e.clientX;
          dragRef.current.lastY = e.clientY;
          setRotation((r) => ({ x: r.x - dy * 0.4, y: r.y + dx * 0.4 }));
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerLeave={() => {
          dragRef.current.active = false;
        }}
        className="relative flex h-[340px] cursor-grab items-center justify-center overflow-hidden rounded-xl border border-neon/20 bg-surface/60 select-none active:cursor-grabbing"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(0, 255, 136, 0.12), transparent 62%)',
          }}
        />
        {projected.map((p) => {
          const isHighlighted =
            hoveredSkill === p.name ||
            (activeTrack !== 'all' && p.track === activeTrack);
          const opacity = Math.max(0.28, Math.min(1, (p.sz + 140) / 260));
          return (
            <button
              key={`${p.track}-${p.name}`}
              type="button"
              onMouseEnter={() => setHoveredSkill(p.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                transform: `translate3d(${p.sx}px, ${p.sy}px, 0) scale(${p.scale.toFixed(2)})`,
                opacity: hoveredSkill === p.name ? 1 : opacity,
                zIndex: Math.round(p.sz + 200),
              }}
              className={`absolute rounded-md border px-2.5 py-1 font-mono text-[11px] whitespace-nowrap transition-colors ${
                hoveredSkill === p.name
                  ? 'border-neon bg-neon font-bold text-obsidian shadow-[0_0_18px_rgba(0,255,136,0.6)]'
                  : isHighlighted
                    ? 'border-neon/50 bg-obsidian/90 text-neon'
                    : 'border-zinc-700/80 bg-obsidian/80 text-zinc-300'
              }`}
            >
              {p.name}
            </button>
          );
        })}
        <span className="pointer-events-none absolute bottom-3 font-mono text-[11px] text-zinc-500">
          drag the globe to spin · hover to trace
        </span>
      </div>

      {/* TERMINAL INSPECTOR */}
      <div className="rounded-xl border border-zinc-800 bg-surface p-6">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-300">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-neon/80" />
            <Terminal className="ml-2 h-3.5 w-3.5 text-neon" />
            <span>akarsh@dev: ~/skills</span>
          </div>
          <span className="rounded bg-neon/10 px-2 py-0.5 text-neon">
            {allSkills.length} loaded
          </span>
        </div>

        <div className="mt-4 space-y-5">
          {Object.values(tracks).map((t) => (
            <div key={t.id}>
              <p className="mb-2 font-mono text-xs text-neon">
                $ ls ./{t.id}
              </p>
              <div className="flex flex-wrap gap-2">
                {t.skills.map((skill) => {
                  const active = hoveredSkill === skill;
                  return (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`cursor-default rounded border px-2.5 py-1 font-mono text-xs transition ${
                        active
                          ? 'border-neon bg-neon/20 text-neon shadow-[0_0_12px_rgba(0,255,136,0.25)]'
                          : 'border-zinc-800 bg-obsidian text-zinc-300 hover:border-neon/40'
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
