"use client";

import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  Menu,
  X,
  Zap,
  Code2,
  Database,
  Globe,
  Wrench,
  ChevronRight,
  Link,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const SKILLS = {
  Languages: { icon: Code2, items: ["Java", "C", "C++", "JavaScript"] },
  Web: { icon: Globe, items: ["HTML5", "CSS3", "React.js", "Next.js", "Node.js", "Express.js", "WordPress"] },
  Database: { icon: Database, items: ["MySQL", "MongoDB"] },
  Tools: { icon: Wrench, items: ["TailwindCSS", "Bootstrap", "Git"] },
};

const PROJECTS = [
  {
    title: "Velora — E-Commerce Website",
    description: "Full-featured online store with product listings, dynamic cart (add/remove items), and a complete checkout flow built with ReactJS.",
    tech: ["React.js"],
    color: "#3b82f6",
    github: "https://github.com/Lakshay7118/Velora-frontend",
    live: "https://velora-client.netlify.app/",
  },
  {
    title: "Admin Panel for Velora",
    description: "CRUD-based admin dashboard enabling administrators to manage products, users, and orders via a dynamic React interface and REST API backend.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    color: "#8b5cf6",
    github: "https://github.com/Lakshay7118/Velora-Admin",
    live: "https://velora-admin.netlify.app/",
  },
  {
    title: "Velora Backend",
    description: "REST API backend powering the Velora e-commerce platform — handles authentication, product management, orders, and database operations.",
    tech: ["Node.js", "Express.js", "MongoDB"],
    color: "#6366f1",
    github: "https://github.com/Lakshay7118/velora-backend",
    live: null,
  },
  {
    title: "Amazon Dashboard Panel",
    description: "Amazon-style admin panel featuring product management, order tracking, and sales analytics — built with Next.js for server-side rendering performance.",
    tech: ["Next.js"],
    color: "#f59e0b",
    github: "https://github.com/Lakshay7118/amazon",
    live: "https://amazon-clone321.netlify.app/",
  },
  {
    title: "WhatsApp Clone",
    description: "Real-time messaging application with user authentication, live chat functionality, and persistent message history stored in MongoDB. (In Progress)",
    tech: ["Next.js", "Node.js", "MongoDB"],
    color: "#10b981",
    github: "#",
    live: null,
  },
  {
    title: "Clothing Store Website",
    description: "E-commerce clothing store with product browsing, cart management, and a streamlined checkout flow built with vanilla JavaScript.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    color: "#ec4899",
    github: "#",
    live: "#",
  },
  {
    title: "Library Management System",
    description: "Desktop application to manage book inventory, user records, and borrowing/return transactions using Java and MySQL with a clean admin interface.",
    tech: ["Java", "MySQL"],
    color: "#ef4444",
    github: "#",
    live: null,
  },
];

const CERTIFICATIONS = [
  {
    title: "WordPress Website Development",
    issuer: "College Workshop",
    desc: "Hands-on training on WordPress installation, themes, and website creation.",
  },
  {
    title: "Web Development",
    issuer: "CodSoft",
    desc: "Built interactive web projects using HTML, CSS, and JavaScript.",
  },
];

const MARQUEE_SKILLS = [
  "React.js", "Node.js", "JavaScript", "Java", "MongoDB", "MySQL",
  "TailwindCSS", "Express.js", "HTML5", "CSS3", "Git", "WordPress",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center gap-3 mb-4"
    >
      <span className="label-line h-px w-6 md:w-8 bg-blue-500 block" />
      <span className="text-blue-400 text-xs font-mono tracking-[0.2em] uppercase">{children}</span>
    </motion.div>
  );
}

