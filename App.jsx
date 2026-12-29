import React, { useState, useEffect, useRef } from 'react';
import {
  Gamepad2,
  Instagram,
  Video,
  ExternalLink,
  ArrowLeft,
  X,
  Menu,
  ChevronRight,
  Sparkles,
  BookOpen,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'games', label: 'Games' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'contact', label: 'Instagram' },
];

const GAMES = [
  {
    id: 'one-body-four-brains',
    title: 'One Body, Four Brains',
    subtitle: 'Four friends share one wobbly hero across three trap-filled courses.',
    badge: 'Featured Game',
    icon: Gamepad2,
    url: 'https://playground.google/g/X7kN7y',
    buttonText: 'Play Now on Playground',
    details:
      'A 2D multiplayer platformer on Google Playground created by TwistedRuin3325. Four players each control a single action on one shared character through three trap-filled obstacle courses with leaderboards and IARC 12+ rating.',
    tags: ['2D Multiplayer', 'Google Playground', 'By TwistedRuin3325'],
  },
];

const BLOGS = [
  {
    id: 'ig-latest-reel',
    title: 'Picture Abhi Baaki Hai Mere Dost',
    subtitle: '2027 New Beginning — Latest reel and updates on Instagram.',
    badge: 'Latest Reel',
    icon: Video,
    url: 'https://www.instagram.com/sajid._.sr/',
    buttonText: 'Watch on Instagram',
    details:
      'Meri latest 2027 reel aur aane wale vlogs seedhe mere Instagram account @sajid._.sr par milenge. Follow karke naye updates sabse pehle dekhein.',
    tags: ['Instagram Reel', '2027', '@sajid._.sr'],
  },
  {
    id: 'ig-blog-hub',
    title: 'Daily Vlogs & Mini Blogs',
    subtitle: 'Yahan par mere naye video blogs, gaming clips aur stories aayengi.',
    badge: 'Coming Soon',
    icon: BookOpen,
    url: 'https://www.instagram.com/sajid._.sr/',
    buttonText: 'Visit @sajid._.sr',
    details:
      'Is section mein aap apne har naye vlog, travel clip, ya game update ka card aur link seedhe add kar sakte hain. Naya card jodne ke liye sirf src/App.jsx ke BLOGS list mein ek entry add karni hogi.',
    tags: ['Vlogs', 'Gaming Clips', 'Updates'],
  },
];

