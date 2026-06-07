import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion";
import { SignInButton, useUser } from "@/lib/mock-clerk";
import { Link } from "wouter";
import {
  Heart,
  Sparkles,
  Brain,
  Users,
  ArrowRight,
  Ghost,
  Shuffle,
  Eye,
  Fingerprint,
  HeartHandshake,
  Activity,
  Zap,
  Star,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";

/* ─── Animated Counter Hook ─── */
function useCounter(end: number, duration = 2000, inView = false) {
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;
    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, inView]);

  return count;
}

/* ─── Floating Particles ─── */
function Particles() {
  const particles = useRef(
    Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 10,
      opacity: Math.random() * 0.4 + 0.1,
    }))
  ).current;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -80, 0],
            x: [0, Math.random() * 40 - 20, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ─── Section Wrapper ─── */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative z-10 ${className}`}>
      {children}
    </section>
  );
}

/* ─── Fade-in-Up Wrapper ─── */
function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Stagger Container ─── */
const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};
const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* ═════════════════════════════════════════════
   LANDING PAGE
   ═════════════════════════════════════════════ */
export default function Landing() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  /* Mouse parallax */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      mouseX.set((e.clientX - rect.left - cx) / cx * 15);
      mouseY.set((e.clientY - rect.top - cy) / cy * 15);
    },
    [mouseX, mouseY]
  );

  /* Mobile nav */
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  /* Stats in-view */
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });
  const matchCount = useCounter(2400000, 2200, statsInView);
  const satisfactionCount = useCounter(89, 1800, statsInView);
  const loveStoriesCount = useCounter(12000, 2000, statsInView);

  const formatNumber = (n: number) => {
    if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
    if (n >= 1000) return (n / 1000).toFixed(0) + "K";
    return n.toString();
  };

  const navLinks = [
    { label: "Discover", href: "/discover" },
    { label: "Matches", href: "/matches" },
    { label: "Profile", href: "/profile" },
  ];

  return (
    <div
      className="min-h-screen w-full bg-background overflow-x-hidden selection:bg-primary/30 font-sans"
      onMouseMove={handleMouseMove}
    >
      {/* ═══ Animated Aurora Background ═══ */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <motion.div
          className="absolute top-[-20%] left-[-15%] w-[60%] h-[60%] rounded-full bg-primary/15 blur-[140px]"
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-20%] right-[-15%] w-[55%] h-[55%] rounded-full bg-secondary/15 blur-[140px]"
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 30, -25, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />
        <motion.div
          className="absolute top-[35%] left-[50%] w-[45%] h-[45%] rounded-full bg-accent/10 blur-[140px]"
          animate={{
            x: [0, 30, -30, 0],
            y: [0, -20, 30, 0],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 5,
          }}
        />
      </div>

      {/* ═══ NAVIGATION ═══ */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-x-0 border-t-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <span className="font-serif text-2xl font-bold tracking-wider aurora-text cursor-pointer">
              Soulmate
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer">
                  {link.label}
                </span>
              </Link>
            ))}
            <Link href="/login">
              <span className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-300 px-5 py-2.5 rounded-full border border-white/10 hover:border-primary/40 hover:bg-primary/5 cursor-pointer">
                Sign In
              </span>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-foreground p-2"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
          >
            {mobileNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile dropdown */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden border-t border-white/5"
            >
              <div className="flex flex-col gap-2 px-6 py-4">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <span
                      className="block py-3 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                      onClick={() => setMobileNavOpen(false)}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}
                <Link href="/login">
                  <span
                    className="block py-3 text-primary font-medium cursor-pointer"
                    onClick={() => setMobileNavOpen(false)}
                  >
                    Sign In
                  </span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ═══════════════════════════════════════
          SECTION 0 — HERO
          ═══════════════════════════════════════ */}
      <Section className="min-h-screen flex flex-col items-center justify-center pt-20 px-6 text-center relative">
        <Particles />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity, x: springX, rotateY: springX }}
          className="max-w-5xl mx-auto relative"
        >
          {/* Pill badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-foreground/80"
          >
            <Sparkles size={14} className="text-primary" />
            A new era of connection
          </motion.div>

          {/* Headline — staggered */}
          <div className="overflow-hidden mb-4">
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-foreground leading-[0.95] tracking-tight"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              Find Someone Who
            </motion.h1>
          </div>
          <div className="overflow-hidden mb-10">
            <motion.h1
              className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold leading-[0.95] tracking-tight aurora-text italic"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              Feels Like Home.
            </motion.h1>
          </div>

          {/* Subheadline */}
          <motion.p
            className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-14 font-light leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            Meaningful connections powered by intelligent matching.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/onboarding">
              <motion.span
                className="inline-flex items-center gap-3 h-16 px-10 text-lg font-semibold rounded-full bg-foreground text-background cursor-pointer shadow-[0_0_60px_-15px_rgba(233,30,140,0.4)] transition-all duration-500 hover:shadow-[0_0_80px_-10px_rgba(233,30,140,0.6)]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Your Story
                <ArrowRight size={20} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-white/50"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 1 — THE LONELINESS PROBLEM
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-44 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeUp>
            <p className="text-sm uppercase tracking-[0.3em] text-primary/80 font-medium mb-8">
              The Problem
            </p>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-7xl md:text-[9rem] lg:text-[11rem] font-serif font-bold aurora-text leading-none mb-6">
              61%
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-2xl md:text-3xl font-serif text-foreground mb-6 leading-snug">
              of young adults feel seriously lonely
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
              We're more connected than ever, yet more isolated than ever before.
              Social media promised community — it delivered comparison. Dating
              apps promised connection — they delivered disposability. It's time
              for something different.
            </p>
          </FadeUp>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 2 — WHY MODERN DATING IS BROKEN
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-40 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-20">
            <p className="text-sm uppercase tracking-[0.3em] text-primary/80 font-medium mb-4">
              The Diagnosis
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground">
              Why Modern Dating is{" "}
              <span className="aurora-text italic">Broken</span>
            </h2>
          </FadeUp>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {[
              {
                icon: <Shuffle size={28} />,
                title: "Superficial Swiping",
                description:
                  "Reduced to a photo and a bio. Snap judgments replace genuine understanding. You're a thumbnail, not a human.",
                color: "text-primary",
                glow: "shadow-[0_0_40px_-10px_rgba(233,30,140,0.15)]",
              },
              {
                icon: <Ghost size={28} />,
                title: "Ghost Culture",
                description:
                  "Conversations vanish without warning. Emotional investment meets digital silence. The exits are always open.",
                color: "text-secondary",
                glow: "shadow-[0_0_40px_-10px_rgba(124,58,237,0.15)]",
              },
              {
                icon: <Eye size={28} />,
                title: "Algorithm Manipulation",
                description:
                  "Designed to keep you scrolling, not connecting. Engagement metrics trump your happiness. You're the product.",
                color: "text-accent",
                glow: "shadow-[0_0_40px_-10px_rgba(14,165,233,0.15)]",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className={`glass-panel rounded-3xl p-8 md:p-10 hover:bg-white/[0.07] transition-all duration-500 group ${card.glow} hover:scale-[1.02]`}
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6 ${card.color} group-hover:scale-110 transition-transform duration-500`}
                >
                  {card.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 3 — HOW AI MATCHING WORKS
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-40 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp className="text-center mb-20">
            <p className="text-sm uppercase tracking-[0.3em] text-primary/80 font-medium mb-4">
              Our Approach
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground">
              How Our AI{" "}
              <span className="aurora-text italic">Matching</span> Works
            </h2>
          </FadeUp>

          <div className="relative">
            {/* Connecting line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-accent/40 hidden md:block -translate-x-1/2" />
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-accent/40 md:hidden" />

            {[
              {
                step: "01",
                icon: <Brain size={24} />,
                title: "Deep Profile Analysis",
                desc: "Our AI dives beyond surface-level preferences. We analyze communication patterns, emotional intelligence markers, and value systems to build a multidimensional understanding of who you are.",
                color: "from-primary to-primary/60",
              },
              {
                step: "02",
                icon: <Fingerprint size={24} />,
                title: "Personality Compatibility",
                desc: "Using research-backed personality frameworks, we identify complementary traits and shared wavelengths that predict long-term compatibility — not just initial attraction.",
                color: "from-secondary to-secondary/60",
              },
              {
                step: "03",
                icon: <Activity size={24} />,
                title: "Lifestyle Alignment",
                desc: "From daily rhythms to life ambitions, we map how two lives could realistically intertwine. Shared lifestyle compatibility is the foundation of lasting relationships.",
                color: "from-accent to-accent/60",
              },
              {
                step: "04",
                icon: <HeartHandshake size={24} />,
                title: "Intelligent Pairing",
                desc: "All dimensions converge into a holistic compatibility score. We surface your most meaningful matches — people who don't just look right, but feel right.",
                color: "from-primary to-accent",
              },
            ].map((item, i) => (
              <FadeUp
                key={i}
                delay={i * 0.1}
                className={`relative flex items-start gap-6 md:gap-12 mb-16 last:mb-0 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse md:text-right"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                  <motion.div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-lg`}
                    whileInView={{ scale: [0.5, 1.1, 1] }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.15,
                      ease: "easeOut",
                    }}
                  >
                    {item.icon}
                  </motion.div>
                </div>

                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-3rem)] ${
                    i % 2 === 0 ? "md:pr-8" : "md:pl-8 md:ml-auto"
                  }`}
                >
                  <span
                    className={`text-xs font-bold tracking-[0.3em] uppercase bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-2 block`}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 4 — REAL LOVE STORIES
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-40 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-20">
            <p className="text-sm uppercase tracking-[0.3em] text-primary/80 font-medium mb-4">
              Love Stories
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground">
              Real People.{" "}
              <span className="aurora-text italic">Real Love.</span>
            </h2>
          </FadeUp>

          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible scrollbar-hide">
            {[
              {
                name: "Sarah & James",
                avatar1: "https://i.pravatar.cc/300?img=5",
                avatar2: "https://i.pravatar.cc/300?img=8",
                quote:
                  "We both almost gave up on dating apps. Soulmate felt different from the very first message — it matched us on values, not just looks. We got engaged last spring.",
                duration: "Together 2 years",
              },
              {
                name: "Maya & Alex",
                avatar1: "https://i.pravatar.cc/300?img=9",
                avatar2: "https://i.pravatar.cc/300?img=12",
                quote:
                  "The compatibility score was 94%. We laughed about it on our first date — then realized how scarily accurate it was. We finish each other's sentences now.",
                duration: "Together 18 months",
              },
              {
                name: "Priya & Daniel",
                avatar1: "https://i.pravatar.cc/300?img=25",
                avatar2: "https://i.pravatar.cc/300?img=53",
                quote:
                  "What sold me was the depth of the profile questions. By the time we met, it felt like catching up with an old friend, not a blind date. Best decision ever.",
                duration: "Together 14 months",
              },
            ].map((story, i) => (
              <FadeUp
                key={i}
                delay={i * 0.15}
                className="min-w-[85vw] md:min-w-0 snap-center"
              >
                <div className="glass-panel rounded-3xl p-8 md:p-10 h-full flex flex-col hover:bg-white/[0.07] transition-all duration-500 shadow-[0_0_40px_-10px_rgba(233,30,140,0.1)] hover:shadow-[0_0_60px_-10px_rgba(233,30,140,0.2)]">
                  {/* Avatars */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="relative">
                      <img
                        src={story.avatar1}
                        alt=""
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/30"
                      />
                      <img
                        src={story.avatar2}
                        alt=""
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-secondary/30 absolute left-8 top-0"
                      />
                    </div>
                    <div className="ml-8">
                      <p className="font-serif font-bold text-foreground">
                        {story.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {story.duration}
                      </p>
                    </div>
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        size={14}
                        className="text-primary fill-primary"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-muted-foreground leading-relaxed italic flex-1">
                    "{story.quote}"
                  </p>

                  {/* Heart */}
                  <div className="mt-6 flex justify-end">
                    <Heart
                      size={18}
                      className="text-primary/30 fill-primary/30"
                    />
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 5 — SUCCESS STATISTICS
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-40 px-6">
        <div className="max-w-5xl mx-auto" ref={statsRef}>
          <FadeUp className="text-center mb-20">
            <p className="text-sm uppercase tracking-[0.3em] text-primary/80 font-medium mb-4">
              Our Impact
            </p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground">
              Numbers That{" "}
              <span className="aurora-text italic">Mean Something</span>
            </h2>
          </FadeUp>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {[
              {
                value: formatNumber(matchCount) + "+",
                label: "Meaningful Matches",
                icon: <Heart size={24} />,
              },
              {
                value: satisfactionCount + "%",
                label: "Satisfaction Rate",
                icon: <Zap size={24} />,
              },
              {
                value: formatNumber(loveStoriesCount) + "+",
                label: "Love Stories",
                icon: <HeartHandshake size={24} />,
              },
            ].map((stat, i) => (
              <motion.div
                key={i}
                variants={staggerItem}
                className="text-center group"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 mb-6 text-muted-foreground group-hover:text-primary transition-colors duration-500">
                  {stat.icon}
                </div>
                <p className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold aurora-text mb-4 leading-none">
                  {stat.value}
                </p>
                <p className="text-lg text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          SECTION 6 — CTA / JOIN TODAY
          ═══════════════════════════════════════ */}
      <Section className="py-32 md:py-44 px-6">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Aurora glow behind */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px]" />
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-secondary/10 blur-[120px]" />
            <div className="absolute top-1/2 left-2/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[120px]" />
          </div>

          <FadeUp>
            <div className="inline-flex items-center gap-2 mb-8 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-foreground/80">
              <Heart size={14} className="text-primary fill-primary" />
              Ready to begin?
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 leading-tight">
              Your Story
              <br />
              <span className="aurora-text italic">Starts Here</span>
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto mb-12">
              Join thousands who chose depth over distraction. Your most
              meaningful connection is waiting.
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <Link href="/onboarding">
              <motion.span
                className="inline-flex items-center gap-3 h-16 px-10 text-lg font-semibold rounded-full bg-foreground text-background cursor-pointer shadow-[0_0_60px_-15px_rgba(233,30,140,0.4)] transition-all duration-500 hover:shadow-[0_0_80px_-10px_rgba(233,30,140,0.6)]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                Start Your Story
                <ArrowRight size={20} />
              </motion.span>
            </Link>
          </FadeUp>
        </div>
      </Section>

      {/* ═══════════════════════════════════════
          FOOTER
          ═══════════════════════════════════════ */}
      <footer className="relative z-10 border-t border-white/5 mt-20">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
            {/* Brand */}
            <div className="md:col-span-2">
              <Link href="/">
                <span className="font-serif text-3xl font-bold aurora-text cursor-pointer">
                  Soulmate
                </span>
              </Link>
              <p className="text-muted-foreground mt-4 max-w-xs leading-relaxed">
                A dating platform built on the belief that everyone deserves a
                connection that feels like home.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                Platform
              </h4>
              <div className="flex flex-col gap-3">
                {[
                  { label: "Discover", href: "/discover" },
                  { label: "Matches", href: "/matches" },
                  { label: "Profile", href: "/profile" },
                  { label: "Get Started", href: "/onboarding" },
                ].map((link) => (
                  <Link key={link.href} href={link.href}>
                    <span className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer text-sm">
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                Company
              </h4>
              <div className="flex flex-col gap-3">
                {["About", "Careers", "Blog", "Privacy", "Terms"].map(
                  (label) => (
                    <span
                      key={label}
                      className="text-muted-foreground hover:text-foreground transition-colors duration-300 cursor-pointer text-sm"
                    >
                      {label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Soulmate. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              Made with{" "}
              <Heart
                size={14}
                className="text-primary fill-primary inline-block"
              />{" "}
              for meaningful connections
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
