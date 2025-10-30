'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Poppr-inspired portfolio for Priyatharshini C
 * - Cursor-reactive color wash
 * - Hero bg video with tilt card behind text
 * - Staggered + scroll fade text
 * - Projects carousel with images
 */

type Project = { title: string; blurb: string; imageSrc: string };

// ---------- CONFIG ----------
const YOUR_NAME = 'Priyatharshini C';
const TAGLINE = 'Analyzing. Building. Delivering impact.';
const CTA_PRIMARY = 'See my work';
const CTA_SECONDARY = 'Contact me';
const HERO_VIDEO_SRC = '/hero-bg.mp4';
const HERO_POSTER = '/hero-poster.jpg';
const CARD_VIDEO_SRC = '/Showreel.mp4';

const PROJECTS: Project[] = [
  {
    title: 'Tableau HR Dashboard — Awesome Chocolates',
    blurb:
      'End-to-end HR insights: headcount, age bands, compensation, growth over time, and role distributions for leadership visibility.',
    imageSrc: '/images/TableauHR.jpg'
  },
  {
    title: 'Tableau Netflix Insights — Titles, Genres & Countries',
    blurb:
      'Exploratory analytics of Netflix titles with global distribution, ratings, top genres, and time trends.',
    imageSrc: '/images/TableauNetflix.jpg',
  },
  {
    title: 'Power BI Dashboards — Amazon Prime',
    blurb:
      'Performance-tracking dashboards revealing KPI gaps and driving data-backed business and risk decisions.',
    imageSrc: '/images/PowerBIamazon.jpg',
  },
  {
    title: 'Power BI Dashboards — FIFA',
    blurb:
      'Performance-tracking dashboards revealing KPI gaps and driving data-backed business and risk decisions.',
    imageSrc: '/images/PowerBIworldcup.jpg',
  },
  {
    title: 'Excel Analytics — Inventory',
    blurb:
      'Automated reports analyzing revenue and inventory trends to guide smarter sales and stock strategies.',
    imageSrc: '/images/Excel1.jpg',
  },
  {
    title: 'Excel Analytics — Sales',
    blurb:
      'Automated reports analyzing revenue and inventory trends to guide smarter sales and stock strategies.',
    imageSrc: '/images/Excel2.jpg',
  },
];

// ---------- HELPERS ----------
function clamp(n: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, n));
}
function mapCursorToHueSat(x01: number, y01: number) {
  const hue = Math.round(180 + clamp(x01) * 150); // teal→magenta
  const sat = 65 + Math.round(clamp(y01) * 15);
  return { hue, sat };
}
function computeTilt(mx01: number, my01: number) {
  const mx = clamp(mx01),
    my = clamp(my01);
  return { rx: (0.5 - my) * 12, ry: (mx - 0.5) * 16, tx: (mx - 0.5) * 24, ty: (my - 0.5) * 24 } as const;
}

