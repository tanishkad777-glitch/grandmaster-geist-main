import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroKing from "@/assets/hero-king.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";

import { Reveal } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "321 Chess Academy — Master The Game Before The First Move" },
      {
        name: "description",
        content:
          "Premium chess coaching in Satara from a FIDE-rated, Senior National Arbiter. Personal, group, online & tournament training for ages 5+.",
      },
      { property: "og:title", content: "321 Chess Academy — Future Champions" },
      {
        property: "og:description",
        content:
          "Cinematic chess training experience. 12+ years coaching, FIDE rated, Senior National Arbiter.",
      },
    ],
  }),
  component: Home,
});

/* ---------------- Cursor glow ---------------- */
function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x - 250}px, ${y - 250}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[500px] w-[500px] rounded-full opacity-60 mix-blend-screen blur-3xl"
      style={{
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--primary) 60%, transparent) 0%, transparent 60%)",
      }}
    />
  );
}

/* ---------------- Loader ---------------- */
function LoadingScreen({ done }: { done: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-700 ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-primary border-r-primary/40" />
          <div className="absolute inset-2 flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-[color:var(--glow)] text-primary-foreground font-display font-bold">
            321
          </div>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.4em] text-muted-foreground">
          Initializing Board
        </p>
      </div>
    </div>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      el.style.setProperty("--py", `${y * 0.3}px`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen overflow-hidden pt-32"
      style={{ background: "var(--gradient-hero)" }}
    >
      {/* Animated grid floor */}
      <div className="absolute inset-x-0 bottom-0 h-[60%] chess-grid opacity-50 [mask-image:linear-gradient(to_top,black,transparent)]" />

      {/* Floating particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-primary/60 blur-[1px]"
          style={{
            width: `${2 + (i % 4)}px`,
            height: `${2 + (i % 4)}px`,
            left: `${(i * 53) % 100}%`,
            top: `${(i * 37) % 100}%`,
            animation: `float ${4 + (i % 5)}s ease-in-out ${i * 0.3}s infinite`,
            opacity: 0.4 + (i % 3) * 0.2,
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-24 pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-20">
        <div className="lg:col-span-7">
          <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 glass px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-[glow-pulse_2s_ease-in-out_infinite]" />
            FIDE Rated · Senior National Arbiter
          </Reveal>

          <Reveal delay={120}>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[0.95] tracking-tight">
              <span className="text-shine">Master The Game</span>
              <br />
              <span className="text-foreground/80">Before The First </span>
              <span className="italic font-light text-primary">Move.</span>
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Professional chess coaching forged for future champions. From
              first principles at age 5 to international tournament arenas —
              built on 12+ years of FIDE-rated mastery.
            </p>
          </Reveal>

          <Reveal delay={360}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground btn-magnetic glow-ring"
              >
                Join Academy
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full glass px-7 py-4 text-sm font-medium text-foreground btn-magnetic hover:border-primary/40"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative h-2 w-2 rounded-full bg-primary" />
                </span>
                Book Free Demo
              </a>
            </div>
          </Reveal>

          <Reveal delay={480}>
            <div className="mt-14 grid grid-cols-3 gap-6 max-w-md">
              {[
                { n: "12+", l: "Years" },
                { n: "1K+", l: "Students" },
                { n: "500+", l: "Players" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-2xl font-bold text-primary">{s.n}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <div
            className="relative aspect-square w-full"
            style={{ transform: "translateY(calc(var(--py, 0px) * -0.3))" }}
          >
            {/* Glow rings */}
            <div className="absolute inset-0 -z-10 rounded-full bg-primary/20 blur-3xl animate-[glow-pulse_4s_ease-in-out_infinite]" />
            <div className="absolute inset-8 -z-10 rounded-full border border-primary/20 animate-spin-slow" />
            <div className="absolute inset-16 -z-10 rounded-full border border-primary/10 animate-spin-slow [animation-direction:reverse]" />

            <div className="relative h-full w-full overflow-hidden rounded-3xl glass-strong glow-ring">
              <img
                src={heroKing}
                alt="Cinematic 3D chess king with electric blue glow"
                width={1536}
                height={1536}
                className="h-full w-full object-cover animate-[float_8s_ease-in-out_infinite]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  // session_001
                </div>
                <div className="rounded-full glass px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-primary">
                  ● Live
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative border-y border-white/5 bg-background/50 backdrop-blur">
        <div className="flex overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex shrink-0 animate-[marquee_30s_linear_infinite] gap-12 pr-12 font-display text-lg uppercase tracking-[0.3em] text-muted-foreground">
            {Array.from({ length: 2 }).flatMap((_, k) =>
              ["FIDE Rated", "✦", "Senior Arbiter", "✦", "12+ Years", "✦", "Personal · Group · Online", "✦", "Tournament Ready", "✦"].map(
                (t, i) => (
                  <span key={`${k}-${i}`} className="whitespace-nowrap">
                    {t}
                  </span>
                )
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
                / 01 — Identity
              </div>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Where strategy meets <span className="text-gradient italic font-light">obsession.</span>
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                321 Chess Academy is more than coaching — it&apos;s a discipline.
                Built on more than a decade of FIDE-rated international play and
                Senior National Arbiter authority, every session is engineered
                to sharpen instinct, deepen calculation, and forge tournament
                temperament.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Ages 5+", "FIDE Rating", "Senior Arbiter", "12+ Years"].map((t) => (
                  <span
                    key={t}
                    className="rounded-full glass px-4 py-1.5 text-xs uppercase tracking-widest text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { k: "Pedigree", v: "FIDE-rated mastery built across international tournament play." },
                { k: "Authority", v: "Senior National Arbiter — sanctioned by the highest standards." },
                { k: "Method", v: "Modern AI-era training fused with classical principles." },
                { k: "Reach", v: "Personal, group, online — delivered with the same discipline." },
              ].map((c, i) => (
                <Reveal key={c.k} delay={i * 100}>
                  <div className="group relative h-full rounded-2xl glass neon-border p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-glow)]">
                    <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
                      0{i + 1}
                    </div>
                    <div className="mt-3 font-display text-xl font-semibold">
                      {c.k}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {c.v}
                    </p>
                    <div className="absolute right-5 top-5 h-2 w-2 rounded-full bg-primary opacity-0 transition group-hover:opacity-100 animate-[glow-pulse_2s_ease-in-out_infinite]" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
const SERVICES = [
  { t: "Personal Coaching", d: "1-on-1 elite training calibrated to your level, goals, and tournament calendar.", i: "♔" },
  { t: "Group Coaching", d: "Small intensive cohorts — competition, peer learning, and structured progression.", i: "♕" },
  { t: "Online Coaching", d: "Cinematic remote sessions with tactical drills, game review, and live analysis.", i: "♘" },
  { t: "Tournament Organizing", d: "Professionally arbitrated events from local opens to rated competitions.", i: "♖" },
  { t: "School & College Programs", d: "Curriculum-grade chess training built into institutional programs.", i: "♗" },
  { t: "Arbiter Services", d: "Senior National Arbiter on-call for federation-grade tournament officiating.", i: "♙" },
  { t: "Chess Accessories", d: "Tournament-grade boards, pieces, and clocks — built for serious play.", i: "✦" },
];

function Services() {
  return (
    <section id="services" className="relative py-28 sm:py-36">
      <div className="absolute inset-0 chess-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              / 02 — Arsenal
            </div>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Every move, <span className="text-gradient italic font-light">engineered.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-md text-muted-foreground">
              A complete training arsenal — from the first principle for a five
              year old to federation-grade arbiter authority.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <article className="group relative h-full overflow-hidden rounded-2xl glass neon-border p-7 transition-all duration-500 hover:-translate-y-2">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-transparent text-3xl text-primary transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  {s.i}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{s.t}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {s.d}
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary opacity-60 transition-opacity group-hover:opacity-100">
                  Learn more
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={SERVICES.length * 80}>
            <a
              href="#contact"
              className="group relative flex h-full min-h-[220px] flex-col items-start justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[color:var(--glow)] p-7 text-primary-foreground transition-all duration-500 hover:-translate-y-2 glow-ring"
            >
              <div className="font-mono text-xs uppercase tracking-[0.3em] opacity-80">
                Custom Program
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold leading-tight">
                  Build your own training arc.
                </h3>
                <div className="mt-4 flex items-center gap-2 text-sm font-medium">
                  Talk to a coach
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Why Us ---------------- */
const WHY = [
  { t: "Strategic Mastery", d: "Tactical patterns drilled until they fire on instinct.", i: "◎" },
  { t: "Tournament Tempering", d: "Pressure-tested preparation for rated arenas.", i: "▲" },
  { t: "Modern Methods", d: "Engine analysis, opening prep, endgame studies.", i: "✦" },
  { t: "Online + Offline", d: "Same intensity, anywhere on the board.", i: "◈" },
  { t: "Rated Mentorship", d: "Coached by an internationally rated FIDE player.", i: "♔" },
  { t: "Lifetime Game", d: "Designed for ages 5 to any age — no ceiling.", i: "∞" },
];

function WhyUs() {
  return (
    <section id="why" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            / 03 — Edge
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Six reasons coaches <span className="text-gradient italic font-light">don&apos;t replicate.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => (
            <Reveal key={w.t} delay={i * 60}>
              <div className="group relative h-full bg-background p-8 transition-colors hover:bg-card">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-2xl text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground group-hover:rotate-6">
                    {w.i}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">{w.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{w.d}</p>
                <div className="absolute inset-x-8 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-primary to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
function Stats() {
  const stats = [
    { n: 12, s: "+", l: "Years of Mastery" },
    { n: 1000, s: "+", l: "Students Trained" },
    { n: 500, s: "+", l: "Tournament Players" },
    { n: 100, s: "%", l: "FIDE-Grade Coaching" },
  ];
  return (
    <section id="stats" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl glass-strong p-10 sm:p-16">
          <div className="absolute inset-0 chess-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-primary/30 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
                / 04 — Telemetry
              </div>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Numbers that <span className="text-gradient italic font-light">don&apos;t bluff.</span>
              </h2>
              <p className="mt-5 text-muted-foreground">
                Real outcomes, real students, real tournament boards. The
                receipts of a decade of disciplined coaching.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 gap-px lg:col-span-7 rounded-2xl overflow-hidden bg-white/5">
              {stats.map((s, i) => (
                <Reveal key={s.l} delay={i * 100}>
                  <div className="bg-background/80 p-6 sm:p-8">
                    <div className="font-display text-5xl font-bold sm:text-6xl text-shine">
                      <Counter to={s.n} suffix={s.s} />
                    </div>
                    <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                      {s.l}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
const TESTIMONIALS = [
  { n: "Aarav S.", r: "Parent · Satara", q: "My son walked in shy. Six months later he was holding his nerve in rated tournaments. The coaching is on another level." },
  { n: "Priya M.", r: "Student · 14", q: "Every session feels like decoding a different layer of the game. I stopped playing moves and started playing plans." },
  { n: "Rohan K.", r: "Tournament Player", q: "FIDE-grade preparation. Opening prep, endgame studies, the works. My rating climbed within months." },
  { n: "Mrs. Deshmukh", r: "School Principal", q: "Our chess program transformed. Discipline, focus, and competitive results all improved." },
];

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(id);
  }, []);
  return (
    <section className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            / 05 — Voices
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
            What our players <span className="text-gradient italic font-light">say.</span>
          </h2>
        </Reveal>

        <div className="relative mt-16 min-h-[280px]">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.n}
              className={`absolute inset-0 transition-all duration-700 ${
                i === idx ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-6"
              }`}
            >
              <div className="rounded-3xl glass-strong p-8 sm:p-12 text-center">
                <div className="text-5xl font-display text-primary/40 leading-none">"</div>
                <blockquote className="mt-2 font-display text-xl sm:text-2xl leading-relaxed text-foreground/90">
                  {t.q}
                </blockquote>
                <div className="mt-8 flex items-center justify-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[color:var(--glow)] font-display font-bold text-primary-foreground glow-ring">
                    {t.n.charAt(0)}
                  </div>
                  <div className="text-left">
                    <div className="font-display text-sm font-semibold">{t.n}</div>
                    <div className="text-xs text-muted-foreground">{t.r}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Testimonial ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? "w-10 bg-primary" : "w-4 bg-white/15 hover:bg-white/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
const GALLERY = [
  { src: gallery1, span: "row-span-2", alt: "Students focused at chess board" },
  { src: gallery2, span: "", alt: "Marble chess pieces close up" },
  { src: gallery3, span: "col-span-2", alt: "Chess tournament hall" },
  { src: gallery4, span: "row-span-2", alt: "Young player concentrating" },
  { src: gallery5, span: "", alt: "Trophy with chess pieces" },
  { src: gallery6, span: "col-span-2", alt: "Coach teaching student" },
];

function Gallery() {
  return (
    <section id="gallery" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              / 06 — Frames
            </div>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Inside the <span className="text-gradient italic font-light">arena.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="max-w-sm text-muted-foreground">
              Tournaments. Sessions. Wins. Moments captured between the moves.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {GALLERY.map((g, i) => (
            <Reveal
              key={i}
              delay={i * 70}
              className={`group relative overflow-hidden rounded-2xl ${g.span}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>FRAME · 0{i + 1}</span>
                <span className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  ●
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
/* ---------------- Chess Analysis Arena ---------------- */
function ChessAnalysis() {
  return (
    <section id="analysis" className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 chess-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
            / 07 — Training Lab
          </div>

          <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Think deeper. <span className="text-gradient italic font-light">Play smarter.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
            Analyse your games, explore positions, discover mistakes, and
            sharpen your strategic thinking with the Lichess analysis board.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-12 overflow-hidden rounded-3xl glass-strong neon-border p-7 sm:p-12">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs uppercase tracking-widest text-primary">
                  ♟ Interactive Chess Analysis
                </div>

                <h3 className="mt-6 font-display text-3xl font-bold">
                  Your personal analysis board.
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Replay your games, experiment with different moves,
                  analyse positions, and improve your understanding of chess
                  — one move at a time.
                </p>

                <a
                  href="https://lichess.org/analysis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground glow-ring transition-transform hover:-translate-y-1"
                >
                  Open Analysis Board
                  <span className="transition-transform group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6 sm:p-8">
                <div className="grid grid-cols-8 overflow-hidden rounded-xl border border-white/10">
                  {Array.from({ length: 64 }).map((_, i) => {
                    const row = Math.floor(i / 8);
                    const col = i % 8;
                    const light = (row + col) % 2 === 0;

                    return (
                      <div
                        key={i}
                        className={`aspect-square ${
                          light
                            ? "bg-[#e8d5b5]"
                            : "bg-[#8b6346]"
                        }`}
                      />
                    );
                  })}
                </div>

                <div className="mt-5 text-center font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Analyse · Learn · Improve
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function FloatingInput({
  id,
  label,
  type = "text",
  textarea,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
}) {
  const [val, setVal] = useState("");
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Tag
        id={id}
        name={id}
        type={type}
        rows={textarea ? 4 : undefined}
        value={val}
        onChange={(e) => setVal((e.target as HTMLInputElement).value)}
        placeholder=" "
        className="peer w-full rounded-xl glass border border-white/10 bg-transparent px-4 pt-6 pb-2 text-sm text-foreground outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/30 resize-none"
      />
      <label
        htmlFor={id}
        className={`pointer-events-none absolute left-4 text-xs uppercase tracking-widest text-muted-foreground transition-all ${
          val ? "top-2 text-[10px] text-primary" : "top-4 text-xs"
        } peer-focus:top-2 peer-focus:text-[10px] peer-focus:text-primary`}
      >
        {label}
      </label>
    </div>
  );
}

const HOURS = [
  { d: "Saturday", t: "9:00 AM – 8:30 PM" },
  { d: "Sunday", t: "9:00 AM – 8:30 PM" },
  { d: "Mon – Fri", t: "11:30 AM – 8:00 PM" },
];

function Contact() {
  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              / 07 — Connect
            </div>
            <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
              Ready for your <span className="text-gradient italic font-light">first move?</span>
            </h2>
            <p className="mt-5 text-muted-foreground">
              Visit the academy in Satara, call directly, or drop a message —
              every champion started with a single step.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href="tel:08087030053"
                className="group flex items-center gap-4 rounded-2xl glass p-5 transition hover:border-primary/40 hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-xl">
                  ☏
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Call</div>
                  <div className="font-display text-lg font-semibold">+91 80870 30053</div>
                </div>
                <span className="ml-auto text-primary transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="https://wa.me/918087030053"
                target="_blank"
                rel="noopener"
                className="group flex items-center gap-4 rounded-2xl glass p-5 transition hover:border-primary/40 hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary text-xl">
                  ✉
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">WhatsApp</div>
                  <div className="font-display text-lg font-semibold">Quick Connect</div>
                </div>
                <span className="ml-auto text-primary transition-transform group-hover:translate-x-1">→</span>
              </a>

              <div className="rounded-2xl glass p-5">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Visit</div>
                <div className="mt-1 font-display text-base font-medium leading-relaxed">
                  Khalcha Rasta, Sadashiv Peth, Budhwar Peth, Malhar Peth, Satara, Maharashtra 415002
                </div>
              </div>

              <div className="rounded-2xl glass p-5">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Hours</div>
                <ul className="space-y-2 text-sm">
                  {HOURS.map((h) => (
                    <li key={h.d} className="flex items-center justify-between">
                      <span className="text-muted-foreground">{h.d}</span>
                      <span className="font-mono text-foreground">{h.t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                  e.preventDefault();

                  const form = e.currentTarget;
                  const data = new FormData(form);

                  const name = data.get("name") || "";
                  const age = data.get("age") || "";
                  const phone = data.get("phone") || "";
                  const email = data.get("email") || "";
                  const msg = data.get("msg") || "";

                  const message = `Hello 321 Chess Academy! I want to book a free demo.

                Name: ${name}
                Player Age: ${age}
                Phone: ${phone}
                Email: ${email}
                Goals/Message: ${msg}`;

                  window.open(
                    `https://wa.me/918087030053?text=${encodeURIComponent(message)}`,
                    "_blank"
                  );
                }}
              className="rounded-3xl glass-strong p-7 sm:p-10 neon-border"
            >
              <h3 className="font-display text-2xl font-semibold">Book your free demo</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us a little about the player. We&apos;ll handle the rest.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <FloatingInput id="name" label="Full Name" />
                <FloatingInput id="age" label="Player Age" />
                <FloatingInput id="phone" label="Phone" type="tel" />
                <FloatingInput id="email" label="Email" type="email" />
              </div>
              <div className="mt-4">
                <FloatingInput id="msg" label="Goals / Message" textarea />
              </div>

              <button
                type="submit"
                className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground btn-magnetic glow-ring sm:w-auto"
              >
                Reserve My Slot
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </form>

            <div className="mt-6 overflow-hidden rounded-3xl glass border border-white/10 h-[280px]">
              <iframe
                title="321 Chess Academy location"
                src="https://www.google.com/maps?q=Sadashiv+Peth+Satara+Maharashtra+415002&output=embed"
                className="h-full w-full grayscale contrast-125 invert opacity-80"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */
function Home() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LoadingScreen done={loaded} />
      <CursorGlow />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        
        <WhyUs />
        <Stats />
        <Testimonials />
        <Gallery />
        <ChessAnalysis />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
