import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight, Compass, MapPin } from 'lucide-react';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const coordRef = useRef<HTMLDivElement>(null);
  const [coordPinned, setCoordPinned] = useState(false);
  const [coordHovered, setCoordHovered] = useState(false);

  const showCoordNote = coordPinned || coordHovered;

  // 3D interactive card tilt + sunlight reflection sheen
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const sheenXRaw = useMotionValue(50);
  const sheenYRaw = useMotionValue(50);

  const rotateX = useSpring(tiltXRaw, { stiffness: 160, damping: 22 });
  const rotateY = useSpring(tiltYRaw, { stiffness: 160, damping: 22 });
  const sheenX = useSpring(sheenXRaw, { stiffness: 140, damping: 25 });
  const sheenY = useSpring(sheenYRaw, { stiffness: 140, damping: 25 });
  const cardSheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255, 248, 236, 0.42), transparent 65%)`;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltXRaw.set((0.5 - py) * 7);
    tiltYRaw.set((px - 0.5) * 9);
    sheenXRaw.set(px * 100);
    sheenYRaw.set(py * 100);
  };

  const handleCardMouseLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    sheenXRaw.set(50);
    sheenYRaw.set(50);
  };

  useEffect(() => {
    if (!coordPinned) return;
    const handleOutside = (e: MouseEvent) => {
      if (coordRef.current && !coordRef.current.contains(e.target as Node)) {
        setCoordPinned(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCoordPinned(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [coordPinned]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Gentle scroll-linked parallax on the rising sun and horizon layers
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const ridgeMidY = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const ridgeFrontY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="topo"
      className="pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden relative"
    >
      {/* Ambient dawn warm glow behind Hero */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-radial from-[#D99B52]/20 via-[#C25934]/8 to-transparent blur-3xl"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Editorial Column with crisp kinetic entrance */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#6B584C]"
            >
              <span className="inline-block w-5 h-[1.5px] bg-[#C25934]" aria-hidden="true" />
              <span>Aurora Torrefação</span>
              <span aria-hidden="true">·</span>
              <span>Cerrado Mineiro, 1.150m–1.300m</span>
            </motion.div>

            <h1 className="font-serif text-[clamp(2.35rem,4.5vw,3.85rem)] leading-[1.08] font-semibold tracking-tight text-[#231915]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.05, ease: EASE_EDITORIAL }}
                >
                  Cafés especiais
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
                >
                  colhidos na{' '}
                  <span className="text-[#C25934] italic font-medium">
                    altitude certa.
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.22,
                ease: EASE_EDITORIAL,
              }}
              className="space-y-5 max-w-xl"
            >
              <p className="text-base sm:text-lg leading-relaxed text-[#6B584C]">
                Torramos em pequenos lotes semanais grãos selecionados entre{' '}
                <span className="text-[#231915] font-medium tabular-nums">
                  1.150m e 1.300m
                </span>{' '}
                no Cerrado Mineiro, onde noites frescas e amanheceres ensolarados
                concentram doçura natural e complexidade sensorial.
              </p>
              <p className="pt-2 font-serif italic text-base sm:text-lg text-[#C25934]">
                “Do Cerrado Mineiro à xícara, cada grão conta uma história.”
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3,
                ease: EASE_EDITORIAL,
              }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                type="button"
                onClick={() => scrollTo('#graos')}
                whileHover={{
                  y: -2,
                  boxShadow: '0 14px 28px -10px rgba(194, 89, 52, 0.55)',
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F7F3EE] bg-[#C25934] hover:bg-[#a94927] rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
              >
                {/* Sweeping sunlight sheen across CTA on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10">Descobrir Meu Café</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="relative z-10 transition-transform duration-200 group-hover:translate-x-1"
                />
              </motion.button>

              <motion.button
                type="button"
                onClick={() => scrollTo('#preparo')}
                whileHover={{ y: -2, backgroundColor: '#e5dbd0' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#231915] bg-[#EFE8DF] border border-[#231915]/12 rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
              >
                <Compass
                  size={16}
                  aria-hidden="true"
                  className="text-[#C25934]"
                />
                <span>Ver Guia de Preparo</span>
              </motion.button>
            </motion.div>

            {/* Quiet horizontal proof strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.38,
                ease: EASE_EDITORIAL,
              }}
              className="pt-6 border-t border-[#231915]/10 grid grid-cols-3 gap-4 max-w-lg"
            >
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[#231915] tabular-nums leading-none">
                  86.5–90
                </p>
                <p className="text-xs text-[#6B584C] mt-1.5">Pontuação SCA</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[#231915] tabular-nums leading-none">
                  48h
                </p>
                <p className="text-xs text-[#6B584C] mt-1.5">Envio pós-torra</p>
              </div>
              <div>
                <p className="font-mono text-lg sm:text-xl font-medium text-[#231915] tabular-nums leading-none">
                  100%
                </p>
                <p className="text-xs text-[#6B584C] mt-1.5">Arábica rastreado</p>
              </div>
            </motion.div>
          </div>

          {/* Right Stylized Editorial Vector Showcase with 3D Interactive Tilt */}
          <motion.div
            style={{ scale: cardScale, perspective: 1100 }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
            className="lg:col-span-6 relative"
          >
            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              className="relative bg-[#EFE8DF] border border-[#231915]/12 rounded-2xl p-5 sm:p-8 shadow-[0_24px_60px_-24px_rgba(35,25,21,0.22)]"
            >
              {/* Moving sunlight sheen overlay */}
              <motion.div
                style={{ background: cardSheen }}
                className="pointer-events-none absolute inset-0 rounded-2xl z-10"
                aria-hidden="true"
              />

              {/* Top editorial label inside frame with interactive Coordinates */}
              <div className="flex items-center justify-between text-xs text-[#6B584C] mb-4 relative z-20">
                <div
                  ref={coordRef}
                  className="relative"
                  onMouseEnter={() => setCoordHovered(true)}
                  onMouseLeave={() => setCoordHovered(false)}
                >
                  <button
                    type="button"
                    onClick={() => setCoordPinned((prev) => !prev)}
                    aria-expanded={showCoordNote}
                    aria-controls="cerrado-coords-note"
                    className={`inline-flex items-center gap-1.5 font-mono tracking-wide py-1 px-2 -ml-2 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] ${
                      showCoordNote
                        ? 'text-[#C25934] bg-[#F7F3EE]/90'
                        : 'text-[#6B584C] hover:text-[#C25934] hover:bg-[#F7F3EE]/60'
                    }`}
                  >
                    <MapPin
                      size={12}
                      className="text-[#C25934] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="border-b border-dashed border-[#6B584C]/50">
                      19°06&apos;S · 46°40&apos;W
                    </span>
                  </button>

                  <AnimatePresence>
                    {showCoordNote && (
                      <motion.div
                        id="cerrado-coords-note"
                        role="region"
                        aria-label="Notas de terroir e microclima"
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="absolute left-0 top-full mt-2 w-72 sm:w-80 bg-[#F7F3EE] text-[#231915] border border-[#231915]/15 rounded-xl p-4 shadow-xl z-30"
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[#231915]/10">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C25934]">
                            Cerrado Mineiro · Microclima
                          </span>
                          <span className="font-mono text-[10px] text-[#6B584C] tabular-nums">
                            1.220m méd.
                          </span>
                        </div>
                        <dl className="space-y-2 text-xs">
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#6B584C]">Altitude</dt>
                            <dd className="font-mono font-medium text-[#231915] tabular-nums">
                              1.150m – 1.300m
                            </dd>
                          </div>
                          <div className="flex justify-between gap-3">
                            <dt className="text-[#6B584C]">Amplitude térmica</dt>
                            <dd className="font-mono font-medium text-[#231915] tabular-nums">
                              14°C dia / noite
                            </dd>
                          </div>
                        </dl>
                        <p className="mt-2.5 pt-2.5 border-t border-[#231915]/8 text-[11px] leading-relaxed text-[#6B584C]">
                          Noites frias prolongam a maturação do fruto,
                          concentrando açúcares naturais e preservando acidez
                          cítrica limpa.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <span>Edição Safra 2026</span>
              </div>

              {/* Custom Vector Illustration with Dawn Sun Rays, Parallax Ridges & Flowing Aroma */}
              <div className="relative aspect-[4/3] w-full rounded-xl bg-[#F7F3EE] border border-[#231915]/8 overflow-hidden">
                <svg
                  viewBox="0 0 640 480"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  role="img"
                  aria-label="Ilustração editorial do nascer do sol sobre ondas topográficas do Cerrado Mineiro com embalagem artesanal e xícara de café especial"
                >
                  <defs>
                    <linearGradient
                      id="skyWarm"
                      x1="320"
                      y1="0"
                      x2="320"
                      y2="320"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#F7F3EE" />
                      <stop offset="65%" stopColor="#F1E5D6" />
                      <stop offset="100%" stopColor="#E6D2BC" />
                    </linearGradient>
                    <linearGradient
                      id="dawnSun"
                      x1="320"
                      y1="84"
                      x2="320"
                      y2="256"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#D99B52" />
                      <stop offset="65%" stopColor="#C25934" />
                      <stop offset="100%" stopColor="#9C3F20" />
                    </linearGradient>
                    <linearGradient
                      id="bagBody"
                      x1="250"
                      y1="175"
                      x2="380"
                      y2="390"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#2B201B" />
                      <stop offset="100%" stopColor="#1F1713" />
                    </linearGradient>
                  </defs>

                  {/* Dawn Sky Backdrop */}
                  <rect width="640" height="480" fill="url(#skyWarm)" />

                  {/* Parallax Sun, Rotating Solar Rays & Breathing Aura Rings */}
                  <motion.g style={{ y: sunY }}>
                    {/* Rotating subtle sun rays */}
                    <motion.g
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 72,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: '320px 195px' }}
                    >
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
                        (deg) => (
                          <line
                            key={deg}
                            x1="320"
                            y1="62"
                            x2="320"
                            y2="34"
                            stroke="#D99B52"
                            strokeOpacity="0.28"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                            transform={`rotate(${deg} 320 195)`}
                          />
                        )
                      )}
                    </motion.g>

                    <motion.circle
                      cx="320"
                      cy="195"
                      r="146"
                      stroke="#D99B52"
                      strokeOpacity="0.28"
                      strokeWidth="1.2"
                      animate={{
                        scale: [1, 1.07, 1],
                        opacity: [0.22, 0.55, 0.22],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ transformOrigin: '320px 195px' }}
                    />
                    <motion.circle
                      cx="320"
                      cy="195"
                      r="112"
                      stroke="#C25934"
                      strokeOpacity="0.25"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                      animate={{ rotate: -360 }}
                      transition={{
                        duration: 80,
                        repeat: Infinity,
                        ease: 'linear',
                      }}
                      style={{ transformOrigin: '320px 195px' }}
                    />
                    <motion.circle
                      cx="320"
                      cy="195"
                      r="82"
                      fill="url(#dawnSun)"
                      initial={{ scale: 0.85, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                      style={{ transformOrigin: '320px 195px' }}
                    />
                  </motion.g>

                  {/* Topographic Contour Ridges of Cerrado Mineiro */}
                  <path
                    d="M-20 265 C90 230, 175 292, 290 258 C410 222, 510 278, 660 238 L660 480 L-20 480 Z"
                    fill="#E5D8C9"
                    fillOpacity="0.72"
                  />
                  <motion.path
                    d="M-20 288 C105 262, 210 314, 330 282 C445 250, 540 302, 660 274"
                    stroke="#6B584C"
                    strokeOpacity="0.4"
                    strokeWidth="1.3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.2, ease: EASE_EDITORIAL }}
                  />
                  <motion.g style={{ y: ridgeMidY }}>
                    <path
                      d="M-20 315 C115 292, 235 338, 360 305 C475 275, 560 322, 660 298 L660 480 L-20 480 Z"
                      fill="#DCCBB8"
                      fillOpacity="0.78"
                    />
                    <motion.path
                      d="M-20 342 C130 318, 250 365, 385 332 C495 305, 575 344, 660 326"
                      stroke="#C25934"
                      strokeOpacity="0.3"
                      strokeWidth="1.2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.3, delay: 0.35, ease: EASE_EDITORIAL }}
                    />
                  </motion.g>

                  <motion.g style={{ y: ridgeFrontY }}>
                    <path
                      d="M-20 374 C140 355, 270 398, 420 368 C530 346, 595 382, 660 366 L660 495 L-20 495 Z"
                      fill="#CEB9A2"
                      fillOpacity="0.68"
                    />
                    <motion.path
                      d="M-20 406 C150 392, 290 426, 445 402 C540 388, 605 415, 660 402"
                      stroke="#231915"
                      strokeOpacity="0.2"
                      strokeWidth="1"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.4, delay: 0.45, ease: EASE_EDITORIAL }}
                    />
                  </motion.g>

                  {/* Minimalist Craft Coffee Bag */}
                  <motion.g
                    transform="translate(182, 152)"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.25,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <ellipse
                      cx="78"
                      cy="244"
                      rx="76"
                      ry="12"
                      fill="#231915"
                      fillOpacity="0.16"
                    />
                    <path
                      d="M132 18 L156 32 L152 232 L130 240 Z"
                      fill="#16100D"
                    />
                    <path
                      d="M12 18 L132 18 L134 240 L8 234 Z"
                      fill="url(#bagBody)"
                    />
                    <path
                      d="M12 18 L132 18 L132 34 L12 34 Z"
                      fill="#2E221D"
                    />
                    <line
                      x1="12"
                      y1="34"
                      x2="132"
                      y2="34"
                      stroke="#D99B52"
                      strokeOpacity="0.4"
                      strokeWidth="1"
                    />
                    <rect
                      x="24"
                      y="64"
                      width="96"
                      height="132"
                      rx="4"
                      fill="#F7F3EE"
                    />
                    <rect
                      x="24"
                      y="64"
                      width="96"
                      height="24"
                      rx="4"
                      fill="#C25934"
                    />
                    <rect x="24" y="80" width="96" height="8" fill="#C25934" />
                    <text
                      x="72"
                      y="80"
                      textAnchor="middle"
                      fill="#F7F3EE"
                      fontSize="9"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight="600"
                      letterSpacing="2"
                    >
                      AURORA
                    </text>
                    <circle
                      cx="72"
                      cy="116"
                      r="14"
                      stroke="#231915"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M61 120 C66 115, 78 115, 83 120"
                      stroke="#C25934"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <line
                      x1="40"
                      y1="146"
                      x2="104"
                      y2="146"
                      stroke="#231915"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />
                    <text
                      x="72"
                      y="162"
                      textAnchor="middle"
                      fill="#231915"
                      fontSize="8.5"
                      fontFamily="Playfair Display, serif"
                      fontWeight="600"
                    >
                      Cerrado Mineiro
                    </text>
                    <text
                      x="72"
                      y="176"
                      textAnchor="middle"
                      fill="#6B584C"
                      fontSize="7"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      1.220m · 250g
                    </text>
                  </motion.g>

                  {/* Ceramic Pour-over Cup & Rich Flowing Aroma Steam Wisps */}
                  <motion.g
                    transform="translate(344, 288)"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.35,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    {/* Organic curling steam ribbons */}
                    <motion.path
                      d="M40 -10 C32 -26, 48 -38, 39 -56"
                      stroke="#6B584C"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      animate={{
                        y: [4, -14, 4],
                        x: [0, 3, 0],
                        opacity: [0.1, 0.68, 0.1],
                      }}
                      transition={{
                        duration: 3.4,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.path
                      d="M58 -6 C50 -24, 67 -36, 58 -54"
                      stroke="#C25934"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      animate={{
                        y: [2, -16, 2],
                        x: [0, -3, 0],
                        opacity: [0.18, 0.78, 0.18],
                      }}
                      transition={{
                        duration: 4.1,
                        delay: 0.7,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <motion.path
                      d="M49 -14 C42 -32, 58 -44, 48 -64"
                      stroke="#D99B52"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      animate={{
                        y: [6, -15, 6],
                        opacity: [0.12, 0.65, 0.12],
                      }}
                      transition={{
                        duration: 4.7,
                        delay: 1.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />

                    <ellipse
                      cx="52"
                      cy="96"
                      rx="54"
                      ry="10"
                      fill="#231915"
                      fillOpacity="0.16"
                    />
                    <ellipse
                      cx="52"
                      cy="88"
                      rx="50"
                      ry="11"
                      fill="#EFE8DF"
                      stroke="#231915"
                      strokeOpacity="0.18"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M84 36 C103 36, 103 64, 82 64"
                      stroke="#F7F3EE"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M84 36 C103 36, 103 64, 82 64"
                      stroke="#231915"
                      strokeOpacity="0.18"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 24 L88 24 C86 64, 74 86, 52 86 C30 86, 18 64, 16 24 Z"
                      fill="#F7F3EE"
                      stroke="#231915"
                      strokeOpacity="0.18"
                      strokeWidth="1.2"
                    />
                    <ellipse cx="52" cy="24" rx="36" ry="7.5" fill="#231915" />
                    <ellipse
                      cx="52"
                      cy="24.5"
                      rx="31"
                      ry="5.5"
                      fill="#7D4427"
                    />
                    <ellipse
                      cx="50"
                      cy="24"
                      rx="22"
                      ry="3.2"
                      fill="#D99B52"
                      fillOpacity="0.55"
                    />
                  </motion.g>
                </svg>

                {/* Floating Editorial Proof Tags with generous margin and clear sky/ridge space */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: [0, -6, 0] }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.35 },
                    y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="hidden sm:block absolute top-5 left-5 sm:top-6 sm:left-6 z-10 bg-[#F7F3EE]/95 backdrop-blur-sm border border-[#231915]/12 rounded-xl px-4 py-2.5 shadow-md"
                >
                  <p className="text-[11px] font-medium text-[#6B584C]">
                    Avaliação Sensorial
                  </p>
                  <p className="font-mono text-sm font-medium text-[#231915] tabular-nums">
                    Pontuação SCA 88.5
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: [0, 6, 0] }}
                  whileHover={{ scale: 1.05, y: 2 }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.45 },
                    y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="hidden sm:block absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-10 bg-[#231915] text-[#F7F3EE] border border-[#D99B52]/25 rounded-xl px-4 py-2.5 shadow-md"
                >
                  <p className="text-[11px] text-[#D99B52] font-medium">
                    Pequenos Lotes
                  </p>
                  <p className="text-xs font-semibold tracking-wide">
                    Torra Fresca Semanal
                  </p>
                </motion.div>
              </div>

              {/* Bottom Strip inside visual showcase */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B584C]">
                <span className="font-medium text-[#231915]">
                  100% Arábica · Torra Fresca Semanal
                </span>
                <span className="font-mono tabular-nums">
                  Pontuação SCA 88.5 Média
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