// ---------- SCROLL / STAGGER ----------
function ScrollFade({
  children,
  from = 0.15,
  to = 0.85,
  y = 24,
}: {
  children: React.ReactNode;
  from?: number;
  to?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${Math.round((1 - from) * 100)}%`, `start ${Math.round((1 - to) * 100)}%`],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [y, 0]);
  const o = useSpring(opacity, { stiffness: 200, damping: 30, mass: 0.5 });
  const ty = useSpring(translateY, { stiffness: 200, damping: 30, mass: 0.6 });
  return (
    <motion.div ref={ref} style={{ opacity: o, y: ty, willChange: 'transform, opacity' }}>
      {children}
    </motion.div>
  );
}
const childVariants = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } } as const;
function StaggerFade({
  children,
  delay = 0,
  amount = 0.18,
}: {
  children: React.ReactNode;
  delay?: number;
  amount?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, margin: '-15%' }}
      variants={{ show: { transition: { staggerChildren: amount, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

// ---------- PAGE ----------
export default function PortfolioHome() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cursor, setCursor] = useState({ x: 0.5, y: 0.5 });
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReduced) return;
    const onMove = (e: MouseEvent) =>
      setCursor({ x: clamp(e.clientX / window.innerWidth), y: clamp(e.clientY / window.innerHeight) });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReduced]);

  const globalBgStyle = useMemo<React.CSSProperties>(() => {
    const px = Math.round(cursor.x * 100);
    const py = Math.round(cursor.y * 100);
    const { hue, sat } = mapCursorToHueSat(cursor.x, cursor.y);
    return {
      background: `radial-gradient(1200px circle at ${px}% ${py}%, hsla(${hue}, ${sat}%, 55%, 0.3), transparent 60%), radial-gradient(800px circle at ${px}% ${py}%, hsla(${
        hue + 30
      }, ${sat}%, 50%, 0.18), transparent 50%)`,
      filter: 'saturate(1.2)',
    };
  }, [cursor]);

  return (
    <div className="min-h-screen w-full bg-black text-white font-sans relative">
      {/* hide native scrollbars for horizontal carousels */}
      <style>{`
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>

      {/* global color wash */}
      <div className="fixed inset-0 z-0 pointer-events-none" style={prefersReduced ? undefined : globalBgStyle} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
          <a href="#home" className="text-xl font-semibold font-display tracking-tight">
            {YOUR_NAME}
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {['Work', 'Skills', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white/80 transition">
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/30 hover:bg-white/10 px-5 py-2 text-sm transition md:text-base"
          >
            Get in touch
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate min-h-[100svh] flex flex-col justify-center items-center text-center px-6">
        {/* BG video */}
        <div className="absolute inset-0 -z-20">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src={HERO_VIDEO_SRC}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Tilt video card behind text */}
        <div className="absolute inset-x-0 top-28 md:top-24 -z-10 px-6 flex justify-center pointer-events-none">
          <div className="w-full max-w-[720px] md:max-w-[900px]">
            <VideoTiltCard videoSrc={CARD_VIDEO_SRC} title="" subtitle="" />
          </div>
        </div>

        {/* Text */}
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
          >
            <StaggerFade amount={0.22}>
              <motion.span variants={childVariants} className="block">
                {YOUR_NAME}
              </motion.span>
              <motion.span variants={childVariants} className="block text-white/70">
                {TAGLINE}
              </motion.span>
            </StaggerFade>
          </motion.h1>

          <StaggerFade amount={0.22}>
            <motion.p variants={childVariants} className="mt-5 text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">
              A data-minded front-end developer and analyst, crafting intelligent digital products that balance
              function, form, and insight.
            </motion.p>
          </StaggerFade>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#work"
              className="rounded-full bg-white text-black px-6 py-3 text-sm sm:text-base font-medium hover:opacity-90 transition"
            >
              {CTA_PRIMARY}
            </a>
            <a
              href="#contact"
              className="rounded-full ring-1 ring-white/40 px-6 py-3 text-sm sm:text-base font-medium hover:bg-white/10 transition"
            >
              {CTA_SECONDARY}
            </a>
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeader
            eyebrow="Selected work"
            title="Experience highlights"
            subtitle="Dashboards and analytics that drive smart decisions."
          />
          <ScrollFade y={24}>
            <div className="mt-10">
              <CarouselRow title="Projects" items={PROJECTS} />
            </div>
          </ScrollFade>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative py-24 border-t border-white/10 bg-black/60">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-7xl px-6 text-center"
        >
          <SectionHeader
            eyebrow="Core skills"
            title="Technical Expertise"
            subtitle="Tools and technologies that power my analysis and development."
          />
          <StaggerFade amount={0.14}>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 text-white/80">
              <motion.div variants={childVariants} className="p-6 bg-white/5 rounded-2xl ring-1 ring-white/10 hover:ring-white/30 transition">
                <h3 className="text-lg font-semibold mb-2">Tableau</h3>
                <p>Interactive dashboards visualizing workforce and media KPIs.</p>
              </motion.div>
              <motion.div variants={childVariants} className="p-6 bg-white/5 rounded-2xl ring-1 ring-white/10 hover:ring-white/30 transition">
                <h3 className="text-lg font-semibold mb-2">Power BI</h3>
                <p>Performance-tracking dashboards and KPI-driven decisions.</p>
              </motion.div>
              <motion.div variants={childVariants} className="p-6 bg-white/5 rounded-2xl ring-1 ring-white/10 hover:ring-white/30 transition">
                <h3 className="text-lg font-semibold mb-2">Excel</h3>
                <p>Automated sales and inventory reports for smarter business insights.</p>
              </motion.div>
              <motion.div variants={childVariants} className="p-6 bg-white/5 rounded-2xl ring-1 ring-white/10 hover:ring-white/30 transition">
                <h3 className="text-lg font-semibold mb-2">Front-End Development</h3>
                <p>Creating interactive, data-driven UI with React and TailwindCSS.</p>
              </motion.div>
            </div>
          </StaggerFade>
        </motion.div>
      </section>

      {/* About */}
      <section id="about" className="relative py-24 border-t border-white/10 bg-black/70">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-5xl px-6 text-center"
        >
          <SectionHeader
            eyebrow="About me"
            title="A balance of logic and design"
            subtitle="The story behind my work and what drives my problem-solving approach."
          />
          <p className="mt-6 text-white/80 text-lg leading-relaxed max-w-3xl mx-auto">
            I’m Priyatharshini C — a data-minded front-end developer and analyst who thrives on transforming raw
            numbers into meaningful visual insights. My passion lies in crafting intelligent digital products that
            seamlessly merge form, function, and storytelling.
          </p>
        </motion.div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative py-24 border-t border-white/10 bg-black/80">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-4xl px-6 text-center"
        >
          <SectionHeader
            eyebrow="Get in touch"
            title="Let’s collaborate"
            subtitle="Open to opportunities, collaborations, and data-driven innovation."
          />
          <div className="mt-10 flex flex-col items-center gap-4 text-white/80">
            <a href="mailto:priyatharshini292005@gmail.com" className="text-lg font-medium hover:text-white transition">
              priyatharshini292005@gmail.com
            </a>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/in/priyatharshinic/" target="_blank" rel="noreferrer" className="hover:text-white transition">
                LinkedIn
              </a>
              <a href="https://github.com/Priyatharshini29" target="_blank" rel="noreferrer" className="hover:text-white transition">
                GitHub
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-black/70 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-white/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} {YOUR_NAME}. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="mailto:priyatharshini292005@gmail.com" className="hover:text-white">Email</a>
            <a href="https://www.linkedin.com/in/priyatharshinic/" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a>
            <a href="https://github.com/Priyatharshini29" target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---------- SUB-COMPONENTS ----------
function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <ScrollFade y={18}>
        <p className="text-xs uppercase tracking-[0.2em] text-white/50">{eyebrow}</p>
      </ScrollFade>
      <ScrollFade y={22}>
        <h2 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-display font-semibold tracking-tight">{title}</h2>
      </ScrollFade>
      <ScrollFade y={22}>
        <p className="mt-3 text-white/70 max-w-2xl mx-auto">{subtitle}</p>
      </ScrollFade>
    </div>
  );
}

