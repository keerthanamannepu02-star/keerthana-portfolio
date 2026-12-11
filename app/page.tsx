"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Camera,
  Code2,
  Cpu,
  Download,
  Dumbbell,
  ExternalLink,
  Flame,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MousePointerClick,
  SearchCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const PROJECTS = [
  {
    number: "01",
    tag: "AI Engineering",
    category: "AI Engineering · Hybrid RAG",
    title: "SynthAI Studio – Hybrid RAG Research Engine",
    description:
      "Full-stack AI research workspace combining semantic vector search with BM25 lexical retrieval (Reciprocal Rank Fusion), inline source citations, structured concept maps, and an automated LLM-as-a-Judge faithfulness verifier.",
    highlights: [
      "Hybrid search combining dense embeddings + BM25 with RRF ranking",
      "Automated second-pass Gemini Judge scoring answer faithfulness (0–100%)",
      "Interactive Concept Map & Active Recall Quiz via strict JSON schemas",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "Qdrant", "BM25", "Gemini API"],
    liveUrl: "https://synthai-studio-self.vercel.app",
    githubUrl: "https://github.com/keerthanamannepu02-star/synthai-studio",
    wide: false,
  },
  {
    number: "02",
    tag: "Web & SEO",
    category: "Full-Stack Web Application",
    title: "AuditAI – Intelligent Website Audit Tool",
    description:
      "Automated website auditing platform built to analyze site performance, technical SEO, accessibility, and code quality in real time with actionable optimization suggestions.",
    highlights: [
      "Automated URL-based auditing powered by Lighthouse API",
      "Real-time scoring across Performance, SEO, Accessibility & Best Practices",
      "Serverless backend integration using Next.js Route Handlers",
    ],
    tech: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Lighthouse API"],
    liveUrl:
      "https://ai-website-analyzer-rhwd0ivqr-keerthanamannepu02-7696s-projects.vercel.app",
    githubUrl: "https://github.com/keerthanamannepu02-star",
    wide: false,
  },
  {
    number: "03",
    tag: "Web & SEO",
    category: "Enterprise Web & Technical SEO",
    title: "Zemoso Technologies – Corporate Website",
    description:
      "End-to-end development, modular component architecture, dynamic CMS templates, and technical SEO optimization for a high-traffic corporate web presence.",
    highlights: [
      "Reusable navigation, hero, slider, and CMS collection templates",
      "Technical SEO & Core Web Vitals optimization (CLS, crawlability, schema)",
      "Cross-device responsive design and interactive UI animations",
    ],
    tech: ["Webflow", "JavaScript", "HTML5", "CSS3", "Technical SEO"],
    wide: true,
  },
];

const SKILL_GROUPS = {
  proficient: [
    {
      title: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "Python", "Java", "SQL"],
    },
    {
      title: "Frontend & Web",
      items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion", "Webflow"],
    },
    {
      title: "SEO & Performance",
      items: ["Technical SEO", "Ahrefs", "Screaming Frog", "Lighthouse", "Core Web Vitals", "GA4"],
    },
    {
      title: "Databases & Tools",
      items: ["MySQL", "SQLite", "SQLAlchemy", "Git & GitHub", "Postman", "Azure", "Linux", "Vercel"],
    },
  ],
  exploring: [
    {
      title: "AI & Retrieval Systems",
      items: ["LLMs", "Hybrid RAG", "Vector Embeddings", "Qdrant", "BM25 & RRF", "LLM-as-a-Judge Evals"],
    },
    {
      title: "ML & Deep Learning",
      items: ["Transformers", "Scikit-learn", "CNN-BiLSTM", "Prompt Engineering", "Structured JSON"],
    },
    {
      title: "Backend & Systems",
      items: ["FastAPI", "Node.js", "REST APIs", ".NET", "Go (Fundamentals)"],
    },
  ],
};

const SEO_MATRIX = [
  { area: "Technical Auditing", work: "Full-site crawls & issue triage via Screaming Frog and Ahrefs" },
  { area: "Core Web Vitals", work: "Lighthouse performance tuning, CLS reduction & asset optimization" },
  { area: "Crawl & Indexation", work: "XML sitemaps, robots.txt, canonical tags & internal link architecture" },
  { area: "AEO, GEO & Analytics", work: "Structured schema markup for AI/search engines & GA4 traffic tracking" },
];

const CREATOR_CARDS = [
  {
    badge: "Community & Reach",
    stat: "12K+ Strong",
    title: "Fitness & Lifestyle Creator",
    detail:
      "Building an empowering space on Instagram (@keerthana_reddym) encouraging women to lift heavy, run consistently, and build confidence.",
  },
  {
    badge: "Storytelling Impact",
    stat: "1M+ Views",
    title: "Content That Resonates",
    detail:
      "Blending discipline, authentic routines, and thoughtful edits—reaching over a million organic views on individual reels.",
  },
  {
    badge: "Movement & Events",
    stat: "Run & Rave",
    title: "Strength & Community Fitness",
    detail:
      "From morning strength training to community fitness events in Hyderabad—bringing the same consistency from training into engineering.",
  },
];

