import React, { useEffect, useRef, useState, useLayoutEffect } from 'react';
import { ArrowRight, Activity, Terminal, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// --- Micro UI Components ---

const MagneticButton = ({ children, href, className = "", color = "bg-plasma", textColor = "text-void" }) => {
  return (
    <a href={href} className={`btn-magnetic ${className} group rounded-full font-data uppercase tracking-widest text-xs font-bold px-6 py-3`}>
      <span className={`btn-bg ${color}`}></span>
      <span className={`btn-text block transition-colors duration-300 ${textColor} group-hover:text-midnight`}>
        {children}
      </span>
    </a>
  );
};

// Card 1: Diagnostic Shuffler (Narrative Extraction)
const DiagnosticShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, title: 'Liabilities', color: 'border-red-900/50 bg-red-900/10 text-red-400' },
    { id: 2, title: 'Career Gaps', color: 'border-yellow-900/50 bg-yellow-900/10 text-yellow-400' },
    { id: 3, title: 'Strategic Assets', color: 'border-teal/50 bg-teal/10 text-teal' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const newCards = [...prev];
        newCards.unshift(newCards.pop());
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full flex items-center justify-center mt-6">
      {cards.map((card, idx) => {
        // Calculate offset based on array position
        const isTop = idx === 0;
        const translateY = idx * 15;
        const scale = 1 - (idx * 0.05);
        const zIndex = 3 - idx;
        const opacity = 1 - (idx * 0.2);

        return (
          <div
            key={card.id}
            className={`absolute w-[80%] p-4 rounded-xl border backdrop-blur-sm transition-all duration-700 font-data text-xs text-center flex items-center justify-center shadow-2xl ${card.color}`}
            style={{
              transform: `translateY(${translateY}px) scale(${scale})`,
              zIndex,
              opacity,
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
          >
            {card.title} {isTop && <Activity className="w-3 h-3 ml-2 inline-block animate-pulse" />}
          </div>
        );
      })}
    </div>
  );
};

// Card 2: Strategic Network Sync (Transition Systems)
const StrategicNetworkSync = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Direct Pitch: VP Engineering', time: 'Just now', status: 'Delivered' },
    { id: 2, text: 'Bypassing ATS Gatekeeper', time: '2m ago', status: 'Success' },
    { id: 3, text: 'Network Map Expanding...', time: '5m ago', status: 'Processing' }
  ]);

  useEffect(() => {
    const cycle = setInterval(() => {
      setNotifications(prev => {
        const next = [...prev];
        const last = next.pop();
        next.unshift({ ...last, time: 'Just now' }); // Simple pseudo-cycle
        return next;
      });
    }, 4000);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="mt-6 p-4 rounded-xl bg-navy/20 border border-teal/20 h-48 flex flex-col relative overflow-hidden shadow-inner">
      <div className="flex items-center justify-between mb-4 border-b border-teal/10 pb-2">
        <span className="font-body font-medium text-[10px] text-cloudWhite/60 uppercase tracking-widest">Active Outreach</span>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {notifications.map((note, i) => (
          <div key={note.id} className="flex flex-col gap-1 transition-all duration-500 ease-in-out" style={{ opacity: 1 - (i * 0.3), transform: `translateY(${i * 2}px)` }}>
            <div className="flex justify-between items-center">
              <span className="font-body text-xs text-cloudWhite">{note.text}</span>
              <span className="font-data text-[9px] text-teal">{note.status}</span>
            </div>
            <span className="font-body text-[9px] text-cloudWhite/40">{note.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Card 3: Cursor Protocol Scheduler (Market Leverage)
const CursorProtocolScheduler = () => {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const [activeDay, setActiveDay] = useState(-1);
  const cursorRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      // Starting position
      tl.set(cursorRef.current, { x: 0, y: 150, opacity: 0 });

      // Move to Wednesday (index 3)
      tl.to(cursorRef.current, { x: 120, y: 40, opacity: 1, duration: 1, ease: 'power2.inOut' });
      // Click simulation
      tl.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
      tl.call(() => setActiveDay(3));
      tl.to(cursorRef.current, { scale: 1, duration: 0.1 });

      // Move to Save
      tl.to(cursorRef.current, { x: 200, y: 120, duration: 0.8, delay: 0.5, ease: 'power2.inOut' });
      tl.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
      // Fade out
      tl.to(cursorRef.current, { opacity: 0, scale: 1, duration: 0.3, delay: 0.2 });
      tl.call(() => setActiveDay(-1));

    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="mt-6 relative h-48 border border-graphite rounded-xl bg-graphite/20 p-4">
      <div className="flex justify-between w-full mb-8">
        {days.map((d, i) => (
          <div key={i} className={`w-6 h-6 rounded flex items-center justify-center font-data text-[10px] transition-colors duration-300 ${activeDay === i ? 'bg-gold text-void font-bold scale-110' : 'bg-void text-ghost/40'}`}>
            {d}
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-4 bg-plasma text-void font-data text-[10px] px-3 py-1 rounded-sm flex items-center gap-1">
        SYS.NEGOTIATE
      </div>

      {/* SVG Cursor */}
      <svg ref={cursorRef} className="absolute w-6 h-6 text-ghost z-10 filter drop-shadow-md" viewBox="0 0 24 24" fill="currentColor" stroke="none">
        <path d="M4 2l6.11 20.24 3.65-8.08 8.1-3.61L4 2z" />
      </svg>
    </div>
  );
};


// --- Main Application ---

export default function App() {
  const appRef = useRef();

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {

      // Navbar Morph 
      ScrollTrigger.create({
        trigger: ".hero-section",
        start: "bottom top",
        onEnter: () => gsap.to(".navbar", {
          backgroundColor: "rgba(10,10,20,0.6)",
          borderColor: "rgba(123,97,255,0.3)",
          backdropFilter: "blur(20px)",
          color: "#7B61FF",
          duration: 0.5
        }),
        onLeaveBack: () => gsap.to(".navbar", {
          backgroundColor: "transparent",
          borderColor: "transparent",
          backdropFilter: "blur(0px)",
          color: "#F0EFF4",
          duration: 0.5
        })
      });

      // Hero Elements reveal
      gsap.from(".hero-reveal", {
        y: 40,
        opacity: 0,
        stagger: 0.08,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.2
      });

      // Manifesto Reveal (SplitText simulation by wrapping spans)
      gsap.utils.toArray('.manifesto-reveal').forEach(line => {
        gsap.from(line, {
          scrollTrigger: {
            trigger: line,
            start: "top 80%"
          },
          y: 40,
          opacity: 0,
          duration: 1.2,
          ease: "power3.out"
        });
      });

      // Sticky Stacking Archive (Protocol)
      const stackCards = gsap.utils.toArray('.stack-card');
      stackCards.forEach((card, index) => {
        if (index === stackCards.length - 1) return; // Skip last card
        ScrollTrigger.create({
          trigger: card,
          start: "top 15%",
          endTrigger: ".protocol-end",
          end: "top center",
          pin: true,
          pinSpacing: false,
        });

        // Scale and blur as next card comes up
        const nextCard = stackCards[index + 1];
        if (nextCard) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: nextCard,
              start: "top 60%", // When next card is halfway up
              end: "top 15%",
              scrub: true,
            },
            scale: 0.9,
            filter: "blur(10px)",
            opacity: 0.4,
            ease: "none"
          });
        }
      });

    }, appRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={appRef} className="w-full relative">

      {/* A. NAVBAR */}
      <div className="fixed top-6 left-0 w-full flex justify-center z-50 px-4 pointer-events-none">
        <nav className="navbar pointer-events-auto rounded-full px-6 py-4 flex items-center justify-between gap-8 md:gap-16 border border-transparent transition-colors text-ghost">
          <a href="/" className="font-heading font-bold uppercase tracking-tight text-lg nav-link flex items-center gap-2">
            <div className="w-2 h-2 bg-plasma rounded-sm shadow-[0_0_10px_#7B61FF]"></div>
            Waypoint
          </a>
          <div className="hidden md:flex items-center gap-8 font-data text-xs uppercase tracking-widest">
            <a href="#features" className="nav-link">Methodology</a>
            <a href="#protocol" className="nav-link">Systems</a>
            <a href="#pricing" className="nav-link">Access</a>
          </div>
          <MagneticButton href="login.html" color="bg-ghost" textColor="text-void">Portal Login</MagneticButton>
        </nav>
      </div>

      {/* B. HERO SECTION */}
      <section className="hero-section min-h-[100dvh] w-full relative flex flex-col justify-center bg-navy pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Background Gradient & Star Field Concept */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy via-[#0A2640] to-midnight" />
        {/* Subtle radial glow to draw eye to center */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(93,173,226,0.1)_0%,transparent_60%)] pointer-events-none" />

        {/* CSS Shooting Stars */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="star" style={{ top: '20%', left: '80%', animationDelay: '0s' }}></div>
          <div className="star" style={{ top: '40%', left: '60%', animationDelay: '2s' }}></div>
          <div className="star" style={{ top: '10%', left: '40%', animationDelay: '3.5s' }}></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex flex-col items-start md:w-[80%] lg:w-[70%]">

          {/* Top Indicators - Moved from terminal style to elegant dashboard */}
          <div className="hero-reveal flex items-center gap-6 md:gap-8 mb-8 md:mb-12 border-l border-teal/40 pl-5">
            <div className="flex flex-col">
              <span className="font-body text-[10px] text-cloudWhite/50 uppercase tracking-[0.2em] mb-1">Status</span>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                <span className="font-body text-xs text-cloudWhite font-medium">Online</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-body text-[10px] text-cloudWhite/50 uppercase tracking-[0.2em] mb-1">Target</span>
              <span className="font-body text-xs text-cloudWhite font-medium">C-Suite</span>
            </div>
          </div>

          {/* Main Headline - Fixed overlapping by ensuring relative/block layout with proper margins and line-heights */}
          <div className="flex flex-col gap-4 md:gap-6 mb-10 md:mb-12 relative z-20">
            <h1 className="hero-reveal font-heading font-semibold text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] md:leading-[1.05] tracking-tight text-cloudWhite">
              Navigate Recovery.<br /> Reignite Careers.
            </h1>
          </div>

          {/* Subheadline - Changed to Inter */}
          <p className="hero-reveal font-body text-base md:text-xl text-cloudWhite/80 max-w-2xl mb-12 md:mb-16 leading-relaxed">
            Accelerating the return to competitive, high-level employment for executives in recovery through data-driven reputation management and unshakeable systems.
          </p>

          {/* CTA */}
          <div className="hero-reveal relative z-30">
            <MagneticButton href="#features" color="bg-gold" textColor="text-midnight font-bold" className="text-sm px-8 py-4 bg-gold shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_40px_rgba(212,175,55,0.7)] transition-shadow duration-300">
              Initiate Sequence
            </MagneticButton>
          </div>
        </div>

        {/* Decorative subtle structural lines */}
        <div className="absolute left-16 top-0 bottom-0 w-[1px] bg-cloudWhite/5 hidden lg:block pointer-events-none" />
        <div className="absolute right-16 top-0 bottom-0 w-[1px] bg-cloudWhite/5 hidden lg:block pointer-events-none" />
      </section>

      {/* C. FEATURES */}
      <section id="features" className="w-full bg-void py-32 px-8 md:px-16 border-t border-graphite relative overflow-hidden">
        {/* Glowing ambient orb */}
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-plasma/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-20">
            <h2 className="font-heading text-4xl md:text-5xl text-ghost tracking-tight flex items-center gap-4">
              <span className="font-data text-plasma text-xl">01</span> Core Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-void border border-graphite rounded-4xl p-8 shadow-2xl relative group overflow-hidden transition-colors hover:border-plasma/30">
              <div className="flex justify-between items-start mb-6">
                <span className="font-data text-teal text-xs">[ 001 ]</span>
                <CheckCircle2 className="w-5 h-5 text-ghost/20 group-hover:text-plasma transition-colors" />
              </div>
              <h3 className="font-heading text-2xl mb-3 text-ghost">Narrative Extraction</h3>
              <p className="font-body text-sm text-ghost/60">We engineer your professional story to weaponize your recovery journey.</p>
              <DiagnosticShuffler />
            </div>

            {/* Card 2 */}
            <div className="bg-void border border-graphite rounded-4xl p-8 shadow-2xl relative group overflow-hidden transition-colors hover:border-plasma/30 mt-0 md:mt-12">
              <div className="flex justify-between items-start mb-6">
                <span className="font-data text-teal text-xs">[ 002 ]</span>
                <CheckCircle2 className="w-5 h-5 text-ghost/20 group-hover:text-plasma transition-colors" />
              </div>
              <h3 className="font-heading text-2xl mb-3 text-ghost">Transition Systems</h3>
              <p className="font-body text-sm text-ghost/60">Deploy an automated outreach ecosystem that bypasses HR algorithms.</p>
              <StrategicNetworkSync />
            </div>

            {/* Card 3 */}
            <div className="bg-void border border-graphite rounded-4xl p-8 shadow-2xl relative group overflow-hidden transition-colors hover:border-plasma/30 mt-0 md:mt-24">
              <div className="flex justify-between items-start mb-6">
                <span className="font-data text-teal text-xs">[ 003 ]</span>
                <CheckCircle2 className="w-5 h-5 text-ghost/20 group-hover:text-plasma transition-colors" />
              </div>
              <h3 className="font-heading text-2xl mb-3 text-ghost">Market Leverage</h3>
              <p className="font-body text-sm text-ghost/60">Eradicate the stigma tax through aggressive salary negotiation frameworks.</p>
              <CursorProtocolScheduler />
            </div>
          </div>
        </div>
      </section>

      {/* D. PHILOSOPHY / MANIFESTO */}
      <section className="w-full relative py-40 md:py-60 px-8 flex flex-col items-center justify-center text-center overflow-hidden bg-void">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed opacity-10 mix-blend-screen"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void via-transparent to-void"></div>

        <div className="relative z-10 max-w-5xl">
          <p className="manifesto-reveal font-body text-xl md:text-2xl text-ghost/50 mb-8 max-w-2xl mx-auto">
            Most career coaches focus on resume keywords and generic advice.
          </p>
          <h2 className="manifesto-reveal font-heading text-4xl md:text-7xl font-bold tracking-tight text-ghost leading-[1.1]">
            We focus on absolute <br />
            <span className="font-drama italic text-plasma text-[1.2em] font-normal inline-block mt-4">Systemic Reintegration.</span>
          </h2>
        </div>
      </section>

      {/* E. PROTOCOL - Sticky Stacking Archive */}
      <section id="protocol" className="w-full bg-void py-24 px-4 md:px-0 relative mb-48">
        <div className="max-w-5xl mx-auto protocol-container">

          <div className="mb-20 px-4 md:px-16">
            <h2 className="font-heading text-4xl md:text-5xl text-ghost tracking-tight flex items-center gap-4">
              <span className="font-data text-plasma text-xl">02</span> The Protocol
            </h2>
          </div>

          <div className="relative w-full">
            {/* Step 1 */}
            <div className="stack-card sticky top-32 w-full h-[60vh] md:h-[500px] bg-graphite rounded-5xl border border-graphite p-8 md:p-16 flex flex-col justify-between shadow-2xl mb-8 overflow-hidden z-10">
              <div className="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] border border-white/5 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-[200px] h-[200px] border border-plasma/20 rounded-full"></div>
              </div>
              <span className="font-data text-teal text-xl">PHASE_01</span>
              <div className="max-w-xl relative z-10">
                <h3 className="font-heading text-4xl text-ghost mb-6">Identity Re-architecture</h3>
                <p className="font-body text-lg text-ghost/70">Analyze existing career assets, flag toxic data points, and re-engineer the public narrative to ensure airtight corporate optics.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="stack-card sticky top-36 w-full h-[60vh] md:h-[500px] bg-navy border border-navy p-8 md:p-16 flex flex-col justify-between shadow-2xl mb-8 overflow-hidden z-20">
              <svg className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />
                <rect width="100%" height="2" fill="#5DADE2" className="animate-[scan_3s_linear_infinite]" />
              </svg>
              <style>{`@keyframes scan { 0% { transform: translateY(0); } 100% { transform: translateY(500px); } }`}</style>

              <span className="font-data text-teal text-xl relative z-10">PHASE_02</span>
              <div className="max-w-xl relative z-10">
                <h3 className="font-heading text-4xl text-ghost mb-6">Target Acquisition</h3>
                <p className="font-body text-lg text-ghost/70">Deploy automated multi-channel networking protocols. We bypass the application black hole and target C-Suite decision-makers directly.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="stack-card sticky top-40 w-full h-[60vh] md:h-[500px] bg-[#0d0d18] border border-plasma/30 p-8 md:p-16 flex flex-col justify-between shadow-2xl overflow-hidden z-30">
              <svg className="absolute bottom-10 right-10 w-64 h-32 text-plasma/40" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M0 50 L50 50 L60 20 L80 80 L90 50 L200 50" strokeDasharray="300" strokeDashoffset="300" className="animate-[draw_2s_ease-out_infinite]" />
              </svg>
              <style>{`@keyframes draw { to { stroke-dashoffset: 0; } }`}</style>

              <span className="font-data text-plasma text-xl relative z-10">PHASE_03</span>
              <div className="max-w-xl relative z-10">
                <h3 className="font-heading text-4xl text-ghost mb-6">Value Extraction</h3>
                <p className="font-body text-lg text-ghost/70">Execute advanced interview control tactics and rigorous salary negotiation to secure premium compensation packages without compromise.</p>
              </div>
            </div>

            {/* End trigger marker */}
            <div className="protocol-end h-1 w-full"></div>
          </div>
        </div>
      </section>

      {/* F. PRICING / MEMBERSHIP */}
      <section id="pricing" className="w-full bg-void py-32 px-8 md:px-16 border-t border-graphite relative">
        <div className="max-w-7xl mx-auto w-full">
          <div className="mb-20 text-center">
            <h2 className="font-heading text-4xl md:text-5xl text-ghost tracking-tight mb-4">
              Access the Network
            </h2>
            <p className="font-data text-plasma text-sm uppercase tracking-widest">Ascension Matrix</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
            {/* Tier 1 */}
            <div className="bg-graphite/40 rounded-4xl p-10 border border-graphite hover:border-ghost/20 transition-colors">
              <span className="font-data text-teal text-xs mb-4 block">L_01 / DIY</span>
              <h3 className="font-heading text-3xl mb-2 text-ghost">Comeback OS</h3>
              <p className="font-body text-sm text-ghost/60 mb-8 h-10">The foundational asynchronous digital infrastructure.</p>
              <div className="w-full h-[1px] bg-white/10 mb-8"></div>
              <ul className="space-y-4 mb-10 font-body text-sm text-ghost/80">
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> 11 Video Modules</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> Markdown Template Library</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> 90-Day Transition Blueprint</li>
              </ul>
              <MagneticButton href="course.html" color="bg-white/10" textColor="text-ghost" className="w-full rounded-2xl">Initialize</MagneticButton>
            </div>

            {/* Tier 2 (POPPED) */}
            <div className="bg-plasma/10 rounded-5xl p-12 border border-plasma shadow-[0_0_50px_rgba(123,97,255,0.15)] relative scale-100 md:scale-105 z-10">
              <div className="absolute top-0 right-10 transform -translate-y-1/2 bg-plasma text-void px-4 py-1 rounded-full font-data text-[10px] font-bold tracking-widest">ACCELERATED</div>
              <span className="font-data text-gold text-xs mb-4 block">L_02 / DWY</span>
              <h3 className="font-heading text-4xl mb-2 text-ghost">The Cohort</h3>
              <p className="font-body text-sm text-ghost/60 mb-8 h-10">8-week structured incubator with high-level peer accountability.</p>
              <div className="w-full h-[1px] bg-white/10 mb-8"></div>
              <ul className="space-y-4 mb-10 font-body text-sm text-ghost/90">
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-gold shrink-0" /> Everything in OS</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-gold shrink-0" /> Weekly Live Strategy Syncs</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-gold shrink-0" /> Direct Strategic Feedback</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-gold shrink-0" /> Private Executive Network</li>
              </ul>
              <MagneticButton href="coaching.html" color="bg-plasma" textColor="text-void" className="w-full rounded-2xl">Join Waitlist</MagneticButton>
            </div>

            {/* Tier 3 */}
            <div className="bg-graphite/40 rounded-4xl p-10 border border-graphite hover:border-ghost/20 transition-colors">
              <span className="font-data text-teal text-xs mb-4 block">L_03 / 1:1</span>
              <h3 className="font-heading text-3xl mb-2 text-ghost">Elite Partner</h3>
              <p className="font-body text-sm text-ghost/60 mb-8 h-10">High-touch precision and bespoke career architecture.</p>
              <div className="w-full h-[1px] bg-white/10 mb-8"></div>
              <ul className="space-y-4 mb-10 font-body text-sm text-ghost/80">
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> Confidential C-Suite Ops</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> Real-time Salary Negotiation</li>
                <li className="flex gap-3"><CheckCircle2 className="w-4 h-4 text-teal shrink-0" /> Custom Networking Strategy</li>
              </ul>
              <MagneticButton href="coaching.html" color="bg-white/10" textColor="text-ghost" className="w-full rounded-2xl">Apply for Clearance</MagneticButton>
            </div>
          </div>
        </div>
      </section>

      {/* G. FOOTER */}
      <footer className="w-full bg-[#05050A] pt-24 pb-12 px-8 rounded-t-5xl mt-[-4rem] relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start border-b border-graphite pb-16 mb-8 gap-12">

            <div className="max-w-sm">
              <a href="/" className="font-heading font-bold uppercase tracking-tight text-3xl text-ghost flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-plasma shadow-[0_0_15px_#7B61FF]"></div>
                Waypoint
              </a>
              <p className="font-body text-ghost/60">Navigate Recovery. Reignite Careers.</p>
            </div>

            <div className="flex gap-16 font-data text-xs uppercase tracking-widest text-ghost/50">
              <div className="flex flex-col gap-6">
                <a href="#features" className="hover:text-plasma transition-colors">Methods</a>
                <a href="#protocol" className="hover:text-plasma transition-colors">Protocol</a>
                <a href="#pricing" className="hover:text-plasma transition-colors">Network</a>
              </div>
              <div className="flex flex-col gap-6">
                <a href="login.html" className="hover:text-plasma transition-colors">Portal Login</a>
                <a href="#" className="hover:text-plasma transition-colors">Privacy</a>
                <a href="#" className="hover:text-plasma transition-colors">Terms</a>
              </div>
            </div>

          </div>

          <div className="flex justify-between items-center w-full">
            <span className="font-data text-[10px] text-ghost/30">© 2026 WAYPOINT STRATEGY PARTNERS</span>
            <div className="flex items-center gap-2 font-data text-[10px] bg-graphite/40 px-4 py-2 rounded-full border border-white/5">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse border border-green-300"></div>
              <span className="text-green-500 font-bold">SYSTEM OPERATIONAL</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