function SplitChars({ text, className }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <span key={i} className="split-char inline-block" style={{ willChange: "transform, opacity" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function MagneticButton({ children, className, ...props }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isHovering, setIsHovering] = useState(false);

  const heroRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const progressBarRef = useRef(null);
  const mainRef = useRef(null);
  const marqueeRef = useRef(null);

  const updateActiveSection = useCallback(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    const scrollY = window.scrollY;
    for (const section of sections) {
      const el = document.getElementById(section);
      if (el && scrollY >= el.offsetTop - 200) {
        setActiveSection(section);
        return;
      }
    }
    setActiveSection('home');
  }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress / 100})`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      if (!ticking) {
        requestAnimationFrame(() => {
          updateActiveSection();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [updateActiveSection]);

  useEffect(() => {
    let rafId;
    let mouseX = 0, mouseY = 0;
    let curX = 0, curY = 0;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      const target = e.target;
      const isInteractive = !!target.closest('a, button, .interactive');
      setIsHovering(isInteractive);
    };

    const animate = () => {
      curX += (mouseX - curX) * 0.15;
      curY += (mouseY - curY) * 0.15;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", move, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId);
    };
  }, []);

  useGSAP(() => {
    gsap.from(".hero-item", {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 1.2,
      ease: "power4.out",
    });
  }, { scope: heroRef });

  useGSAP(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-parallax", { y: 0, opacity: 1 }, {
        y: -140, opacity: 0, ease: "none",
        scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true }
      });
      gsap.fromTo(".hero-title", { scale: 1, filter: "blur(0px)", opacity: 1 }, {
        scale: 0.8, filter: "blur(10px)", opacity: 0.5, ease: "none",
        scrollTrigger: { trigger: "#home", start: "40% top", end: "bottom top", scrub: 1.2 }
      });

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          x: "-50%", ease: "none", duration: 15, repeat: -1
        });
      }

      gsap.utils.toArray(".about-line").forEach((el, i) => {
        gsap.from(el, {
          x: -70, opacity: 0, filter: "blur(8px)", duration: 1, delay: i * 0.15, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" }
        });
      });

      gsap.from(".about-card", {
        x: 70, scale: 0.9, opacity: 0, stagger: 0.12, duration: 0.8, ease: "back.out(1.2)",
        scrollTrigger: { trigger: ".about-cards-wrap", start: "top 80%" }
      });

      gsap.utils.toArray(".split-heading").forEach((heading) => {
        const chars = heading.querySelectorAll(".split-char");
        if (chars.length) {
          gsap.from(chars, {
            y: 60, opacity: 0, rotateX: -90, rotateY: 20, stagger: 0.03, duration: 0.8, ease: "back.out(1.5)",
            scrollTrigger: { trigger: heading, start: "top 88%" }
          });
        }
      });

      gsap.from(".skill-card-anim", {
        scale: 0.5, opacity: 0, y: 50, rotate: -5, stagger: 0.1, duration: 0.8, ease: "back.out(1.6)",
        scrollTrigger: { trigger: "#skills", start: "top 78%" }
      });

      gsap.utils.toArray(".project-card").forEach((card, i) => {
        gsap.from(card, {
          x: i % 2 === 0 ? -100 : 100, y: 50, rotationY: i % 2 === 0 ? 15 : -15,
          opacity: 0, duration: 1, ease: "power4.out",
          scrollTrigger: { trigger: card, start: "top 85%" }
        });
      });

      gsap.utils.toArray(".project-card").forEach((card) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 72%",
          end: "bottom 28%",
          onEnter: () => card.classList.add("card-active"),
          onLeave: () => card.classList.remove("card-active"),
          onEnterBack: () => card.classList.add("card-active"),
          onLeaveBack: () => card.classList.remove("card-active"),
        });
      });

      gsap.from(".cert-card", {
        y: 80, opacity: 0, clipPath: "inset(100% 0 0 0)", stagger: 0.2, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".cert-card", start: "top 86%" }
      });

      gsap.from(".contact-info", {
        x: -100, opacity: 0, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: "#contact", start: "top 78%" }
      });
      gsap.from(".contact-form", {
        x: 100, opacity: 0, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: "#contact", start: "top 78%" }
      });
      gsap.from(".form-input", {
        y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "power2.out",
        scrollTrigger: { trigger: ".contact-form", start: "top 75%" }
      });

      gsap.from("footer > div", {
        y: 60, scale: 0.95, opacity: 0, duration: 0.8, ease: "back.out(1.2)",
        scrollTrigger: { trigger: "footer", start: "top 95%" }
      });

      gsap.to(".glow-1", { y: 350, scale: 1.2, ease: "none", scrollTrigger: { scrub: 2, start: "top top", end: "bottom top" } });
      gsap.to(".glow-2", { y: -300, scale: 1.5, ease: "none", scrollTrigger: { scrub: 3, start: "top top", end: "bottom top" } });
      gsap.to(".glow-3", { y: 200, x: 100, ease: "none", scrollTrigger: { scrub: 1.5, start: "top top", end: "bottom top" } });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const skillsEntries = useMemo(() => Object.entries(SKILLS), []);

  return (
    <main
      ref={mainRef}
      className="bg-[#050508] text-white min-h-screen overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-200"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      <style>{`
        .card-active {
          border-color: rgba(59,130,246,0.3) !important;
          box-shadow: 0 0 50px rgba(59,130,246,0.1), 0 0 0 1px rgba(59,130,246,0.15);
          transform: translateY(-8px);
          will-change: transform, box-shadow;
        }
        .split-heading { perspective: 800px; overflow: visible; }
        .split-char { will-change: transform, opacity; }
        .hero-title, .hero-parallax { will-change: transform, filter, opacity; }
        .marquee-inner { will-change: transform; }
        .project-card, .skill-card-anim, .cert-card { will-change: transform, opacity; }
        .glow-1, .glow-2, .glow-3 { will-change: transform; }
        
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #050508; }
        ::-webkit-scrollbar-thumb { background: #1f2937; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #3b82f6; }
        
        @media (max-width: 768px) {
          .glow-1, .glow-2, .glow-3 { opacity: 0.3 !important; filter: blur(80px); }
        }
      `}</style>

      {/* Scroll Progress */}
      <div className="fixed top-0 left-0 z-[10000] h-[3px] w-full pointer-events-none">
        <div
          ref={progressBarRef}
          style={{
            transform: "scaleX(0)",
            transformOrigin: "left",
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6, #10b981)",
            height: "100%",
            width: "100%",
            boxShadow: "0 0 10px rgba(59,130,246,0.5)",
            willChange: "transform"
          }}
        />
      </div>

      {/* Custom Cursor (hidden on mobile) */}
      <motion.div
        ref={cursorRef}
        animate={{
          scale: isHovering ? 1.8 : 1,
          borderColor: isHovering ? "rgba(59,130,246,1)" : "rgba(59,130,246,0.5)",
          backgroundColor: isHovering ? "rgba(59,130,246,0.1)" : "transparent"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="fixed pointer-events-none z-[9998] w-10 h-10 rounded-full border border-blue-400/50 hidden lg:flex items-center justify-center will-change-transform"
        style={{ transform: "translate3d(-50%, -50%, 0)" }}
      />
      <motion.div
        ref={cursorDotRef}
        animate={{
          scale: isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1
        }}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-blue-400 hidden lg:block will-change-transform"
        style={{ transform: "translate3d(-50%, -50%, 0)" }}
      />

      {/* Glow Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden mix-blend-screen">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="glow-1 absolute rounded-full blur-[80px] md:blur-[120px]"
          style={{ left: "15%", top: "20%", width: "min(450px, 80vw)", height: "min(450px, 80vw)", background: "#3b82f6", transform: "translate(-50%,-50%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="glow-2 absolute rounded-full blur-[80px] md:blur-[120px]"
          style={{ left: "85%", top: "60%", width: "min(450px, 80vw)", height: "min(450px, 80vw)", background: "#8b5cf6", transform: "translate(-50%,-50%)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="glow-3 absolute rounded-full blur-[80px] md:blur-[120px]"
          style={{ left: "50%", top: "80%", width: "min(450px, 80vw)", height: "min(450px, 80vw)", background: "#10b981", transform: "translate(-50%,-50%)" }}
        />
      </div>

      {/* Grain */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02] md:opacity-[0.04] z-10 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px",
        }}
      />

      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 px-4 py-4">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`max-w-5xl mx-auto flex justify-between items-center px-4 md:px-6 py-2 md:py-3 rounded-2xl border transition-all duration-500 ${scrolled
              ? "bg-black/70 backdrop-blur-2xl border-white/10 shadow-lg shadow-black/40"
              : "bg-white/[0.03] border-white/5"
            }`}
        >
          <a href="#home" className="flex items-center gap-2 font-bold text-base md:text-lg tracking-tight group">
            <motion.span
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.4 }}
              className="w-6 h-6 md:w-7 md:h-7 bg-blue-500 rounded-lg flex items-center justify-center overflow-hidden relative"
            >
              <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-white relative z-10" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.span>
            <span>LM</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`px-3 lg:px-4 py-1.5 rounded-lg text-sm transition-all duration-300 relative overflow-hidden group ${activeSection === link.href.slice(1)
                    ? "text-white bg-white/10"
                    : "text-gray-400 hover:text-white"
                  }`}
              >
                <span className="relative z-10">{link.name}</span>
                {activeSection !== link.href.slice(1) && (
                  <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                )}
              </motion.a>
            ))}
          </div>

          <motion.a
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/resume.pdf"
            className="hidden md:flex items-center gap-2 text-sm px-4 py-1.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl transition-all font-medium shadow-lg shadow-blue-500/25 relative overflow-hidden group"
          >
            <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
            <Download className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            <span>Resume</span>
          </motion.a>

          <button className="md:hidden p-1 interactive" onClick={() => setMenuOpen(!menuOpen)}>
            <motion.div animate={{ rotate: menuOpen ? 90 : 0 }} transition={{ duration: 0.3 }}>
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.div>
          </button>
        </motion.nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, height: "auto", filter: "blur(0px)" }}
              exit={{ opacity: 0, height: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="max-w-5xl mx-auto mt-2 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden md:hidden shadow-2xl"
            >
              <div className="p-4 space-y-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 py-3 px-4 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl transition-all"
                  >
                    <ChevronRight className="w-4 h-4 text-blue-500" />
                    <span className="font-medium">{link.name}</span>
                  </motion.a>
                ))}
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: NAV_LINKS.length * 0.05 }}
                  href="/resume.pdf"
                  className="flex items-center gap-2 py-3 px-4 mt-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 hover:text-blue-300 rounded-xl transition-all font-medium"
                >
                  <Download className="w-4 h-4" /> Download Resume
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section
        ref={heroRef}
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-4 sm:px-6 pt-20 md:pt-24 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px md:60px 60px",
        }} />

        <div className="hero-parallax flex flex-col items-center relative z-10 w-full max-w-4xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hero-item inline-flex items-center gap-2 mb-6 md:mb-8 px-4 md:px-5 py-1.5 md:py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-xs md:text-sm text-gray-300 shadow-lg shadow-black/20"
          >
            <span className="relative flex h-2 w-2 md:h-2.5 md:w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 md:h-2.5 md:w-2.5 bg-green-500"></span>
            </span>
            Available for opportunities
          </motion.div>

          <h1 className="hero-item hero-title text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[1.1] mb-4 md:mb-6 px-2">
            <span className="block">Lakshya</span>
            <motion.span
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              style={{
                backgroundSize: "200% auto",
                backgroundImage: "linear-gradient(to right, #3b82f6, #8b5cf6, #10b981, #3b82f6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}
            >
              Mehra
            </motion.span>
          </h1>

          <p className="hero-item text-lg sm:text-xl md:text-2xl text-gray-400 mb-3 md:mb-4 max-w-2xl mx-auto font-light px-4">
            Full Stack Developer & CS Undergraduate
          </p>
          <p className="hero-item text-xs md:text-sm text-gray-500 mb-8 md:mb-12 flex items-center justify-center gap-2 font-mono">
            <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" /> Ajmer, Rajasthan
          </p>

          <div className="hero-item flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 w-full px-4 sm:w-auto">
            <MagneticButton className="w-full sm:w-auto">
              <a href="#projects" className="group flex items-center justify-center gap-2 px-6 md:px-8 py-3 md:py-3.5 bg-white text-black rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors shadow-xl shadow-white/10 w-full sm:w-auto">
                View Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </MagneticButton>
            <MagneticButton className="w-full sm:w-auto">
              <a href="#contact" className="block px-6 md:px-8 py-3 md:py-3.5 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm w-full sm:w-auto text-center">
                Get In Touch
              </a>
            </MagneticButton>
          </div>
        </div>

        <motion.div
          className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 interactive cursor-pointer"
          animate={{ y: [0, 10, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <div className="w-5 h-8 md:w-6 md:h-10 rounded-full border-2 border-white/20 flex justify-center pt-1.5 md:pt-2 hover:border-white/40 transition-colors">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-1 h-1.5 md:w-1.5 md:h-2 bg-white/60 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="py-8 md:py-10 border-y border-white/10 overflow-hidden bg-blue-900/5 -rotate-2 scale-105 my-10 md:my-12 shadow-2xl backdrop-blur-sm max-w-[100vw]">
        <div ref={marqueeRef} className="marquee-inner flex gap-8 md:gap-12 whitespace-nowrap" style={{ width: "max-content" }}>
          {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, i) => (
            <motion.span
              whileHover={{ scale: 1.1, color: "#fff" }}
              key={i}
              className="flex items-center gap-3 md:gap-4 text-gray-400 text-sm md:text-base font-mono uppercase tracking-wider md:tracking-widest transition-colors cursor-default"
            >
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-blue-500 flex-shrink-0 animate-pulse" />
              {skill}
            </motion.span>
          ))}
        </div>
      </div>

      {/* About */}
      <section id="about" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 relative">
        <div className="absolute top-1/2 -right-64 w-64 md:w-96 h-64 md:h-96 bg-blue-600/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

        <SectionLabel>About Me</SectionLabel>
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative z-10">
            <h2 className="split-heading text-4xl sm:text-5xl font-black mb-6 md:mb-8 leading-[1.1]">
              <SplitChars text="Building things" className="block" />
              <SplitChars text="for the web." className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400" />
            </h2>
            <div className="space-y-5 md:space-y-6 text-base md:text-lg">
              <p className="about-line text-gray-300 leading-relaxed font-light">
                I'm a B.Tech Computer Science student at Aryabhatta College, Ajmer (2022–2026)
                with a strong focus on web development and software engineering. I enjoy building
                end-to-end applications that solve real problems.
              </p>
              <p className="about-line text-gray-300 leading-relaxed font-light">
                From Java-based desktop tools to React-powered dashboards, I love working across
                the stack. I'm always learning and actively looking for opportunities to grow as a developer.
              </p>
            </div>
          </div>

          <div className="about-cards-wrap grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 relative z-10">
            {[
              { label: "Degree", value: "B.Tech in CSE" },
              { label: "University", value: "Aryabhatta College" },
              { label: "Graduation", value: "2026" },
              { label: "Focus", value: "Full Stack Dev" },
            ].map((item, idx) => (
              <motion.div
                whileHover={{ y: -5, scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
                key={item.label}
                className={`about-card p-4 md:p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm shadow-xl ${idx === 1 || idx === 3 ? 'sm:translate-y-6' : ''}`}
              >
                <span className="block text-xs text-blue-400 mb-1 md:mb-2 font-mono uppercase tracking-wider">{item.label}</span>
                <span className="block text-sm md:text-base font-medium text-white">{item.value}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 relative">
        <div className="absolute top-1/3 -left-64 w-64 md:w-96 h-64 md:h-96 bg-emerald-600/10 rounded-full blur-[80px] md:blur-[100px] pointer-events-none" />

        <div className="text-center md:text-left flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-4 md:gap-6">
          <div>
            <SectionLabel>Technical Skills</SectionLabel>
            <h2 className="split-heading text-4xl sm:text-5xl font-black">
              <SplitChars text="What I work with" />
            </h2>
          </div>
          <p className="text-gray-400 max-w-sm text-center md:text-right text-sm md:text-base">
            Exploring new technologies and frameworks to build scalable applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {skillsEntries.map(([category, { icon: Icon, items }]) => (
            <motion.div
              whileHover={{ y: -10, rotateX: 5, rotateY: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              key={category}
              className="skill-card-anim group p-5 md:p-6 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent hover:border-white/20 transition-colors relative overflow-hidden h-full flex flex-col shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-24 md:w-32 h-24 md:h-32 bg-blue-500/10 rounded-full blur-[30px] md:blur-[40px] -mr-8 -mt-8 md:-mr-10 md:-mt-10 group-hover:bg-blue-500/20 transition-colors" />

              <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6 relative z-10">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/30"
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-blue-400" />
                </motion.div>
                <span className="font-bold text-base md:text-lg text-white tracking-wide">{category}</span>
              </div>
              <div className="flex flex-wrap gap-2 md:gap-2.5 relative z-10 mt-auto">
                {items.map((skill) => (
                  <motion.span
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.15)" }}
                    key={skill}
                    className="px-2.5 md:px-3.5 py-1 md:py-1.5 text-xs font-medium rounded-lg bg-white/5 border border-white/10 text-gray-300 transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 relative">
        <SectionLabel>Projects</SectionLabel>
        <h2 className="split-heading text-4xl sm:text-5xl font-black mb-12 md:mb-16">
          <SplitChars text="Things I've built" />
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              className="project-card group relative p-6 md:p-8 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-500 overflow-hidden"
              whileHover={{ y: -8 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1 opacity-60 transition-all duration-500 group-hover:h-2 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, ${project.color}40, ${project.color}, ${project.color}40)` }}
              />
              <div
                className="absolute -right-20 -bottom-20 w-48 md:w-64 h-48 md:h-64 rounded-full blur-[60px] md:blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                style={{ background: project.color }}
              />

              <div className="flex items-start justify-between mb-4 md:mb-6 relative z-10">
                <div
                  className="w-10 h-10 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-lg md:text-xl font-black shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}30, ${project.color}10)`,
                    color: project.color,
                    border: `1px solid ${project.color}40`,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="flex gap-2 md:gap-3">
                  <motion.a
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    href={project.github}
                    target={project.github !== "#" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    title="GitHub Repository"
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border transition-colors ${project.github !== "#"
                        ? "bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/15 hover:border-white/30"
                        : "bg-white/[0.02] border-white/5 text-gray-600 cursor-not-allowed"
                      }`}
                  >
                    <svg viewBox="0 0 24 24" width="14" height="14" className="md:w-4 md:h-4" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </motion.a>
                  {project.live && project.live !== "#" && (
                    <motion.a
                      whileHover={{ scale: 1.2, rotate: -10 }}
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Live Project"
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/15 transition-colors border border-white/10 hover:border-white/30"
                    >
                      <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    </motion.a>
                  )}
                </div>
              </div>

              <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 relative z-10 group-hover:text-white transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 md:mb-8 relative z-10 group-hover:text-gray-300 transition-colors">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 md:gap-2 relative z-10">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 md:px-3 py-1 text-xs rounded-lg font-mono font-medium"
                    style={{
                      background: project.color + "15",
                      color: project.color,
                      border: `1px solid ${project.color}30`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 md:py-24 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center flex flex-col items-center mb-12 md:mb-16">
          <SectionLabel>Certifications</SectionLabel>
          <h2 className="split-heading text-4xl sm:text-5xl font-black">
            <SplitChars text="Credentials" />
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 md:gap-6">
          {CERTIFICATIONS.map((cert) => (
            <motion.div
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
              key={cert.title}
              className="cert-card p-5 md:p-6 rounded-3xl border border-white/10 bg-white/[0.02] flex gap-4 md:gap-5 items-start relative overflow-hidden"
            >
              <div className="absolute -right-10 -top-10 text-7xl md:text-9xl text-white/[0.02] font-black pointer-events-none rotate-12">
                #
              </div>
              <motion.div
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="mt-1 w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-500/15 flex-shrink-0 flex items-center justify-center border border-blue-500/20 relative z-10"
              >
                <span className="text-blue-400 text-base md:text-lg font-bold">✓</span>
              </motion.div>
              <div className="relative z-10">
                <h4 className="font-bold text-base md:text-lg mb-1">{cert.title}</h4>
                <p className="text-xs md:text-sm text-blue-400 font-medium mb-2 md:mb-3">{cert.issuer}</p>
                <p className="text-xs md:text-sm text-gray-400 leading-relaxed font-light">{cert.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 md:py-28 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex justify-center"><SectionLabel>Contact</SectionLabel></div>
          <h2 className="split-heading text-4xl sm:text-5xl font-black mb-4 md:mb-6">
            <SplitChars text="Let's work together" />
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-lg mx-auto font-light px-4">
            I'm open to internships, freelance projects, and full-time opportunities. Drop me a message and let's discuss!
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 bg-white/[0.02] p-6 md:p-8 lg:p-12 rounded-[2rem] md:rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />

          <div className="contact-info md:col-span-5 space-y-6 md:space-y-8 relative z-10">
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Get in Touch</h3>
            {[
              { icon: Mail, label: "Email", value: "lakshyamehra321@gmail.com", href: "mailto:lakshyamehra321@gmail.com" },
              { icon: Phone, label: "Phone", value: "+91 6376245999", href: "tel:+916376245999" },
              { icon: MapPin, label: "Location", value: "Ajmer, Rajasthan", href: null },
              { icon: Link, label: "LinkedIn", value: "Connect with me", href: "https://www.linkedin.com/in/lakshya-mehra321/" },
            ].map(({ icon: Icon, label, value, href }) => (
              <motion.div
                whileHover={{ x: 10 }}
                key={label}
                className="flex items-center gap-4 md:gap-5 group"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 transition-colors">
                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 mb-1 font-mono uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm md:text-base font-medium text-white hover:text-blue-400 transition-colors break-all">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm md:text-base font-medium text-white">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <form className="contact-form md:col-span-7 space-y-4 md:space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <div className="form-input">
                <label className="text-xs font-mono uppercase text-gray-500 block mb-2 px-1">Name</label>
                <input type="text" placeholder="John Doe"
                  className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/50 focus:bg-white/5 placeholder-gray-600 transition-all font-medium" />
              </div>
              <div className="form-input">
                <label className="text-xs font-mono uppercase text-gray-500 block mb-2 px-1">Email</label>
                <input type="email" placeholder="john@example.com"
                  className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/50 focus:bg-white/5 placeholder-gray-600 transition-all font-medium" />
              </div>
            </div>
            <div className="form-input">
              <label className="text-xs font-mono uppercase text-gray-500 block mb-2 px-1">Subject</label>
              <input type="text" placeholder="What's this about?"
                className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/50 focus:bg-white/5 placeholder-gray-600 transition-all font-medium" />
            </div>
            <div className="form-input">
              <label className="text-xs font-mono uppercase text-gray-500 block mb-2 px-1">Message</label>
              <textarea rows={5} placeholder="Tell me about your project..."
                className="w-full px-4 md:px-5 py-3 md:py-3.5 bg-black/40 border border-white/10 rounded-xl text-sm focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/50 focus:bg-white/5 placeholder-gray-600 transition-all resize-none font-medium" />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="form-input w-full flex items-center justify-center gap-2 md:gap-3 py-3.5 md:py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 rounded-xl text-base font-bold transition-all shadow-lg shadow-blue-500/25 mt-2"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" /> Send Message
            </motion.button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 md:py-12 px-4 sm:px-6 bg-black/50 backdrop-blur-md relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 text-center md:text-left">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 font-bold text-base md:text-lg"
          >
            <span className="w-7 h-7 md:w-8 md:h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-white" />
            </span>
            Lakshya Mehra
          </motion.div>
          <p className="text-xs md:text-sm text-gray-500 font-medium">
            © {new Date().getFullYear()} Lakshya Mehra · Built with Next.js, Framer Motion & GSAP
          </p>
          <div className="flex gap-3 md:gap-4">
            <motion.a whileHover={{ y: -3, color: "#fff" }} href="https://www.linkedin.com/in/lakshya-mehra321/" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-colors border border-white/10">
              <Link className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </motion.a>
            <motion.a whileHover={{ y: -3, color: "#fff" }} href="mailto:lakshyamehra321@gmail.com" className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 transition-colors border border-white/10">
              <Mail className="w-3.5 h-3.5 md:w-4 md:h-4" />
            </motion.a>
          </div>
        </div>
      </footer>
    </main>
  );
}