/* Section Anchored to the Continuous Vertical Spine */
function JourneySection({
  id,
  index,
  children,
  className = "",
}: {
  id: string;
  index: string;
  children: React.ReactNode;
  className?: string;
}) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: nodeRef,
    offset: ["start 75%", "start 55%"],
  });

  const smoothNode = useSpring(scrollYProgress, { stiffness: 200, damping: 26 });
  const innerScale = useTransform(smoothNode, [0, 1], [0, 1]);
  const haloOpacity = useTransform(smoothNode, [0, 1], [0, 0.35]);
  const labelColor = useTransform(smoothNode, [0, 1], ["#B2AAA0", "#6B4E71"]);

  return (
    <section id={id} className={`relative py-14 sm:py-16 ${className}`}>
      {/* Node sitting directly on the continuous vertical spine */}
      <div
        ref={nodeRef}
        className="absolute -left-8 sm:-left-12 top-16 sm:top-[4.5rem] flex items-center"
      >
        <div className="relative -translate-x-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#D8D1C7] bg-[#F9F7F4]">
          {/* Soft bloom halo when line passes */}
          <motion.span
            style={{ opacity: haloOpacity, scale: innerScale }}
            className="absolute -inset-2 rounded-full bg-[#6B4E71]/40 blur-[3px]"
          />
          {/* Inner dot that fills in smoothly */}
          <motion.span
            style={{ scale: innerScale }}
            className="relative h-2.5 w-2.5 rounded-full bg-[#6B4E71]"
          />
        </div>
        <motion.span
          style={{ color: labelColor }}
          className="hidden sm:inline-block ml-1.5 font-mono text-[10px] font-semibold tracking-wider select-none"
        >
          {index}
        </motion.span>
      </div>

      {children}
    </section>
  );
}

