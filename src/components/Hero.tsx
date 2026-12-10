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
import { CoffeeImage } from './CoffeeImage';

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
  const cardSheen = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255, 248, 236, 0.36), transparent 65%)`;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    tiltXRaw.set((0.5 - py) * 6);
    tiltYRaw.set((px - 0.5) * 8);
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

  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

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
      {/* Ambient dawn roasted-caramel glow behind Hero */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.58, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-radial from-[#D99B52]/20 via-[#C25934]/10 to-transparent blur-3xl"
      />

      {/* Subtle botanical coffee-branch line motif in the far corner */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-20 -left-10 w-64 h-64 text-[#231915]/[0.045]"
      >
        <path
          d="M20 220 C70 165, 110 110, 195 38"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse
          cx="86"
          cy="146"
          rx="18"
          ry="28"
          transform="rotate(-38 86 146)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <ellipse
          cx="144"
          cy="94"
          rx="15"
          ry="24"
          transform="rotate(-48 144 94)"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="118" cy="142" r="9" fill="currentColor" />
        <circle cx="132" cy="130" r="8" fill="currentColor" />
      </svg>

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
              <span
                className="inline-block w-5 h-[1.5px] bg-[#C25934]"
                aria-hidden="true"
              />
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
                  transition={{
                    duration: 0.65,
                    delay: 0.05,
                    ease: EASE_EDITORIAL,
                  }}
                >
                  Cafés especiais
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.14,
                    ease: EASE_EDITORIAL,
                  }}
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
                Torramos em pequenos lotes semanais grãos 100% Arábica colhidos
                entre{' '}
                <span className="text-[#231915] font-medium tabular-nums">
                  1.150m e 1.300m
                </span>{' '}
                no Cerrado Mineiro, onde noites frescas e amanheceres ensolarados
                concentram crema densa, doçura natural e notas marcantes.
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
                <p className="text-xs text-[#6B584C] mt-1.5">
                  Arábica rastreado
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Coffee Photography Showcase with 3D Tilt & Floating Steam */}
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
              className="relative bg-[#EFE8DF] border border-[#231915]/12 rounded-2xl p-5 sm:p-7 shadow-[0_24px_60px_-24px_rgba(35,25,21,0.25)]"
            >
              {/* Moving sunlight sheen overlay */}
              <motion.div
                style={{ background: cardSheen }}
                className="pointer-events-none absolute inset-0 rounded-2xl z-20"
                aria-hidden="true"
              />

              {/* Top editorial label inside frame with interactive Coordinates */}
              <div className="flex items-center justify-between text-xs text-[#6B584C] mb-4 relative z-30">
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
                        className="absolute left-0 top-full mt-2 w-72 sm:w-80 bg-[#F7F3EE] text-[#231915] border border-[#231915]/15 rounded-xl p-4 shadow-xl z-40"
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
                            <dt className="text-[#6B584C]">
                              Amplitude térmica
                            </dt>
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

                <span className="font-medium text-[#231915]/75">
                  Edição Safra 2026
                </span>
              </div>

              {/* Studio Coffee Photography Frame */}
              <div className="relative aspect-[4/3] w-full rounded-xl bg-[#231915] border border-[#231915]/12 overflow-hidden">
                <motion.div
                  style={{ y: photoY }}
                  className="w-full h-[108%] -mt-[4%]"
                >
                  <CoffeeImage
                    src="/src/assets/images/hero_coffee_atelier_1796872265157.jpg"
                    alt="Embalagem artesanal Aurora ao lado de xícara de cerâmica terracota com café recém-extraído, crema dourada e grãos de café Arábica torrados"
                    fallbackTitle="Aurora Torrefação"
                    fallbackSubtitle="Cerrado Mineiro · Torra Artesanal"
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>

                {/* Subtle warm dark scrim at bottom & top-left so floating badges stay super legible */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1713]/55 via-transparent to-[#1F1713]/15"
                />

                {/* Animated rising steam wisps above the ceramic coffee cup */}
                <svg
                  viewBox="0 0 120 120"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[18%] bottom-[38%] w-20 h-24 z-10 opacity-75"
                >
                  <motion.path
                    d="M44 96 C34 74, 54 54, 42 28"
                    stroke="#F7F3EE"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    animate={{
                      y: [4, -14, 4],
                      x: [0, 4, 0],
                      opacity: [0.08, 0.55, 0.08],
                    }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <motion.path
                    d="M64 100 C54 78, 72 56, 61 24"
                    stroke="#D99B52"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    animate={{
                      y: [2, -16, 2],
                      x: [0, -3, 0],
                      opacity: [0.12, 0.65, 0.12],
                    }}
                    transition={{
                      duration: 4.3,
                      delay: 0.9,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </svg>

                {/* Floating Editorial Proof Tags with generous margins */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: [0, -5, 0] }}
                  whileHover={{ scale: 1.04, y: -3 }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.35 },
                    y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="hidden sm:block absolute top-4 left-4 sm:top-5 sm:left-5 z-10 bg-[#F7F3EE]/95 backdrop-blur-md border border-[#231915]/12 rounded-xl px-4 py-2.5 shadow-lg"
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
                  animate={{ opacity: 1, y: [0, 5, 0] }}
                  whileHover={{ scale: 1.04, y: 2 }}
                  transition={{
                    opacity: { duration: 0.45, delay: 0.45 },
                    y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="hidden sm:block absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-10 bg-[#1F1713]/95 backdrop-blur-md text-[#F7F3EE] border border-[#D99B52]/30 rounded-xl px-4 py-2.5 shadow-lg"
                >
                  <p className="text-[11px] text-[#D99B52] font-medium">
                    Pequenos Lotes
                  </p>
                  <p className="text-xs font-semibold tracking-wide">
                    Torra Fresca Semanal
                  </p>
                </motion.div>
              </div>

              {/* Bottom Coffee Roast & Aroma Strip inside visual showcase */}
              <div className="mt-4 pt-3.5 border-t border-[#231915]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B584C]">
                <span className="font-medium text-[#231915] inline-flex items-center gap-2">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full bg-[#7D4E2D] border border-[#231915]/20"
                    aria-hidden="true"
                  />
                  <span>100% Arábica · Notas de caramelo, cacau e mel</span>
                </span>
                <span className="font-mono tabular-nums text-[#231915]/80">
                  Torra Média-Clara
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