function TactileButton({ children, onClick, className = '', ariaLabel }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
    if (onClick) onClick(e);
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`relative overflow-hidden transition-transform active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${className}`}
    >
      {children}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="glass-ripple pointer-events-none absolute h-16 w-16 rounded-full bg-white/30"
        />
      ))}
    </button>
  );
}

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [focusedItem, setFocusedItem] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimerRef = useRef(null);

  const transitionMs = 360;

  const openFocus = (item) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setFocusedItem(item);
  };

  const closeFocus = () => {
    if (!focusedItem) return;
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setFocusedItem(null);
      setIsClosing(false);
    }, transitionMs);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && focusedItem) closeFocus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const scrollToSection = (id) => {
    setActiveNav(id);
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isStageBlurred = focusedItem !== null && !isClosing;

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#050508] via-[#0b0d17] to-[#050508] text-white">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-pulse-glow absolute -top-32 -left-32 h-[30rem] w-[30rem] rounded-full bg-blue-600/25 blur-[120px]" />
        <div
          className="animate-pulse-glow absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-violet-600/25 blur-[120px]"
          style={{ animationDelay: '2.5s' }}
        />
        <div
          className="animate-pulse-glow absolute -bottom-32 left-1/3 h-[26rem] w-[26rem] rounded-full bg-cyan-500/20 blur-[120px]"
          style={{ animationDelay: '4.5s' }}
        />
      </div>

      {/* Main Stage (Blurs & Scales Down on Spatial Focus) */}
      <div
        style={{
          transitionDuration: `${transitionMs}ms`,
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          filter: isStageBlurred ? 'blur(20px) brightness(0.6)' : 'blur(0px) brightness(1)',
          transform: isStageBlurred ? 'scale(0.94)' : 'scale(1)',
        }}
        className="relative z-10 origin-center transition-all will-change-transform"
      >
        {/* Floating Glass Navbar */}
        <header className="sticky top-4 z-40 px-4">
          <nav
            aria-label="Primary Navigation"
            className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-white/15 bg-white/10 px-3 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
          >
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2.5 rounded-full px-2 py-1 transition hover:bg-white/10"
            >
              {/* Liquid Glass SR Logo Monogram */}
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-blue-400/40 via-white/15 to-violet-500/40 text-xs font-bold tracking-tight text-white shadow-inner">
                SR
              </span>
              <span className="text-sm font-semibold tracking-tight text-white">
                Sajid
              </span>
            </button>

            <div className="hidden items-center gap-1 md:flex">
              {NAV_ITEMS.map((item) => (
                <TactileButton
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ${
                    activeNav === item.id
                      ? 'border border-white/25 bg-white/20 text-white shadow-inner'
                      : 'border border-transparent text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </TactileButton>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://www.instagram.com/sajid._.sr/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-white/20 sm:inline-flex"
              >
                <Instagram className="h-3.5 w-3.5" />
                @sajid._.sr
              </a>
              <TactileButton
                ariaLabel="Toggle menu"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 md:hidden"
              >
                {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </TactileButton>
            </div>
          </nav>

          {mobileMenuOpen && (
            <div className="mx-auto mt-2 max-w-4xl rounded-3xl border border-white/15 bg-[#0a0d16]/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition ${
                      activeNav === item.id ? 'bg-white/15 text-white' : 'text-white/75 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>

        {/* Hero Section */}
        <section id="home" className="mx-auto max-w-5xl px-6 pb-16 pt-20 text-center md:pt-28">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xl">
            <Sparkles className="h-3.5 w-3.5 text-blue-300" />
            sajid._.sr · Games &amp; Vlogs
          </div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-blue-300 via-white to-violet-300 bg-clip-text text-transparent">
              Sajid
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Game Creator &amp; Vlogger. Yahan mere banaye hue games khelein aur mere naye Instagram blogs aur reels dekhein.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <TactileButton
              onClick={() => scrollToSection('games')}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-7 py-3 text-sm font-semibold text-black shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:bg-white/90"
            >
              <Gamepad2 className="h-4 w-4" />
              Play My Game
            </TactileButton>
            <a
              href="https://www.instagram.com/sajid._.sr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-7 py-3 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/20"
            >
              <Instagram className="h-4 w-4" />
              Follow on Instagram
            </a>
          </div>
        </section>

        {/* Games Section */}
        <section id="games" className="mx-auto max-w-5xl px-6 py-14">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">My Games</h2>
            <p className="mt-2 text-sm text-white/65">
              Card par tap karke detail dekhein aur seedhe Playground par khelne ke liye launch karein.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {GAMES.map((game) => {
              const Icon = game.icon;
              return (
                <TactileButton
                  key={game.id}
                  onClick={() => openFocus(game)}
                  className="group flex flex-col justify-between rounded-[2rem] border border-white/20 bg-white/[0.08] p-7 text-left shadow-[0_16px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl transition-all duration-300 hover:scale-[1.01] hover:border-white/35 hover:bg-white/[0.12]"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-gradient-to-br from-blue-500/30 to-violet-500/30 text-white">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full border border-blue-300/30 bg-blue-400/15 px-3.5 py-1 text-xs font-medium text-blue-100">
                        {game.badge}
                      </span>
                    </div>
                    <h3 className="text-2xl font-semibold tracking-tight text-white">
                      {game.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                      {game.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/85 group-hover:text-white">
                    Tap to open &amp; play
                    <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </TactileButton>
              );
            })}
          </div>
        </section>

        {/* Blogs & Vlogs Section */}
        <section id="blogs" className="mx-auto max-w-5xl px-6 py-14">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Blogs &amp; Vlogs</h2>
            <p className="mt-2 text-sm text-white/65">
              Mere naye video blogs, reels aur updates @sajid._.sr par.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {BLOGS.map((post) => {
              const Icon = post.icon;
              return (
                <TactileButton
                  key={post.id}
                  onClick={() => openFocus(post)}
                  className="group flex flex-col justify-between rounded-[2rem] border border-white/15 bg-white/[0.07] p-7 text-left shadow-[0_12px_40px_rgba(0,0,0,0.3)] backdrop-blur-2xl transition-all duration-300 hover:scale-[1.015] hover:border-white/30 hover:bg-white/[0.11]"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                        {post.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">
                      {post.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-white/75 group-hover:text-white">
                    Tap to view
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </TactileButton>
              );
            })}
          </div>
        </section>

        {/* Instagram Connect Footer */}
        <section id="contact" className="mx-auto max-w-5xl px-6 pb-20 pt-10">
          <div className="flex flex-col items-center justify-between gap-6 rounded-[2.5rem] border border-white/15 bg-white/[0.06] p-8 text-center backdrop-blur-2xl sm:flex-row sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold">Connect on Instagram</h2>
              <p className="mt-1.5 text-sm text-white/65">
                Naye reels, vlogs aur game updates ke liye follow karein.
              </p>
            </div>
            <a
              href="https://www.instagram.com/sajid._.sr/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_25px_rgba(255,255,255,0.2)] transition hover:bg-white/90"
            >
              <Instagram className="h-4 w-4" />
              @sajid._.sr
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        <footer className="border-t border-white/10 py-8 text-center text-xs text-white/50">
          © 2027 Sajid (sajid._.sr) · All rights reserved
        </footer>
      </div>

      {/* Spatial Focus Zoom Overlay */}
      {focusedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="focus-title"
          onClick={closeFocus}
          style={{
            transitionDuration: `${transitionMs}ms`,
            opacity: isClosing ? 0 : 1,
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 transition-opacity"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              transitionDuration: `${transitionMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              transform: isClosing ? 'scale(0.86) translateY(20px)' : 'scale(1) translateY(0px)',
              opacity: isClosing ? 0 : 1,
            }}
            className="relative w-full max-w-xl rounded-[2.25rem] border border-white/25 bg-white/[0.12] p-7 shadow-[0_32px_100px_rgba(0,0,0,0.65)] backdrop-blur-3xl transition-all sm:p-9"
          >
            <div className="mb-6 flex items-center justify-between">
              <TactileButton
                onClick={closeFocus}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </TactileButton>
              <TactileButton
                ariaLabel="Close dialog"
                onClick={closeFocus}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </TactileButton>
            </div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
              {focusedItem.badge}
            </div>
            <h3 id="focus-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {focusedItem.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
              {focusedItem.details}
            </p>

            {focusedItem.tags && (
              <div className="mt-6 flex flex-wrap gap-2">
                {focusedItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-black/25 px-3.5 py-1.5 text-xs font-medium text-white/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {focusedItem.url && (
              <div className="mt-7">
                <a
                  href={focusedItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white px-6 py-3 text-sm font-semibold text-black shadow-[0_0_25px_rgba(255,255,255,0.25)] transition hover:bg-white/90 sm:w-auto"
                >
                  {focusedItem.buttonText}
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