/* Directional Scroll Reveal Wrapper */
function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  className?: string;
}) {
  const initial =
    direction === "left"
      ? { opacity: 0, x: -32 }
      : direction === "right"
        ? { opacity: 0, x: 32 }
        : direction === "scale"
          ? { opacity: 0, scale: 0.94 }
          : { opacity: 0, y: 28 };

  const target =
    direction === "left" || direction === "right"
      ? { opacity: 1, x: 0 }
      : direction === "scale"
        ? { opacity: 1, scale: 1 }
        : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Interactive Spotlight + Optional 3D Tilt Card */
function SpotlightCard({
  children,
  className = "",
  tilt = false,
}: {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4, -4]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 240,
    damping: 22,
  });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(107, 78, 113, 0.09), transparent 75%)`;

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (tilt) {
      normX.set((e.clientX - rect.left) / rect.width - 0.5);
      normY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
  }

  function handleLeave() {
    mouseX.set(-300);
    mouseY.set(-300);
    normX.set(0);
    normY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={tilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [entered, setEntered] = useState(false);
  const [clickBurst, setClickBurst] = useState<{ x: number; y: number } | null>(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [heroMode, setHeroMode] = useState<"builder" | "creator">("builder");
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [skillTab, setSkillTab] = useState<"all" | "proficient" | "exploring">("all");
  const [activeCardIdx, setActiveCardIdx] = useState(0);

  // Intro screen cursor tracking
  const introMouseX = useMotionValue(0);
  const introMouseY = useMotionValue(0);
  const smoothIntroX = useSpring(introMouseX, { stiffness: 180, damping: 24 });
  const smoothIntroY = useSpring(introMouseY, { stiffness: 180, damping: 24 });
  const introSpotlight = useMotionTemplate`radial-gradient(480px circle at ${smoothIntroX}px ${smoothIntroY}px, rgba(196, 181, 214, 0.14), transparent 70%)`;

  // Page scroll for subtle background orb parallax
  const { scrollYProgress: pageScroll } = useScroll();
  const orbTopY = useTransform(pageScroll, [0, 1], [0, 160]);
  const orbBottomY = useTransform(pageScroll, [0, 1], [0, -140]);

  // Vertical Journey Spine covering all sections (About -> Contact)
  const journeyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: journeyScroll } = useScroll({
    target: journeyRef,
    offset: ["start 68%", "end 72%"],
  });
  const smoothJourney = useSpring(journeyScroll, { stiffness: 120, damping: 24 });
  const beadTop = useTransform(smoothJourney, [0, 1], ["0%", "100%"]);

  const handleEnter = (e?: React.MouseEvent<HTMLDivElement>) => {
    if (entered) return;
    if (e) {
      setClickBurst({ x: e.clientX, y: e.clientY });
      setTimeout(() => setEntered(true), 160);
    } else {
      setEntered(true);
    }
  };

  useEffect(() => {
    if (entered) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setEntered(true);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [entered]);

  const filteredProjects =
    projectFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === projectFilter);

  return (
    <div className="min-h-screen bg-[#F9F7F4] text-[#1A1816] relative">
      {/* Interactive Visual Opening Screen */}
      <AnimatePresence>
        {!entered && (
          <motion.div
            key="intro-overlay"
            onClick={handleEnter}
            onMouseMove={(e) => {
              introMouseX.set(e.clientX);
              introMouseY.set(e.clientY);
              if (!cursorVisible) setCursorVisible(true);
            }}
            onMouseLeave={() => setCursorVisible(false)}
            className="fixed inset-0 z-50 cursor-pointer select-none overflow-hidden"
            exit={{ transition: { duration: 1.0 } }}
          >
            {/* Top Curtain Panel */}
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute top-0 left-0 right-0 h-1/2 bg-[#161513]"
            />

            {/* Bottom Curtain Panel */}
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#161513]"
            />

            {/* Interactive Mouse-Following Ambient Spotlight */}
            <motion.div
              style={{ background: introSpotlight }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 z-0"
            />

            {/* Rotating Editorial Orbital Rings Visual */}
            <motion.div
              exit={{ opacity: 0, scale: 1.25 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
                className="h-[340px] w-[340px] sm:h-[480px] sm:w-[480px] rounded-full border border-[#C4B5D6]/15 relative"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#C4B5D6] shadow-[0_0_12px_#C4B5D6]" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-dashed border-[#8FB9A8]/20"
              >
                <span className="absolute bottom-4 right-8 h-1.5 w-1.5 rounded-full bg-[#8FB9A8]" />
              </motion.div>
              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.18, 0.3, 0.18] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute h-[220px] w-[220px] rounded-full bg-[#6B4E71]/25 blur-[80px]"
              />
            </motion.div>

            {/* Click Ripple Burst Where User Clicks */}
            {clickBurst && (
              <motion.span
                initial={{ scale: 0, opacity: 0.8 }}
                animate={{ scale: 6, opacity: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
                style={{ left: clickBurst.x - 24, top: clickBurst.y - 24 }}
                className="pointer-events-none fixed z-30 h-12 w-12 rounded-full border border-[#C4B5D6]"
              />
            )}

            {/* Floating Custom Cursor Pill (Desktop) */}
            {cursorVisible && (
              <motion.div
                style={{ x: smoothIntroX, y: smoothIntroY }}
                exit={{ opacity: 0, scale: 0.6 }}
                className="pointer-events-none fixed top-0 left-0 z-30 hidden md:flex -translate-x-1/2 -translate-y-1/2 translate-y-6 items-center gap-1.5 rounded-full border border-[#C4B5D6]/40 bg-[#161513]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E5DBF0] backdrop-blur-md shadow-lg"
              >
                Click to enter ↗
              </motion.div>
            )}

            {/* Expanding Horizon Seam Line on Exit */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0.6 }}
              exit={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="absolute top-1/2 left-0 right-0 z-20 h-[1px] bg-[#C4B5D6]"
            />

            {/* Center Cover Typography */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08, filter: "blur(6px)" }}
              transition={{ duration: 0.55, ease: EASE }}
              className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-[#F9F7F4]"
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-xs font-medium uppercase tracking-[0.32em] text-[#C4B5D6]"
              >
                Portfolio · 2026
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18, letterSpacing: "0.06em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "-0.02em" }}
                transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
                className="mt-4 font-display text-4xl sm:text-6xl font-semibold text-white"
              >
                Keerthana Reddy
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.28, ease: EASE }}
                className="mt-6 h-[1px] w-40 origin-center bg-[#C4B5D6]/50"
              />

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-4 text-xs uppercase tracking-[0.22em] text-zinc-300"
              >
                Web Engineer · AI Builder · Creator
              </motion.p>

              {/* Compact Minimal "Click Anywhere" Pill */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="relative mt-10 inline-flex items-center justify-center"
              >
                <motion.span
                  animate={{ scale: [1, 1.25, 1.25], opacity: [0.4, 0, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                  className="absolute inset-0 rounded-full border border-[#C4B5D6]/45"
                />
                <span className="relative inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-medium tracking-wide text-zinc-300 backdrop-blur-sm">
                  <MousePointerClick className="h-3 w-3 text-[#C4B5D6]" />
                  Click anywhere to enter
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Portfolio Wrapper */}
      <motion.div
        initial={false}
        animate={entered ? { opacity: 1, scale: 1 } : { opacity: 0.4, scale: 0.96 }}
        transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      >
        {/* Scroll-Parallax Soft Warm Background Glows */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <motion.div
            style={{ y: orbTopY }}
            className="absolute -top-32 right-[8%] h-[420px] w-[420px] rounded-full bg-[#ECE3F2]/75 blur-[110px]"
          />
          <motion.div
            style={{ y: orbBottomY }}
            className="absolute bottom-[-10%] left-[5%] h-[380px] w-[380px] rounded-full bg-[#E1EFE7]/75 blur-[110px]"
          />
        </div>

        {/* Minimalist Floating Navbar */}
        <motion.header
          initial={false}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EASE }}
          className="sticky top-4 z-30 px-4"
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-[#E6E0D8] bg-white/85 px-6 py-3 shadow-xs backdrop-blur-md">
            <a
              href="#"
              className="flex items-center gap-2 font-display text-base font-semibold tracking-tight text-[#1A1816]"
            >
              <span className="h-2 w-2 rounded-full bg-[#6B4E71] animate-pulse" />
              <span>
                Keerthana<span className="text-[#6B4E71]">.</span>
              </span>
            </a>
            <nav className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide text-[#5C5650]">
              <a href="#about" className="hover:text-[#1A1816] transition">About</a>
              <a href="#experience" className="hover:text-[#1A1816] transition">Experience</a>
              <a href="#projects" className="hover:text-[#1A1816] transition">Projects</a>
              <a href="#skills" className="hover:text-[#1A1816] transition">Skills</a>
              <a href="#beyond" className="hover:text-[#1A1816] transition">Beyond Code</a>
            </nav>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              href="#contact"
              className="rounded-full bg-[#1A1816] px-4 py-1.5 text-xs font-medium text-[#F9F7F4] hover:bg-[#6B4E71] transition"
            >
              Contact ↗
            </motion.a>
          </div>
        </motion.header>

        <main className="mx-auto max-w-5xl px-6">
          {/* 1. CLASSY SPLIT HERO */}
          <section className="py-20 md:py-28">
            <div className="grid gap-12 lg:grid-cols-12 items-center">
              <motion.div
                initial={false}
                animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.75, delay: 0.35, ease: EASE }}
                className="lg:col-span-7"
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E6E0D8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#5C5650] shadow-xs"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#6B4E71]" />
                  Software Developer · Web &amp; AI Builder
                </motion.div>

                <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#1A1816] leading-[1.12]">
                  Hi, I&apos;m{" "}
                  <span className="text-[#6B4E71]">Keerthana Reddy.</span>
                </h1>

                <p className="mt-5 text-lg sm:text-xl font-normal text-[#4A4540] leading-relaxed">
                  Building thoughtful digital experiences &amp; exploring{" "}
                  <span className="font-medium text-[#1A1816] underline decoration-[#3F6A58]/40 underline-offset-4">
                    intelligent AI systems.
                  </span>
                </p>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#6E675F] max-w-lg">
                  Junior Developer Consultant at{" "}
                  <span className="font-medium text-[#1A1816]">Zemoso Technologies</span>.
                  I design fast, search-optimized web interfaces and build full-stack RAG &amp; LLM
                  applications.
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3.5">
                  <motion.a
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-6 py-3 text-sm font-medium text-[#F9F7F4] hover:bg-[#6B4E71] transition shadow-md shadow-[#1A1816]/10"
                  >
                    View Selected Work
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.a>
                  <motion.a
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    href="/Keerthana_Reddy_Resume.pdf"
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-white px-5 py-3 text-sm font-medium text-[#1A1816] hover:border-[#1A1816] transition"
                  >
                    <Download className="h-4 w-4 text-[#3F6A58]" />
                    Resume
                  </motion.a>
                </div>
              </motion.div>

              {/* Interactive Switch Card with Subtle Floating Motion */}
              <motion.div
                initial={false}
                animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
                transition={{ duration: 0.8, delay: 0.48, ease: EASE }}
                className="lg:col-span-5"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <SpotlightCard className="rounded-3xl border border-[#E6E0D8] bg-white p-6 shadow-lg shadow-[#1A1816]/[0.05]">
                    <div className="flex items-center gap-1.5 rounded-2xl bg-[#F4F1EC] p-1.5">
                      <button
                        onClick={() => setHeroMode("builder")}
                        className={`relative flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                          heroMode === "builder"
                            ? "text-[#1A1816]"
                            : "text-[#7A7269] hover:text-[#1A1816]"
                        }`}
                      >
                        {heroMode === "builder" && (
                          <motion.div
                            layoutId="heroToggle"
                            className="absolute inset-0 rounded-xl bg-white shadow-xs"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-center gap-1.5">
                          <Terminal className="h-3.5 w-3.5 text-[#6B4E71]" /> Engineer Mode
                        </span>
                      </button>

                      <button
                        onClick={() => setHeroMode("creator")}
                        className={`relative flex-1 rounded-xl py-2 text-xs font-semibold transition ${
                          heroMode === "creator"
                            ? "text-[#1A1816]"
                            : "text-[#7A7269] hover:text-[#1A1816]"
                        }`}
                      >
                        {heroMode === "creator" && (
                          <motion.div
                            layoutId="heroToggle"
                            className="absolute inset-0 rounded-xl bg-white shadow-xs"
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-center gap-1.5">
                          <Flame className="h-3.5 w-3.5 text-[#3F6A58]" /> Creator &amp; Fitness
                        </span>
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {heroMode === "builder" ? (
                        <motion.div
                          key="builder"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25 }}
                          className="mt-5 space-y-3.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C847A]">
                              Currently Building
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF5F0] border border-[#CBE2D5] px-2.5 py-0.5 text-[11px] font-medium text-[#2E5444]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#3F6A58] animate-pulse" />
                              2 Live AI Apps
                            </span>
                          </div>

                          <div className="rounded-2xl border border-[#ECE4F2] bg-[#FAF7FC] p-4">
                            <p className="text-xs font-semibold text-[#6B4E71]">SynthAI Studio</p>
                            <p className="mt-1 text-sm font-semibold text-[#1A1816]">
                              Hybrid RAG + Automated LLM Judge
                            </p>
                            <p className="mt-1 text-xs text-[#6E675F]">
                              Vector + BM25 search with live faithfulness verification.
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-3.5">
                              <p className="text-[11px] font-medium text-[#8C847A]">Current Role</p>
                              <p className="mt-1 text-sm font-semibold text-[#1A1816]">Zemoso Tech</p>
                              <p className="text-[11px] text-[#6E675F]">Dev Consultant</p>
                            </div>
                            <div className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-3.5">
                              <p className="text-[11px] font-medium text-[#8C847A]">Core Focus</p>
                              <p className="mt-1 text-sm font-semibold text-[#6B4E71]">Web &amp; AI</p>
                              <p className="text-[11px] text-[#6E675F]">Next.js · RAG · SEO</p>
                            </div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="creator"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.25 }}
                          className="mt-5 space-y-3.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8C847A]">
                              Off The Clock
                            </span>
                            <span className="rounded-full bg-[#F5EFE6] border border-[#E5D7C3] px-2.5 py-0.5 text-[11px] font-medium text-[#6B5335]">
                              Hyderabad · Strength &amp; Run
                            </span>
                          </div>

                          <div className="rounded-2xl border border-[#D8E8DF] bg-[#F3F8F5] p-4">
                            <p className="text-xs font-semibold text-[#3F6A58]">@keerthana_reddym</p>
                            <p className="mt-1 text-sm font-semibold text-[#1A1816]">
                              Empowering women through fitness &amp; movement
                            </p>
                            <p className="mt-1 text-xs text-[#6E675F]">
                              Strength training, Run &amp; Rave events, and honest personal growth.
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-3.5">
                              <p className="text-[11px] font-medium text-[#8C847A]">Community</p>
                              <p className="mt-1 font-display text-lg font-bold text-[#1A1816]">12K+</p>
                            </div>
                            <div className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-3.5">
                              <p className="text-[11px] font-medium text-[#8C847A]">Top Reel</p>
                              <p className="mt-1 font-display text-lg font-bold text-[#3F6A58]">1M+ Views</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SpotlightCard>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* CONTINUOUS VERTICAL JOURNEY SPINE COVERING ALL SECTIONS */}
          <div ref={journeyRef} className="relative pl-8 sm:pl-12">
            {/* Vertical Background Track + Filling Gradient + Traveling Glow Bead */}
            <div className="pointer-events-none absolute left-0 top-16 bottom-24 w-[2px] -translate-x-1/2 rounded-full bg-[#E6E0D8]">
              <motion.div
                style={{ scaleY: smoothJourney }}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#6B4E71] via-[#8B6A94] to-[#3F6A58]"
              />
              <motion.span
                style={{ top: beadTop }}
                className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6B4E71] ring-4 ring-[#6B4E71]/20 shadow-[0_0_12px_rgba(107,78,113,0.5)]"
              />
            </div>

            {/* 2. ABOUT & EDUCATION */}
            <JourneySection id="about" index="01">
              <div className="grid gap-6 md:grid-cols-12">
                <Reveal direction="left" className="md:col-span-7">
                  <SpotlightCard className="h-full rounded-3xl border border-[#E6E0D8] bg-white p-8 shadow-xs hover:shadow-md transition-shadow">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B4E71]">
                        About Me
                      </span>
                      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1A1816] tracking-tight">
                        Where clean web craft meets{" "}
                        <span className="text-[#6B4E71]">practical AI.</span>
                      </h2>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C5650]">
                        I&apos;m a Computer Science and Engineering graduate currently working as a{" "}
                        <span className="font-medium text-[#1A1816]">
                          Junior Developer Consultant at Zemoso Technologies
                        </span>
                        . My foundation lies in responsive web engineering, modular component systems,
                        and technical SEO.
                      </p>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C5650]">
                        Beyond web development, I actively build full-stack AI applications—from Hybrid
                        RAG research engines with automated faithfulness verification to real-time website
                        auditing tools.
                      </p>
                    </div>
                  </SpotlightCard>
                </Reveal>

                <Reveal direction="right" delay={0.12} className="md:col-span-5">
                  <SpotlightCard className="h-full rounded-3xl border border-[#E6E0D8] bg-white p-8 shadow-xs hover:shadow-md transition-shadow">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F6A58]">
                        <GraduationCap className="h-4 w-4" />
                        Education
                      </div>
                      <div className="mt-5 space-y-3.5">
                        <motion.div
                          whileHover={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-[#1A1816] text-sm">B.E. Computer Science</p>
                            <span className="rounded-full bg-[#EDF5F0] px-2.5 py-0.5 text-xs font-semibold text-[#2E5444] shrink-0">
                              9.4 CGPA
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#6E675F]">
                            MVSR Engineering College · 2021 – 2025
                          </p>
                        </motion.div>

                        <motion.div
                          whileHover={{ x: 4 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-semibold text-[#1A1816] text-sm">
                              Minor: Innovation &amp; Entrepreneurship
                            </p>
                            <span className="rounded-full bg-[#F3ECF7] px-2.5 py-0.5 text-xs font-semibold text-[#5B3A6B] shrink-0">
                              9.5 CGPA
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#6E675F]">MVSR Engineering College</p>
                        </motion.div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#EFECE6] flex items-center justify-between text-xs text-[#6E675F]">
                      <span className="flex items-center gap-1.5 font-medium text-[#1A1816]">
                        <Award className="h-4 w-4 text-[#6B4E71]" />
                        AI Certification – SkillDzire
                      </span>
                      <span className="font-mono text-[#8C847A]">SDST-00483</span>
                    </div>
                  </SpotlightCard>
                </Reveal>
              </div>
            </JourneySection>

            {/* 3. EXPERIENCE */}
            <JourneySection id="experience" index="02">
              <Reveal>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B4E71]">
                  <Briefcase className="h-4 w-4" />
                  Experience
                </div>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#1A1816] tracking-tight">
                  Where I&apos;ve <span className="text-[#6B4E71]">worked.</span>
                </h2>
              </Reveal>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <Reveal direction="left" delay={0.08}>
                  <SpotlightCard className="h-full rounded-3xl border border-[#E6E0D8] bg-white p-7 hover:border-[#6B4E71]/40 transition-colors">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#1A1816]">
                            Junior Developer Consultant
                          </h3>
                          <p className="text-sm font-medium text-[#6B4E71]">Zemoso Technologies</p>
                        </div>
                        <span className="rounded-full bg-[#EDF5F0] border border-[#CBE2D5] px-3 py-1 text-xs font-medium text-[#2E5444]">
                          Dec 2025 – Present
                        </span>
                      </div>
                      <ul className="mt-5 space-y-2 text-sm text-[#5C5650] list-disc pl-5">
                        <li>Built and maintained responsive websites using Webflow, JavaScript, HTML, and CSS.</li>
                        <li>Created reusable UI components, custom sliders, forms, and dynamic CMS collections.</li>
                        <li>Conducted technical SEO audits with Screaming Frog and Ahrefs to improve Core Web Vitals.</li>
                        <li>Collaborated with design &amp; marketing teams and led internal CMS training sessions.</li>
                      </ul>
                    </div>
                  </SpotlightCard>
                </Reveal>

                <Reveal direction="right" delay={0.16}>
                  <SpotlightCard className="h-full rounded-3xl border border-[#E6E0D8] bg-white p-7 hover:border-[#6B4E71]/40 transition-colors">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#1A1816]">
                            Graduate Engineer Trainee
                          </h3>
                          <p className="text-sm font-medium text-[#6B4E71]">LTIMindtree</p>
                        </div>
                        <span className="rounded-full bg-[#F4F1EC] border border-[#E6E0D8] px-3 py-1 text-xs font-medium text-[#5C5650]">
                          Sep 2025 – Dec 2025
                        </span>
                      </div>
                      <ul className="mt-5 space-y-2 text-sm text-[#5C5650] list-disc pl-5">
                        <li>Completed corporate technical training in full-stack software development.</li>
                        <li>Gained practical experience in .NET, React.js, SQL, and Microsoft Azure.</li>
                        <li>Strengthened relational database design, API integration, and software engineering fundamentals.</li>
                      </ul>
                    </div>
                  </SpotlightCard>
                </Reveal>
              </div>
            </JourneySection>

            {/* 4. FEATURED PROJECTS */}
            <JourneySection id="projects" index="03">
              <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F6A58]">
                    <FolderGit2 className="h-4 w-4" />
                    Selected Work
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#1A1816] tracking-tight">
                    Projects &amp; <span className="text-[#6B4E71]">builds.</span>
                  </h2>
                </div>

                <div className="inline-flex flex-wrap rounded-full border border-[#E6E0D8] bg-white p-1">
                  {["All", "AI Engineering", "Web & SEO"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setProjectFilter(cat)}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition ${
                        projectFilter === cat ? "text-[#F9F7F4]" : "text-[#5C5650] hover:text-[#1A1816]"
                      }`}
                    >
                      {projectFilter === cat && (
                        <motion.div
                          layoutId="projectFilterPill"
                          className="absolute inset-0 rounded-full bg-[#1A1816]"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  ))}
                </div>
              </Reveal>

              <motion.div layout className="mt-8 grid gap-6 md:grid-cols-6">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, idx) => (
                    <motion.div
                      layout
                      key={project.number}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
                      className={
                        projectFilter === "All" && project.wide
                          ? "md:col-span-6"
                          : "md:col-span-3"
                      }
                    >
                      <SpotlightCard
                        tilt
                        className="group h-full rounded-3xl border border-[#E6E0D8] bg-white p-7 hover:border-[#6B4E71]/45 hover:shadow-xl hover:shadow-[#1A1816]/[0.05] transition-all"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[#6B4E71]">
                              {project.number} · {project.category}
                            </span>
                            <div className="flex items-center gap-2">
                              {project.githubUrl && (
                                <motion.a
                                  whileHover={{ scale: 1.1, rotate: -6 }}
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="rounded-full border border-[#E6E0D8] p-2 text-[#5C5650] hover:text-[#1A1816] hover:border-[#1A1816] transition"
                                  title="GitHub Repository"
                                >
                                  <Code2 className="h-3.5 w-3.5" />
                                </motion.a>
                              )}
                              {project.liveUrl && (
                                <motion.a
                                  whileHover={{ scale: 1.05 }}
                                  whileTap={{ scale: 0.96 }}
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-[#1A1816] px-3 py-1.5 text-xs font-medium text-[#F9F7F4] hover:bg-[#6B4E71] transition"
                                >
                                  Live <ExternalLink className="h-3 w-3" />
                                </motion.a>
                              )}
                            </div>
                          </div>

                          <h3 className="mt-4 font-display text-xl font-semibold text-[#1A1816] group-hover:text-[#6B4E71] transition">
                            {project.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#5C5650]">
                            {project.description}
                          </p>

                          <ul className="mt-4 space-y-1.5 text-xs text-[#4A4540]">
                            {project.highlights.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#3F6A58] shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#F0ECE5] flex flex-wrap gap-1.5">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-[#ECE7DF] bg-[#F9F7F4] px-2.5 py-1 text-[11px] font-medium text-[#5C5650]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* Technical SEO Strip */}
              <Reveal delay={0.1} className="mt-8 rounded-3xl border border-[#E6E0D8] bg-white p-7">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1816]">
                  <SearchCheck className="h-4 w-4 text-[#3F6A58]" />
                  Technical SEO &amp; Performance Optimization
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {SEO_MATRIX.map((row, idx) => (
                    <motion.div
                      key={row.area}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE }}
                      whileHover={{ y: -4, borderColor: "rgba(107, 78, 113, 0.4)" }}
                      className="rounded-2xl border border-[#ECE7DF] bg-[#F9F7F4] p-4 transition-colors"
                    >
                      <p className="text-xs font-semibold text-[#6B4E71]">{row.area}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C5650]">{row.work}</p>
                    </motion.div>
                  ))}
                </div>
              </Reveal>
            </JourneySection>

            {/* 5. SKILLS */}
            <JourneySection id="skills" index="04">
              <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6B4E71]">
                    <Layers className="h-4 w-4" />
                    Technical Stack
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-[#1A1816] tracking-tight">
                    Skills &amp; <span className="text-[#6B4E71]">tools.</span>
                  </h2>
                </div>

                <div className="inline-flex rounded-full border border-[#E6E0D8] bg-white p-1">
                  {(["all", "proficient", "exploring"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSkillTab(tab)}
                      className={`relative rounded-full px-4 py-1.5 text-xs font-medium capitalize transition ${
                        skillTab === tab ? "text-[#F9F7F4]" : "text-[#5C5650] hover:text-[#1A1816]"
                      }`}
                    >
                      {skillTab === tab && (
                        <motion.div
                          layoutId="skillTabPill"
                          className="absolute inset-0 rounded-full bg-[#6B4E71]"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        />
                      )}
                      <span className="relative z-10">
                        {tab === "exploring" ? "AI & Exploring" : tab}
                      </span>
                    </button>
                  ))}
                </div>
              </Reveal>

              <div className="mt-8 space-y-8">
                {(skillTab === "all" || skillTab === "proficient") && (
                  <Reveal>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#3F6A58] flex items-center gap-2">
                      <Terminal className="h-3.5 w-3.5" /> Core &amp; Production Proficient
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {SKILL_GROUPS.proficient.map((group, gIdx) => (
                        <motion.div
                          key={group.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: gIdx * 0.08, ease: EASE }}
                          whileHover={{ y: -3 }}
                          className="rounded-3xl border border-[#E6E0D8] bg-white p-5 hover:border-[#3F6A58]/40 transition-colors"
                        >
                          <h3 className="font-display text-sm font-semibold text-[#1A1816]">
                            {group.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {group.items.map((skill, sIdx) => (
                              <motion.span
                                key={skill}
                                initial={{ opacity: 0, scale: 0.88 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: gIdx * 0.06 + sIdx * 0.03 }}
                                whileHover={{ y: -3, scale: 1.07 }}
                                className="cursor-default rounded-full border border-[#ECE7DF] bg-[#F9F7F4] px-2.5 py-1 text-xs text-[#4A4540] hover:border-[#3F6A58]/50 hover:bg-[#EDF5F0] transition-colors"
                              >
                                {skill}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Reveal>
                )}

                {(skillTab === "all" || skillTab === "exploring") && (
                  <Reveal delay={0.1}>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#6B4E71] flex items-center gap-2">
                      <Cpu className="h-3.5 w-3.5" /> AI Engineering &amp; Actively Exploring
                    </p>
                    <div className="grid gap-4 sm:grid-cols-3">
                      {SKILL_GROUPS.exploring.map((group, gIdx) => (
                        <motion.div
                          key={group.title}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: gIdx * 0.08, ease: EASE }}
                          whileHover={{ y: -3 }}
                          className="rounded-3xl border border-[#E4D9EC] bg-[#FAF7FC] p-5 hover:border-[#6B4E71]/50 transition-colors"
                        >
                          <h3 className="font-display text-sm font-semibold text-[#3B234A]">
                            {group.title}
                          </h3>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {group.items.map((skill, sIdx) => (
                              <motion.span
                                key={skill}
                                initial={{ opacity: 0, scale: 0.88 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: gIdx * 0.06 + sIdx * 0.03 }}
                                whileHover={{ y: -3, scale: 1.07 }}
                                className="cursor-default rounded-full border border-[#E4D9EC] bg-white px-2.5 py-1 text-xs text-[#4A3656] hover:border-[#6B4E71] transition-colors"
                              >
                                {skill}
                              </motion.span>
                            ))}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
            </JourneySection>

            {/* 6. BEYOND CODING */}
            <JourneySection id="beyond" index="05">
              <Reveal direction="scale">
                <div className="rounded-3xl border border-[#E6E0D8] bg-white p-8 md:p-10 shadow-xs">
                  <div className="grid gap-10 md:grid-cols-12 items-center">
                    <div className="md:col-span-6">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#3F6A58]">
                        <Dumbbell className="h-3.5 w-3.5" /> Beyond Coding
                      </span>
                      <h2 className="mt-2 font-display text-3xl font-semibold text-[#1A1816] tracking-tight">
                        More than a <span className="text-[#6B4E71]">developer.</span>
                      </h2>
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C5650]">
                        Outside of shipping code, I&apos;m passionate about strength training, running,
                        and creating fitness content that encourages women to become stronger and more
                        confident.
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <motion.a
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                          href="https://instagram.com/keerthana_reddym"
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-4 py-2.5 text-xs font-medium text-[#F9F7F4] hover:bg-[#6B4E71] transition"
                        >
                          <Camera className="h-3.5 w-3.5" />
                          @keerthana_reddym
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </motion.a>

                        <motion.button
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() =>
                            setActiveCardIdx((prev) => (prev + 1) % CREATOR_CARDS.length)
                          }
                          className="rounded-full border border-[#D8D1C7] bg-[#F9F7F4] px-4 py-2.5 text-xs font-medium text-[#1A1816] hover:border-[#1A1816] transition"
                        >
                          Next Highlight ({activeCardIdx + 1}/{CREATOR_CARDS.length}) →
                        </motion.button>
                      </div>
                    </div>

                    {/* Layered Card Deck Visual */}
                    <div className="md:col-span-6 relative pt-4 pb-2">
                      <div className="pointer-events-none absolute inset-x-6 top-0 bottom-6 rounded-3xl border border-[#E6E0D8] bg-[#F2EDE6] rotate-2 opacity-70" />
                      <div className="pointer-events-none absolute inset-x-3 top-2 bottom-4 rounded-3xl border border-[#E6E0D8] bg-[#F6F2EC] -rotate-1 opacity-85" />

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeCardIdx}
                          initial={{ opacity: 0, x: 32, rotate: 3, scale: 0.96 }}
                          animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -32, rotate: -3, scale: 0.96 }}
                          transition={{ type: "spring", stiffness: 280, damping: 24 }}
                          whileHover={{ y: -4 }}
                          onClick={() =>
                            setActiveCardIdx((prev) => (prev + 1) % CREATOR_CARDS.length)
                          }
                          className="relative z-10 cursor-pointer rounded-3xl border border-[#DFD8CE] bg-[#F9F7F4] p-7 shadow-md hover:border-[#6B4E71]/60 transition-colors"
                        >
                          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest text-[#6B4E71]">
                            <span>{CREATOR_CARDS[activeCardIdx].badge}</span>
                            <span className="text-[#8C847A]">Tap card ↻</span>
                          </div>
                          <p className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#1A1816]">
                            {CREATOR_CARDS[activeCardIdx].stat}
                          </p>
                          <h3 className="mt-2 font-display text-base font-semibold text-[#1A1816]">
                            {CREATOR_CARDS[activeCardIdx].title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#5C5650]">
                            {CREATOR_CARDS[activeCardIdx].detail}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </Reveal>
            </JourneySection>

            {/* 7. CONTACT FOOTER */}
            <JourneySection id="contact" index="06" className="pb-20 text-center">
              <Reveal direction="scale">
                <SpotlightCard className="rounded-3xl border border-[#E6E0D8] bg-white px-6 py-14 shadow-xs">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B4E71]">
                      Get In Touch
                    </span>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1A1816] tracking-tight">
                      Let&apos;s build something <span className="text-[#6B4E71]">meaningful.</span>
                    </h2>
                    <p className="mx-auto mt-3 max-w-lg text-sm sm:text-base text-[#5C5650]">
                      Open to Software Engineering opportunities, AI collaborations, and thoughtful web builds.
                    </p>

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                      <motion.a
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="mailto:keerthanamannepu02@gmail.com"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-6 py-3 text-sm font-medium text-[#F9F7F4] hover:bg-[#6B4E71] transition shadow-md shadow-[#1A1816]/10"
                      >
                        <Mail className="h-4 w-4" />
                        Email Me
                      </motion.a>
                      <motion.a
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="https://github.com/keerthanamannepu02-star"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-white px-5 py-3 text-sm font-medium text-[#1A1816] hover:border-[#1A1816] transition"
                      >
                        <Code2 className="h-4 w-4" />
                        GitHub
                      </motion.a>
                      <motion.a
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-white px-5 py-3 text-sm font-medium text-[#1A1816] hover:border-[#1A1816] transition"
                      >
                        <Globe className="h-4 w-4" />
                        LinkedIn
                      </motion.a>
                      <motion.a
                        whileHover={{ y: -3, scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="https://instagram.com/keerthana_reddym"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#D8D1C7] bg-white px-5 py-3 text-sm font-medium text-[#1A1816] hover:border-[#1A1816] transition"
                      >
                        <Camera className="h-4 w-4" />
                        Instagram
                      </motion.a>
                    </div>

                    <p className="mt-10 flex items-center justify-center gap-1.5 text-xs text-[#8C847A]">
                      <MapPin className="h-3.5 w-3.5 text-[#6B4E71]" /> Hyderabad, India · Crafted by Keerthana Reddy
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            </JourneySection>
          </div>
        </main>
      </motion.div>
    </div>
  );
}