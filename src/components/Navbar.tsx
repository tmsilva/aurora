import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { id: 'origem', label: 'Origem', href: '#origem' },
  { id: 'graos', label: 'Grãos', href: '#graos' },
  { id: 'preparo', label: 'Guia de Preparo', href: '#preparo' },
  { id: 'assinatura', label: 'Assinatura', href: '#assinatura' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Horizontal pointer-tracking dawn spotlight across the navbar
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(32);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(217, 155, 82, 0.22), rgba(194, 89, 52, 0.08) 45%, transparent 75%)`;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 28);
  });

  // Scroll-spy to glide the active terracotta underline across nav sections
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = barRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    setHoveredLink(null);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 inset-x-0 z-40 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled ? 'px-3 sm:px-6 pt-3' : 'px-0 pt-0'
      }`}
    >
      <div
        ref={barRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`relative pointer-events-auto mx-auto overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'max-w-[1140px] rounded-2xl bg-[#F7F3EE]/92 backdrop-blur-xl border border-[#231915]/14 shadow-[0_14px_36px_-14px_rgba(35,25,21,0.22),0_2px_10px_-2px_rgba(194,89,52,0.12)]'
            : 'max-w-full rounded-none bg-[#F7F3EE]/85 backdrop-blur-md border-b border-[#231915]/8'
        }`}
      >
        {/* Interactive warm dawn spotlight following the cursor */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />

        {/* Subtle sunlit copper hairline shimmer along the bottom edge */}
        <motion.div
          aria-hidden="true"
          animate={{
            opacity: scrolled ? [0.45, 0.9, 0.45] : 0.25,
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            backgroundPosition: { duration: 8, repeat: Infinity, ease: 'linear' },
          }}
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[1.5px]"
          style={{
            backgroundImage:
              'linear-gradient(90deg, transparent 0%, rgba(194,89,52,0.55) 30%, rgba(217,155,82,0.75) 50%, rgba(194,89,52,0.55) 70%, transparent 100%)',
            backgroundSize: '200% 100%',
          }}
        />

        <div
          className={`relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6 transition-all duration-500 ${
            scrolled ? 'h-[60px]' : 'h-16'
          }`}
        >
          {/* Zone 1: Brand wordmark + kinetic sunrise emblem */}
          <motion.a
            href="#topo"
            onClick={(e) => {
              setActiveSection('');
              handleLinkClick(e, '#topo');
            }}
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            className="group relative inline-flex items-center gap-2.5 text-[#231915] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] rounded-md px-1 py-1"
            aria-label="AURORA Torrefação — Início"
          >
            <span className="relative inline-flex items-center justify-center">
              {/* Warm solar halo behind the emblem on hover */}
              <motion.span
                aria-hidden="true"
                variants={{
                  rest: { scale: 0.75, opacity: 0 },
                  hover: { scale: 1.5, opacity: 1 },
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 rounded-full bg-[#D99B52]/30 blur-[6px] pointer-events-none"
              />
              <motion.svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="relative shrink-0"
                variants={{
                  rest: { rotate: 0, scale: 1 },
                  hover: { rotate: 24, scale: 1.1 },
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              >
                {/* Solar burst ticks appearing on hover */}
                <motion.g
                  variants={{
                    rest: { opacity: 0, scale: 0.8 },
                    hover: { opacity: 1, scale: 1 },
                  }}
                  transition={{ duration: 0.25 }}
                  stroke="#D99B52"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                >
                  <line x1="12" y1="0.8" x2="12" y2="2" />
                  <line x1="4.2" y1="4.2" x2="5.1" y2="5.1" />
                  <line x1="19.8" y1="4.2" x2="18.9" y2="5.1" />
                </motion.g>
                <circle
                  cx="12"
                  cy="12"
                  r="9.2"
                  stroke="#231915"
                  strokeWidth="1.4"
                />
                <motion.path
                  d="M4.6 14.5C7.9 11.7 16.1 11.7 19.4 14.5"
                  stroke="#C25934"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  variants={{
                    rest: { pathLength: 1 },
                    hover: { pathLength: [0.4, 1] },
                  }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                />
                <path
                  d="M12 4.6C10.4 7.8 10.6 10.6 12 13.5C13.4 16.4 13.6 17.8 12 19.4"
                  stroke="#231915"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
              </motion.svg>
            </span>

            <motion.span
              variants={{
                rest: { letterSpacing: '0.12em' },
                hover: { letterSpacing: '0.17em' },
              }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-xl font-semibold uppercase text-[#231915] group-hover:text-[#C25934] transition-colors duration-300"
            >
              AURORA
            </motion.span>
          </motion.a>

          {/* Zone 2: Single-line navigation links with gliding hover pill & scroll-spy underline */}
          <nav
            aria-label="Navegação principal"
            onMouseLeave={() => setHoveredLink(null)}
            className="hidden md:flex items-center gap-2 text-sm font-medium text-[#6B584C]"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = activeSection === link.id;
              const isHovered = hoveredLink === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] rounded-xl ${
                    isCurrent
                      ? 'text-[#231915] font-semibold'
                      : isHovered
                      ? 'text-[#231915]'
                      : 'text-[#6B584C]'
                  }`}
                >
                  {/* Fluid shared-layout sand pill gliding between hovered links */}
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#EFE8DF]/90 border border-[#231915]/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] -z-10"
                      aria-hidden="true"
                    />
                  )}

                  <motion.span
                    animate={{ y: isHovered ? -1 : 0 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                    className="inline-block"
                  >
                    {link.label}
                  </motion.span>

                  {/* Scroll-spy glowing terracotta underline */}
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] bg-[#C25934] rounded-full shadow-[0_1px_8px_rgba(194,89,52,0.55)]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Sweeping sunlight sheen CTA + morphing mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.a
              href="#graos"
              onClick={(e) => handleLinkClick(e, '#graos')}
              whileHover={{
                y: -1.5,
                boxShadow: '0 8px 22px -6px rgba(194,89,52,0.45)',
              }}
              whileTap={{ scale: 0.96 }}
              className="group relative overflow-hidden hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide text-[#C25934] hover:text-[#F7F3EE] bg-[#C25934]/8 hover:bg-[#C25934] border border-[#C25934]/30 hover:border-[#C25934] rounded-xl transition-colors duration-250 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
            >
              {/* Diagonal sunlight sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[180%] skew-x-[-24deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[280%]"
              />
              <span className="relative z-10">Explorar Grãos</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>

            {/* Animated 3-bar to X hamburger toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden relative inline-flex flex-col items-center justify-center w-10 h-10 rounded-xl text-[#231915] hover:bg-[#EFE8DF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
            >
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }
                }
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="block w-5 h-[1.75px] bg-[#231915] rounded-full origin-center"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.16 }}
                className="block w-5 h-[1.75px] bg-[#C25934] rounded-full my-[3.5px]"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
                }
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className="block w-5 h-[1.75px] bg-[#231915] rounded-full origin-center"
              />
            </motion.button>
          </div>
        </div>

        {/* Animated Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 md:hidden bg-[#F7F3EE]/95 backdrop-blur-xl border-t border-[#231915]/10 px-5 py-4 space-y-2.5"
            >
              <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
                {NAV_LINKS.map((link, idx) => {
                  const isCurrent = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{
                        delay: idx * 0.045,
                        duration: 0.22,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`flex items-center justify-between py-2.5 px-3.5 rounded-xl text-sm font-medium transition-colors ${
                        isCurrent
                          ? 'bg-[#EFE8DF] text-[#C25934] font-semibold border border-[#C25934]/20'
                          : 'text-[#231915] hover:bg-[#EFE8DF]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        size={14}
                        className={
                          isCurrent ? 'text-[#C25934]' : 'text-[#6B584C]/60'
                        }
                        aria-hidden="true"
                      />
                    </motion.a>
                  );
                })}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.22 }}
                className="pt-2.5 border-t border-[#231915]/10"
              >
                <a
                  href="#graos"
                  onClick={(e) => handleLinkClick(e, '#graos')}
                  className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#F7F3EE] bg-[#C25934] hover:bg-[#a94927] rounded-xl transition-colors shadow-[0_6px_18px_-6px_rgba(194,89,52,0.5)]"
                >
                  <span>Explorar Grãos</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};
