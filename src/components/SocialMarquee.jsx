import Marquee from 'react-fast-marquee';
import { Code2, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profile } from '../data/portfolio';

const ROW_ONE = [
  { label: 'GitHub · @iamakarsh', href: profile.github, icon: Github },
  { label: 'LinkedIn · Akarsh Pratap Singh', href: profile.linkedin, icon: Linkedin },
  { label: 'Email · akarshpratapsingh9@gmail.com', href: `mailto:${profile.email}`, icon: Mail },
  { label: 'LeetCode · 450+ Solved', href: `${profile.github}/Leetcode-Solved`, icon: Code2 },
];

const ROW_TWO = [
  { label: 'Vision Detection Studio (Live)', href: 'https://visiondetectionstudio.streamlit.app/', icon: Terminal },
  { label: 'Newtonite Ops (Live)', href: 'https://newtonite-ops-azure.vercel.app', icon: Terminal },
  { label: 'Appointy MERN', href: `${profile.github}/Appointy---Doctor-Appointment-Web-App`, icon: Code2 },
  { label: 'SIH CargoConnect', href: `${profile.github}/SIH-CargoConnect`, icon: Code2 },
];

function MarqueeRow({ items, direction = 'left' }) {
  return (
    <Marquee
      direction={direction}
      speed={36}
      pauseOnHover
      gradient
      gradientColor="#030806"
      gradientWidth={64}
      autoFill
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
            className="mx-2.5 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-surface px-4 py-2 font-mono text-xs text-zinc-300 transition hover:border-neon hover:text-neon"
          >
            <Icon className="h-3.5 w-3.5 text-neon" />
            {item.label}
          </a>
        );
      })}
    </Marquee>
  );
}

export default function SocialMarquee() {
  return (
    <section className="py-12">
      <p className="mb-6 text-center font-mono text-xs uppercase tracking-widest text-zinc-400">
        FIND ME AROUND THE INTERNET
      </p>
      <div className="space-y-3">
        <MarqueeRow items={ROW_ONE} direction="left" />
        <MarqueeRow items={ROW_TWO} direction="right" />
      </div>
    </section>
  );
}
