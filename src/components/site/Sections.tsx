import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, useScroll, AnimatePresence } from "framer-motion";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Linkedin, Mail, MapPin, Phone, Quote } from "lucide-react";
import logo from "@/assets/codeilo-logo.svg";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { projects, partners, testimonials } from "./data";

const reveal = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } } };

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-primary-glow">{children}</p>;
}

export function ScrollProgress() {
  const hydrated = useHydrated();
  const motionPreference = useReducedMotion();
  const reduce = hydrated && motionPreference;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  if (reduce) return null;
  return <motion.div aria-hidden="true" style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gradient-brand" />;
}

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top"><img src={logo} alt="Codeilo" className="h-6 w-auto" /></a>
        <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
          {[["Capabilities", "#capabilities"], ["Approach", "#approach"], ["Work", "#work"], ["Clients", "#clients"], ["Testimonials", "#testimonials"]].map(([l, h]) => (
            <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <a href="#contact" className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary-glow">Let's Talk</a>
      </div>
    </header>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const hydrated = useHydrated();
  const motionPreference = useReducedMotion();
  const reduce = hydrated && motionPreference;
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 }), sy = useSpring(my, { stiffness: 50, damping: 20 });
  const ox = useTransform(sx, (v) => v * 110), oy = useTransform(sy, (v) => v * 85);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - bounds.left) / bounds.width - 0.5);
    my.set((e.clientY - bounds.top) / bounds.height - 0.5);
  };
  const resetPointer = () => { mx.set(0); my.set(0); };
  const words = "We Build What Moves Business Forward.".split(" ");
  return (
    <section ref={heroRef} id="top" onMouseMove={onMove} onMouseLeave={resetPointer} className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-24">
      <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <motion.div aria-hidden="true" style={{ x: reduce ? 0 : ox, y: reduce ? 0 : oy }} className="pointer-events-none absolute right-[-10%] top-[10%] h-[40rem] w-[40rem] rounded-full bg-primary/40 blur-[120px]" />
      <motion.div aria-hidden="true" style={{ x: reduce ? 0 : oy, y: reduce ? 0 : ox }} className="pointer-events-none absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-secondary/25 blur-[120px]" />
      <motion.div aria-hidden="true" data-testid="hero-interactive-background" style={{ x: reduce ? 0 : ox, y: reduce ? 0 : oy }} className="hero-orbits pointer-events-none absolute -right-[30%] top-[5%] h-[90%] w-[120%] text-primary-glow opacity-50 md:-right-[12%] md:w-[75%]">
        <svg viewBox="0 0 900 900" className="h-full w-full overflow-visible" fill="none">
          <defs>
            <linearGradient id="hero-orbit-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="var(--primary-glow)" stopOpacity="0.05" />
              <stop offset="0.5" stopColor="var(--primary-glow)" stopOpacity="0.9" />
              <stop offset="1" stopColor="var(--secondary)" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <g className="hero-orbit-spin">
            {[0, 30, 60, 90, 120, 150].map((angle) => (
              <ellipse key={angle} cx="450" cy="450" rx="350" ry="125" transform={`rotate(${angle} 450 450)`} stroke="url(#hero-orbit-gradient)" strokeWidth="1.5" />
            ))}
            <circle cx="800" cy="450" r="5" fill="currentColor" />
            <circle cx="450" cy="100" r="4" fill="currentColor" />
            <circle cx="180" cy="620" r="3" fill="currentColor" />
          </g>
          <g className="hero-orbit-counter">
            <circle cx="450" cy="450" r="390" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 18" />
            <circle cx="450" cy="60" r="6" fill="currentColor" />
            <circle cx="60" cy="450" r="3" fill="currentColor" />
          </g>
        </svg>
      </motion.div>
      <motion.div style={{ y: reduce ? 0 : heroY, opacity: reduce ? 1 : heroOpacity }} className="relative mx-auto w-full max-w-7xl px-6">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 inline-flex rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs text-muted-foreground">
          15 Years of Building Digital Possibilities
        </motion.p>
        <h1 className="max-w-5xl font-display text-5xl font-semibold leading-[1.02] tracking-tight md:text-8xl">
          {words.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pr-[0.25em] align-bottom">
              <motion.span initial={reduce ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.1 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className={`inline-block ${i >= 3 ? "text-gradient" : ""}`}>{w}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="mt-8 max-w-xl text-lg text-muted-foreground">
          From powerful digital platforms to intelligent AI solutions, we help businesses turn ambitious ideas into extraordinary digital experiences.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-10 flex flex-wrap gap-4">
          <a href="#contact" className="rounded-full bg-gradient-brand px-7 py-3.5 font-medium text-primary-foreground shadow-[0_0_40px_-5px_var(--primary)] transition hover:scale-105">Let's Build Something</a>
          <a href="#capabilities" className="rounded-full border border-border px-7 py-3.5 font-medium transition hover:bg-card">Explore Our Capabilities</a>
        </motion.div>
      </motion.div>
    </section>
  );
}

const caps = [
  { n: "01", t: "Digital Engineering", s: "We transform ideas into powerful digital products.", i: ["Corporate websites", "E-commerce platforms", "Custom web applications", "Enterprise & SaaS platforms", "API integrations"] },
  { n: "02", t: "Mobile Experiences", s: "Applications that connect people, businesses and possibilities.", i: ["iOS applications", "Android applications", "Cross-platform development", "Customer-facing apps"] },
  { n: "03", t: "Growth & Digital Marketing", s: "Technology gets you online. Strategy gets you growing.", i: ["SEO & Technical SEO", "Conversion optimization", "Lead generation", "Performance marketing"] },
  { n: "04", t: "AI & Intelligent Automation", s: "Make your business smarter, faster and more efficient.", i: ["AI chatbots & assistants", "Business process automation", "Document processing", "Custom AI solutions"] },
];

export function Capabilities() {
  const [open, setOpen] = useState(0);
  return (
    <section id="capabilities" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="mb-16 font-display text-4xl font-semibold md:text-6xl">One Partner. <span className="text-gradient">Infinite Possibilities.</span></h2>
      </Reveal>
      <div className="divide-y divide-border border-y border-border">
        {caps.map((c, idx) => (
          <Reveal key={c.n} delay={idx * 0.06}>
          <button onClick={() => setOpen(idx)} onMouseEnter={() => setOpen(idx)} className="group block w-full py-8 text-left">
            <div className="flex items-baseline gap-6">
              <span className="font-display text-sm text-primary-glow">{c.n}</span>
              <span className={`font-display text-3xl font-medium transition-all md:text-5xl ${open === idx ? "translate-x-4 text-foreground" : "text-muted-foreground"}`}>{c.t}</span>
            </div>
            <AnimatePresence initial={false}>
              {open === idx && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="grid gap-6 pl-14 pt-6 md:grid-cols-2">
                    <p className="text-lg text-muted-foreground">{c.s}</p>
                    <ul className="flex flex-wrap gap-2">{c.i.map((x) => <li key={x} className="rounded-full border border-border bg-card px-3 py-1 text-sm">{x}</li>)}</ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const reduce = useReducedMotion();
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const wide = i === 0;
  return (
    <motion.article variants={reveal} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-100px" }} className={wide ? "md:col-span-2" : ""}>
      <motion.div onMouseMove={onMove} onMouseLeave={() => { rx.set(0); ry.set(0); }} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }} className="spotlight group relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-40px_var(--primary)]">
        <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Preview ${p.name} website (opens in a new tab)`} className="block aspect-video overflow-hidden border-b border-border">
          <img src={p.image} alt={`${p.name} homepage preview`} loading="lazy" width={1366} height={768} className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105" />
        </a>
        <div className="p-6 md:p-10">
          <div className="mb-3 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-primary px-3 py-1 text-primary-foreground">{p.industry}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold md:text-4xl">{p.name}</h3>
          <p className="mt-2 max-w-xl text-muted-foreground">{p.description}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{p.domain}</p>
            <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name} website (opens in a new tab)`} className="inline-flex items-center gap-1 text-sm font-medium text-primary-glow">Visit website <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <Eyebrow>Selected Work</Eyebrow>
        <h2 className="mb-16 font-display text-4xl font-semibold md:text-6xl">Made to Make an <span className="text-gradient">Impact.</span></h2>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2">{projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}</div>
    </section>
  );
}

const steps = [
  { n: "01", t: "Discover", d: "We learn your business, audience and goals before writing a line of code." },
  { n: "02", t: "Design", d: "Clear journeys and interfaces shaped around how your customers think." },
  { n: "03", t: "Build", d: "Robust engineering across web, mobile and AI, tested at every step." },
  { n: "04", t: "Grow", d: "Launch, measure and keep improving with SEO, marketing and support." },
];

export function Approach() {
  return (
    <section id="approach" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <Eyebrow>Our Approach</Eyebrow>
        <h2 className="mb-16 max-w-3xl font-display text-4xl font-semibold md:text-6xl">A process built for <span className="text-gradient">ambitious ideas.</span></h2>
      </Reveal>
      <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.08} className="h-full">
            <div className="h-full bg-background p-8 transition-colors hover:bg-card">
              <span className="font-display text-5xl font-semibold text-gradient">{s.n}</span>
              <h3 className="mt-8 font-display text-2xl font-semibold">{s.t}</h3>
              <p className="mt-3 text-muted-foreground">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Clients() {
  const row = [...partners, ...partners];
  return (
    <section id="clients" className="border-y border-border py-24">
      <Reveal className="mx-auto max-w-7xl px-6 text-center">
        <Eyebrow>Valued Clients</Eyebrow>
        <h2 className="mb-14 font-display text-3xl font-semibold md:text-5xl">Trusted by businesses that <span className="text-gradient">think ahead.</span></h2>
      </Reveal>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-marquee flex w-max gap-6 group-hover:[animation-play-state:paused]">
          {row.map((p, i) => (
            <div key={i} aria-hidden={i >= partners.length} className="flex h-28 w-64 shrink-0 items-center justify-center rounded-2xl border border-border bg-foreground/95 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/25">
              <img src={p.logo} alt={`${p.name} logo`} className="max-h-16 max-w-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i] ?? testimonials[0]!;
  return (
    <section id="testimonials" className="relative mx-auto max-w-5xl overflow-hidden px-6 py-32">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
      <Reveal className="relative text-center">
        <Eyebrow>Client Voices</Eyebrow>
        <h2 className="mb-10 font-display text-4xl font-semibold md:text-6xl">Built on <span className="text-gradient">partnership.</span></h2>
        <Quote className="mx-auto mb-8 h-12 w-12 text-primary-glow" />
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}>
            <blockquote className="font-display text-xl font-medium leading-snug md:text-3xl">“{t.quote}”</blockquote>
            <figcaption className="mt-8">
              <span className="block font-semibold">{t.name}</span>
              <span className="text-sm text-muted-foreground">{t.role}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
        <div className="mt-10 flex justify-center gap-3">
          {testimonials.map((_, k) => (
            <button key={k} aria-label={`Show testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "w-10 bg-primary-glow" : "w-2 bg-muted-foreground/40"}`} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-20 px-6 pb-16 pt-32">
      <div className="relative rounded-[2.5rem] border border-border bg-card/30 p-6 md:p-10 lg:p-14">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2.5rem]">
          <div className="grid-lines absolute inset-0 opacity-20 [mask-image:linear-gradient(to_bottom_right,black,transparent_70%)]" />
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-[100px]" />
        </div>
        <div className="relative grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal direction="left">
            <Eyebrow>Contact Codeilo</Eyebrow>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-6xl">Think beyond digital. <span className="text-gradient">Build what's next.</span></h2>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">Have an idea, a challenge or a project in mind? Share the details and let's explore what's possible.</p>
            <address className="mt-10 space-y-5 not-italic">
              <a href="https://www.google.com/maps/search/?api=1&query=Savyatangar%2C%20Thasikhel%2C%20Lalitpur-14" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 text-muted-foreground transition hover:text-foreground">
                <span className="rounded-xl border border-border bg-background/60 p-3 text-primary-glow"><MapPin className="h-5 w-5" /></span>
                <span className="pt-2">Savyatangar, Thasikhel,<br />Lalitpur-14</span>
              </a>
              <a href="mailto:info@codeilo.com" className="group flex items-center gap-4 text-muted-foreground transition hover:text-foreground">
                <span className="rounded-xl border border-border bg-background/60 p-3 text-primary-glow"><Mail className="h-5 w-5" /></span>
                <span>info@codeilo.com</span>
              </a>
              <a href="tel:+9779851139976" className="group flex items-center gap-4 text-muted-foreground transition hover:text-foreground">
                <span className="rounded-xl border border-border bg-background/60 p-3 text-primary-glow"><Phone className="h-5 w-5" /></span>
                <span>9851139976</span>
              </a>
            </address>
            <nav aria-label="Codeilo social profiles" className="mt-8 flex flex-wrap gap-3">
              <a href="https://www.facebook.com/codeilo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Facebook aria-hidden="true" className="h-5 w-5 text-primary-glow" />
                Facebook
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a href="https://np.linkedin.com/company/codeilo-solutions" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Linkedin aria-hidden="true" className="h-5 w-5 text-primary-glow" />
                LinkedIn
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </nav>
            <div className="mt-10 space-y-8 border-t border-border pt-8">
              <div>
                <h3 className="mb-4 font-display text-2xl font-semibold text-gradient">Australia</h3>
                <address className="space-y-4 not-italic">
                  <a href="https://www.google.com/maps/search/?api=1&query=15a%20Alton%20Ave%2C%20Gilles%20Plains%20SA%205086%2C%20Adelaide" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-muted-foreground transition hover:text-foreground">
                    <MapPin aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary-glow" />
                    <span>15a Alton Ave, Gilles Plains SA 5086, Adelaide.</span>
                  </a>
                  <a href="tel:+61410201951" className="flex items-center gap-3 text-muted-foreground transition hover:text-foreground">
                    <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-primary-glow" />
                    <span>0410 201 951</span>
                  </a>
                  <a href="mailto:australia@codeilo.com" className="flex items-center gap-3 text-muted-foreground transition hover:text-foreground">
                    <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-primary-glow" />
                    <span className="break-all">australia@codeilo.com</span>
                  </a>
                </address>
              </div>
              <div>
                <h3 className="mb-4 font-display text-2xl font-semibold text-gradient">UAE</h3>
                <address className="space-y-4 not-italic">
                  <p className="flex items-center gap-3 text-muted-foreground">
                    <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-primary-glow" />
                    <span>Dubai</span>
                  </p>
                  <a href="tel:+971561067220" className="flex items-center gap-3 text-muted-foreground transition hover:text-foreground">
                    <Phone aria-hidden="true" className="h-5 w-5 shrink-0 text-primary-glow" />
                    <span>+971 56 106 7220</span>
                  </a>
                  <a href="mailto:uae@codeilo.com" className="flex items-center gap-3 text-muted-foreground transition hover:text-foreground">
                    <Mail aria-hidden="true" className="h-5 w-5 shrink-0 text-primary-glow" />
                    <span className="break-all">uae@codeilo.com</span>
                  </a>
                </address>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" delay={0.12} className="lg:sticky lg:top-24">
            <ContactForm />
          </Reveal>
        </div>
      </div>
      <footer className="mt-20 border-t border-border pt-12 text-sm text-muted-foreground">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <img src={logo} alt="Codeilo" className="h-6 w-auto" />
            <p className="mt-4 max-w-sm">Digital engineering, mobile, growth marketing and AI — from Nepal to Australia and the UAE.</p>
            <nav aria-label="Footer social profiles" className="mt-5 flex flex-wrap gap-3">
              <a href="https://www.facebook.com/codeilo" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Facebook aria-hidden="true" className="h-4 w-4 text-primary-glow" />
                Facebook
              </a>
              <a href="https://np.linkedin.com/company/codeilo-solutions" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 transition-colors hover:border-primary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Linkedin aria-hidden="true" className="h-4 w-4 text-primary-glow" />
                LinkedIn
              </a>
            </nav>
          </div>
          <nav aria-label="Footer">
            <p className="mb-3 font-display text-foreground">Explore</p>
            <ul className="space-y-2">{[["Capabilities", "#capabilities"], ["Approach", "#approach"], ["Work", "#work"], ["Contact", "#contact"]].map(([l, h]) => <li key={h}><a href={h} className="transition-colors hover:text-foreground">{l}</a></li>)}</ul>
          </nav>
          <div>
            <p className="mb-3 font-display text-foreground">Offices</p>
            <ul className="space-y-2"><li>Lalitpur, Nepal</li><li>Adelaide, Australia</li><li>Dubai, UAE</li></ul>
          </div>
        </div>
        <p className="mt-12 border-t border-border pt-6">© Codeilo Solutions Pvt. Ltd.</p>
      </footer>
    </section>
  );
}
