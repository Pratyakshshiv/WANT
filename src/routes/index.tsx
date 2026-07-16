import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Instagram, Mail, Minus, Zap, Target } from "lucide-react";
import wantLogo from "@/assets/wearewant_logo.jpg";
import shortsImage from "@/assets/aero-shorts.png";
import heroAthlete from "@/assets/hero-athlete.jpg";
import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";

import { Reveal } from "@/components/want/Reveal";
import { Countdown } from "@/components/want/Countdown";
import { WaitlistModal, useWaitlistAutoOpen } from "@/components/want/WaitlistModal";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  const { open, setOpen } = useWaitlistAutoOpen(9000);
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <WaitlistModal open={open} onClose={() => setOpen(false)} />
      <Nav onJoin={() => setOpen(true)} />
      <Hero />
      <Marquee />
      <About />
      <FeaturedProduct />
      <WhyWant />
      <Gallery />
      <Philosophy />
      <Newsletter />
      <Footer />
    </main>
  );
}

/* ---------------- NAV ---------------- */

function Nav({ onJoin }: { onJoin: () => void }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 mix-blend-difference"
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12 md:py-8 text-white">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          WANT<span className="text-[color:var(--accent)] mix-blend-normal">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-eyebrow">
          <a href="#about" className="transition-opacity hover:opacity-60">
            About
          </a>
          <a href="#product" className="transition-opacity hover:opacity-60">
            Product
          </a>
          <a href="#philosophy" className="transition-opacity hover:opacity-60">
            Philosophy
          </a>
          <a href="#newsletter" className="transition-opacity hover:opacity-60">
            Notify
          </a>
        </nav>
        <button
          type="button"
          onClick={onJoin}
          className="text-eyebrow inline-flex items-center gap-2 border border-white/40 px-4 py-2 hover:bg-white hover:text-black transition-colors"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
          Join Waitlist
        </button>
      </div>
    </motion.header>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-[color:var(--ink)]"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroAthlete}
          alt="Athlete mid-sprint in WANT activewear"
          width={1600}
          height={1920}
          className="h-full w-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/70" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pb-16 md:pt-32 text-white"
      >
        <div className="flex items-start justify-between text-eyebrow">
          <span>N°01 — The Launch</span>
          <span className="hidden md:block">Made for Movement / EST. 2026</span>
        </div>

        <div className="max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 flex items-center gap-4 text-eyebrow"
          >
            <span className="h-px w-10 bg-white/70" />
            WE ARE NOT THEM
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-display text-[14vw] sm:text-[10vw] md:text-[8.5vw] lg:text-[7.5vw]"
          >
            Built for people
            <br />
            who <span className="italic font-normal text-white/80">refuse</span> average.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-8 max-w-md text-base md:text-lg text-white/70 leading-relaxed"
          >
            Premium activewear designed for runners, lifters and everyday athletes.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#product"
              className="group inline-flex items-center gap-3 bg-white px-7 py-4 text-[color:var(--ink)] text-eyebrow transition-all duration-300 hover:bg-[color:var(--accent)] hover:text-white"
            >
              Explore Collection
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </a>
            <a
              href="#newsletter"
              className="group inline-flex items-center gap-3 border border-white/40 px-7 py-4 text-white text-eyebrow transition-all duration-300 hover:border-white hover:bg-white/5"
            >
              Coming Soon
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex items-end justify-between text-eyebrow"
        >
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">Scroll</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="inline-block h-8 w-px bg-white/60"
            />
          </div>
          <div className="hidden md:block max-w-[240px] text-right text-white/60 tracking-normal font-sans normal-case text-[11px] leading-relaxed">
            A premium Indian activewear brand.
            <br />
            First drop landing worldwide, 2026.
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- MARQUEE ---------------- */

function Marquee() {
  const words = [
    "WE ARE NOT THEM",
    "DON'T FOLLOW",
    "CREATE",
    "REFUSE AVERAGE",
    "BUILT FOR MOVEMENT",
  ];
  const loop = [...words, ...words, ...words];
  return (
    <section className="border-y border-border bg-background py-6 overflow-hidden">
      <div className="flex marquee-track whitespace-nowrap">
        {loop.map((w, i) => (
          <span
            key={i}
            className="mx-8 font-display text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-8"
          >
            {w}
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */

function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="text-eyebrow mb-16 flex items-center gap-4 text-muted-foreground">
            <span className="h-px w-10 bg-foreground" />
            01 / Manifesto
          </div>
        </Reveal>

        <div className="grid gap-16 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-8">
            <Reveal>
              <h2 className="text-display text-[16vw] sm:text-[13vw] lg:text-[10vw] leading-[0.85]">
                WE ARE
                <br />
                <span className="text-[color:var(--accent)]">NOT</span> THEM.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-end">
            <Reveal delay={0.15}>
              <p className="text-lg md:text-xl leading-relaxed text-foreground/85">
                WANT exists for people who choose discipline over comfort.
              </p>
              <div className="mt-8 space-y-1 text-lg md:text-xl leading-relaxed text-muted-foreground">
                <p>Designed for movement.</p>
                <p>Built for performance.</p>
                <p className="text-foreground">Created without compromise.</p>
              </div>
              <div className="mt-12 flex items-center gap-3 text-eyebrow text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)]" />
                We Are Not Them
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FEATURED PRODUCT ---------------- */

function FeaturedProduct() {
  const features = [
    "Lightweight",
    "4-way stretch",
    "Deep utility pockets",
    "Sweat friendly",
    "Minimal silhouette",
    "Premium stitching",
  ];
  return (
    <section
      id="product"
      className="relative bg-[color:var(--ink)] text-white px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="text-eyebrow mb-16 flex items-center gap-4 text-white/50">
            <span className="h-px w-10 bg-white/50" />
            02 / Featured Piece
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="text-eyebrow text-white/50 mb-6">AERO ACTIVE SHORTS / N°01</div>
            <h3 className="text-display text-[12vw] sm:text-[9vw] lg:text-[6vw] leading-[0.9]">
              One pair.
              <br />
              Every
              <br />
              <span className="italic font-normal text-white/70">workout.</span>
            </h3>

            <p className="mt-10 max-w-md text-lg leading-relaxed text-white/70 space-y-1">
              Built for running. Built for lifting. Built for everyday movement.
            </p>

            <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-4 max-w-md">
              {features.map((f, i) => (
                <li
                  key={f}
                  className="flex items-center gap-3 border-t border-white/15 pt-3 text-sm text-white/85"
                >
                  <span className="text-eyebrow text-white/40">0{i + 1}</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-14 flex items-center gap-4">
              <button className="group inline-flex items-center gap-3 bg-[color:var(--accent)] px-7 py-4 text-white text-eyebrow transition-all duration-300 hover:bg-[color:var(--accent-hover)]">
                Launching Soon
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
              <span className="text-eyebrow text-white/50">Drop 01 · 2026</span>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full bg-white overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-100 to-neutral-200" />
              <motion.img
                src={shortsImage}
                alt="WANT Aero Active Shorts — product showcase"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute top-6 left-6 text-eyebrow text-[color:var(--ink)]/60">
                AERO / N°01
              </div>
              <div className="absolute bottom-6 right-6 text-eyebrow text-[color:var(--accent)]">
                ● Coming Soon
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY WANT ---------------- */

function WhyWant() {
  const cards = [
    { icon: Zap, label: "Performance", body: "Designed to move with you." },
    { icon: Minus, label: "Minimal", body: "No unnecessary details." },
    { icon: Target, label: "Different", body: "We are not them." },
  ];
  return (
    <section className="px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="text-eyebrow mb-16 flex items-center gap-4 text-muted-foreground">
            <span className="h-px w-10 bg-foreground" />
            03 / Why WANT
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {cards.map(({ icon: Icon, label, body }, i) => (
            <Reveal key={label} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex h-full flex-col justify-between border border-border bg-background p-8 md:p-10 min-h-[360px] transition-colors duration-500 hover:border-foreground"
              >
                <div className="flex items-start justify-between">
                  <Icon
                    className="h-6 w-6 text-foreground transition-colors duration-500 group-hover:text-[color:var(--accent)]"
                    strokeWidth={1.25}
                  />
                  <span className="text-eyebrow text-muted-foreground">0{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                    {label}
                  </h3>
                  <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed max-w-xs">
                    {body}
                  </p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- GALLERY ---------------- */

function Gallery() {
  const items = [
    { src: gallery1, alt: "Athlete training with weights", h: "row-span-2", ratio: "aspect-[3/4]" },
    { src: gallery3, alt: "Runner on empty road at dawn", h: "", ratio: "aspect-[4/5]" },
    { src: gallery2, alt: "Premium fabric close-up", h: "", ratio: "aspect-[4/3]" },
    { src: gallery4, alt: "Portrait of an athlete", h: "row-span-2", ratio: "aspect-[3/4]" },
  ];
  return (
    <section className="bg-background px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-16 flex items-end justify-between gap-8">
          <Reveal>
            <div className="text-eyebrow mb-4 flex items-center gap-4 text-muted-foreground">
              <span className="h-px w-10 bg-foreground" />
              04 / In Motion
            </div>
            <h2 className="text-display text-5xl md:text-7xl lg:text-8xl">Made / Worn / Moved.</h2>
          </Reveal>
          <Reveal delay={0.15} className="hidden md:block">
            <p className="max-w-xs text-muted-foreground text-sm leading-relaxed">
              An editorial look at the people, the pieces, the process. Shot in monochrome.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4 md:grid-rows-2 md:gap-8">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.08} className={`overflow-hidden ${it.h}`}>
              <div
                className={`group relative w-full h-full overflow-hidden bg-neutral-100 ${it.ratio} md:aspect-auto md:h-full`}
              >
                <motion.img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  initial={{ scale: 1.08, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                <div className="absolute bottom-4 left-4 text-eyebrow text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 mix-blend-difference">
                  N°0{i + 1}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- PHILOSOPHY ---------------- */

function Philosophy() {
  return (
    <section
      id="philosophy"
      className="relative bg-[color:var(--ink)] text-white px-6 py-32 md:px-12 md:py-48 overflow-hidden"
    >
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <div className="text-eyebrow mb-16 flex items-center gap-4 text-white/50">
            <span className="h-px w-10 bg-white/50" />
            05 / Philosophy
          </div>
        </Reveal>

        <Reveal>
          <h2 className="text-display text-[18vw] sm:text-[14vw] lg:text-[11vw] leading-[0.85]">
            DON'T FOLLOW.
            <br />
            <span className="text-[color:var(--accent)]">CREATE.</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid lg:grid-cols-12">
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.15}>
              <p className="text-lg md:text-xl leading-relaxed text-white/80 max-w-md">
                We aren't chasing trends.
              </p>
              <p className="mt-3 text-lg md:text-xl leading-relaxed text-white/60 max-w-md">
                We're building pieces you'll want to wear every day.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- NEWSLETTER ---------------- */

function Newsletter() {
  return (
    <section id="newsletter" className="px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="text-eyebrow mb-8 flex items-center justify-center gap-4 text-muted-foreground">
            <span className="h-px w-10 bg-foreground" />
            06 / The First Drop
            <span className="h-px w-10 bg-foreground" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-display text-5xl md:text-7xl lg:text-8xl">
            Join the <span className="italic font-normal">First Drop.</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-md mx-auto leading-relaxed">
            Be the first to know when WANT launches. No spam. Just the drop.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mx-auto mt-14 max-w-lg">
            <Countdown />
            <div className="text-eyebrow mt-4 text-muted-foreground">
              Until Drop 01 · March 2026
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto mt-12 flex max-w-lg items-stretch border border-border transition-colors duration-300 focus-within:border-foreground"
          >
            <input
              type="email"
              required
              placeholder="you@areanotthem.com"
              aria-label="Email address"
              className="flex-1 bg-transparent px-5 py-4 text-sm md:text-base placeholder:text-muted-foreground/70 outline-none"
            />
            <button
              type="submit"
              className="group inline-flex items-center gap-2 bg-foreground px-6 py-4 text-background text-eyebrow transition-colors duration-300 hover:bg-[color:var(--accent)]"
            >
              Notify Me
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="border-t border-border bg-background px-6 py-16 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <div className="flex items-center gap-4">
              <img src={wantLogo} alt="WANT logo" className="h-14 w-auto" />
              <div>
                <div className="font-display text-3xl font-bold tracking-tight">WANT</div>
                <div className="text-eyebrow text-muted-foreground mt-1">We Are Not Them</div>
              </div>
            </div>
            <p className="mt-8 max-w-sm text-muted-foreground text-sm leading-relaxed">
              An independent Indian activewear brand for people who refuse average. First drop,
              2026.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-eyebrow text-muted-foreground mb-4">Follow</div>
            <a
              href="https://www.instagram.com/weare.want/"
              className="group inline-flex items-center gap-2 text-foreground text-lg hover:text-[color:var(--accent)] transition-colors"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram className="h-5 w-5" strokeWidth={1.5} />
              Instagram
              <ArrowUpRight
                className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity"
                strokeWidth={1.5}
              />
            </a>
          </div>

          <div className="md:col-span-3">
            <div className="text-eyebrow text-muted-foreground mb-4">Contact</div>
            <a
              href="mailto:wearewant.co@gmail.com"
              className="group inline-flex items-center gap-2 text-foreground text-lg hover:text-[color:var(--accent)] transition-colors"
            >
              <Mail className="h-5 w-5" strokeWidth={1.5} />
              wearewant.co@gmail.com
            </a>
          </div>
        </div>

        <div className="mt-16 hairline" />

        <div className="mt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-eyebrow text-muted-foreground">
          <div>Concept website designed & developed by Pratyaksh Shivhare</div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--accent)] animate-pulse" />
            Coming Soon
          </div>
        </div>
      </div>
    </footer>
  );
}