function CarouselRow({ title, items }: { title: string; items: Project[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const scrollByDir = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const amt = Math.round(el.clientWidth * 0.9);
    el.scrollBy({ left: amt * dir, behavior: 'smooth' });
  };
  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="hidden sm:flex gap-2">
          <button onClick={() => scrollByDir(-1)} className="rounded-full ring-1 ring-white/20 px-3 py-2 hover:bg-white/10">
            ‹
          </button>
          <button onClick={() => scrollByDir(1)} className="rounded-full ring-1 ring-white/20 px-3 py-2 hover:bg-white/10">
            ›
          </button>
        </div>
      </div>
      <div ref={ref} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar">
        {items.map((it, idx) => (
          <div key={idx} className="snap-start shrink-0 w-[280px] sm:w-[360px]">
            <CaseCard index={idx + 1} title={it.title} blurb={it.blurb} imageSrc={it.imageSrc} />
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseCard({ index, title, blurb, imageSrc }: { index: number; title: string; blurb: string; imageSrc: string }) {
  return (
    <motion.a
      href="#"
      className="group relative overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 hover:ring-white/30 shadow-lg transition block"
      variants={childVariants}
      whileHover={{ y: -6 }}
    >
      <motion.div variants={childVariants} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <img src={imageSrc} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </motion.div>
      <div className="absolute inset-0 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-[10px] ring-1 ring-white/15">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Case {index}
          </span>
          <span className="opacity-0 group-hover:opacity-100 transition">→</span>
        </div>
        <div>
          <h3 className="text-lg font-medium">{title}</h3>
          <p className="text-white/70 text-sm">{blurb}</p>
        </div>
      </div>
    </motion.a>
  );
}

function VideoTiltCard({ videoSrc, title, subtitle }: { videoSrc: string; title: string; subtitle?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });
  const prefersReduced =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mx = clamp((e.clientX - r.left) / r.width);
      const my = clamp((e.clientY - r.top) / r.height);
      setTilt(computeTilt(mx, my));
    };
    if (!prefersReduced) window.addEventListener('pointermove', onMove);
    return () => {
      if (!prefersReduced) window.removeEventListener('pointermove', onMove);
    };
  }, [prefersReduced]);

  return (
    <div ref={ref} className="select-none pointer-events-none">
      <motion.div
        style={{ transformStyle: 'preserve-3d' as const }}
        animate={prefersReduced ? { rotateX: 0, rotateY: 0, x: 0, y: 0 } : { rotateX: tilt.rx, rotateY: tilt.ry, x: tilt.tx, y: tilt.ty }}
        transition={{ type: 'spring', stiffness: 120, damping: 14, mass: 0.7 }}
        className="w-full rounded-3xl overflow-hidden ring-1 ring-white/20 bg-black/40 backdrop-blur shadow-2xl"
      >
        <div className="relative">
          <video src={videoSrc} autoPlay muted loop playsInline className="block w-full aspect-[16/9] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="text-sm text-white/80">{subtitle}</div>
            <div className="text-lg font-semibold">{title}</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}