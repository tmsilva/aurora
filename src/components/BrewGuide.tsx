import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  Clock,
  Droplets,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Thermometer,
} from 'lucide-react';
import { BrewMethodId } from '../data/coffees';
import {
  BREWING_METHODS,
  calculateRecipe,
  GRIND_SCALE_LABELS,
  VOLUME_PRESETS,
} from '../data/brewingMethods';

interface BrewGuideProps {
  selectedMethod: BrewMethodId;
  onSelectMethod: (method: BrewMethodId) => void;
  volumeMl: number;
  onChangeVolumeMl: (ml: number) => void;
}

const METHOD_ORDER: BrewMethodId[] = ['v60', 'french_press', 'aeropress', 'moka'];
const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const formatClock = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const MethodSilhouette: React.FC<{
  methodId: BrewMethodId;
  timerRatio: number;
  timerRunning: boolean;
}> = ({ methodId, timerRatio, timerRunning }) => {
  // Show a gentle idle level or live extraction fill level when timer progresses
  const fillScale = timerRunning || timerRatio > 0 ? Math.max(0.15, timerRatio) : 0.45;

  switch (methodId) {
    case 'v60':
      return (
        <motion.svg
          key="v60-svg"
          viewBox="0 0 80 80"
          fill="none"
          className="w-16 h-16 shrink-0"
          aria-hidden="true"
        >
          {/* Rising liquid inside server */}
          <motion.path
            d="M25.5 67 L54.5 67 L53 55 L27 55 Z"
            fill="#C25934"
            fillOpacity="0.45"
            animate={{ scaleY: fillScale }}
            transition={{ duration: 0.4 }}
            style={{ transformOrigin: '40px 67px' }}
          />
          <motion.path
            d="M16 18 L64 18 L44 48 L36 48 Z"
            stroke="#D99B52"
            strokeWidth="1.6"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          />
          <motion.line
            x1="22"
            y1="26"
            x2="58"
            y2="26"
            stroke="#F7F3EE"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
          />
          <motion.ellipse
            cx="40"
            cy="49"
            rx="16"
            ry="3"
            stroke="#F7F3EE"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            style={{ transformOrigin: '40px 49px' }}
          />
          <motion.path
            d="M27 52 L53 52 L56 68 C56 71, 24 71, 24 68 Z"
            stroke="#F7F3EE"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_EDITORIAL }}
          />
          {/* Continuous extraction droplets */}
          <motion.circle
            cx="40"
            cy="53"
            r="1.7"
            fill="#D99B52"
            animate={{ y: [0, 12], opacity: [0, 1, 0] }}
            transition={{
              duration: timerRunning ? 0.75 : 1.7,
              repeat: Infinity,
              ease: 'easeIn',
            }}
          />
          <motion.circle
            cx="40"
            cy="53"
            r="1.3"
            fill="#C25934"
            animate={{ y: [0, 11], opacity: [0, 0.9, 0] }}
            transition={{
              duration: timerRunning ? 0.75 : 1.7,
              delay: timerRunning ? 0.38 : 0.85,
              repeat: Infinity,
              ease: 'easeIn',
            }}
          />
        </motion.svg>
      );
    case 'french_press':
      return (
        <motion.svg
          key="fp-svg"
          viewBox="0 0 80 80"
          fill="none"
          className="w-16 h-16 shrink-0"
          aria-hidden="true"
        >
          {/* Extraction liquid */}
          <rect
            x="25.5"
            y="42"
            width="29"
            height="24.5"
            rx="2"
            fill="#C25934"
            fillOpacity="0.4"
          />
          <motion.g
            animate={{ y: timerRunning ? [0, 10, 0] : [0, 4, 0] }}
            transition={{
              duration: timerRunning ? 2.2 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <line
              x1="40"
              y1="10"
              x2="40"
              y2="46"
              stroke="#D99B52"
              strokeWidth="1.6"
            />
            <circle cx="40" cy="10" r="3" fill="#D99B52" />
            <line
              x1="26"
              y1="46"
              x2="54"
              y2="46"
              stroke="#C25934"
              strokeWidth="1.8"
            />
          </motion.g>
          <motion.line
            x1="24"
            y1="20"
            x2="56"
            y2="20"
            stroke="#F7F3EE"
            strokeWidth="1.6"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45 }}
          />
          <motion.rect
            x="24"
            y="20"
            width="32"
            height="48"
            rx="4"
            stroke="#F7F3EE"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M56 28 C64 28, 64 56, 56 56"
            stroke="#F7F3EE"
            strokeOpacity="0.5"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          />
        </motion.svg>
      );
    case 'aeropress':
      return (
        <motion.svg
          key="ap-svg"
          viewBox="0 0 80 80"
          fill="none"
          className="w-16 h-16 shrink-0"
          aria-hidden="true"
        >
          <motion.rect
            x="29"
            y="14"
            width="22"
            height="22"
            rx="2"
            stroke="#D99B52"
            strokeWidth="1.5"
            animate={{ y: timerRunning ? [0, 7, 0] : [0, 3, 0] }}
            transition={{
              duration: timerRunning ? 2 : 2.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <motion.rect
            x="25"
            y="28"
            width="30"
            height="30"
            rx="2"
            stroke="#F7F3EE"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          />
          <line
            x1="21"
            y1="58"
            x2="59"
            y2="58"
            stroke="#C25934"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <motion.path
            d="M31 58 L49 58 L47 68 L33 68 Z"
            stroke="#F7F3EE"
            strokeOpacity="0.55"
            strokeWidth="1.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.2 }}
          />
          <motion.circle
            cx="40"
            cy="60"
            r="1.5"
            fill="#D99B52"
            animate={{ y: [0, 6], opacity: [0, 1, 0] }}
            transition={{
              duration: timerRunning ? 0.7 : 1.6,
              repeat: Infinity,
              ease: 'easeIn',
            }}
          />
        </motion.svg>
      );
    case 'moka':
      return (
        <motion.svg
          key="moka-svg"
          viewBox="0 0 80 80"
          fill="none"
          className="w-16 h-16 shrink-0"
          aria-hidden="true"
        >
          <motion.path
            d="M26 16 L54 16 L50 40 L30 40 Z"
            stroke="#F7F3EE"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          />
          <motion.path
            d="M30 40 L50 40 L56 68 L24 68 Z"
            stroke="#D99B52"
            strokeWidth="1.6"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, delay: 0.15, ease: EASE_EDITORIAL }}
          />
          <path d="M36 16 L44 16 L42 11 L38 11 Z" fill="#C25934" />
          <motion.path
            d="M53 22 C63 22, 63 38, 52 38"
            stroke="#F7F3EE"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          />
          {/* Animated percolating steam wisps */}
          <motion.path
            d="M39 7 C36 3, 43 0, 39 -5"
            stroke="#D99B52"
            strokeWidth="1.4"
            strokeLinecap="round"
            animate={{ y: [2, -6, 2], opacity: [0.2, 0.85, 0.2] }}
            transition={{
              duration: timerRunning ? 1.4 : 2.3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.svg>
      );
  }
};

export const BrewGuide: React.FC<BrewGuideProps> = ({
  selectedMethod,
  onSelectMethod,
  volumeMl,
  onChangeVolumeMl,
}) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const recipe = useMemo(
    () => calculateRecipe(selectedMethod, volumeMl),
    [selectedMethod, volumeMl]
  );

  // Reset timer and checklist when switching brewing method
  useEffect(() => {
    setTimerRunning(false);
    setElapsedSeconds(0);
    setCheckedSteps({});
  }, [selectedMethod]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const toggleStep = (stepId: string) => {
    setCheckedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const completedCount = recipe.method.steps.filter(
    (s) => checkedSteps[s.id]
  ).length;

  const timerRatio = Math.min(1, elapsedSeconds / recipe.method.totalTimeSeconds);

  const activeTimedStepIndex = useMemo(() => {
    if (elapsedSeconds === 0 && !timerRunning) return -1;
    const steps = recipe.method.steps;
    for (let i = steps.length - 1; i >= 0; i--) {
      if (elapsedSeconds >= steps[i].targetSeconds) {
        return i;
      }
    }
    return 0;
  }, [elapsedSeconds, timerRunning, recipe.method.steps]);

  return (
    <section
      id="preparo"
      className="py-20 sm:py-28 bg-[#1F1713] text-[#F7F3EE] tracking-[0.005em] relative overflow-hidden"
    >
      {/* Ambient Warm Roast Halo inside dark contrast section */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: timerRunning ? [0.28, 0.5, 0.28] : [0.16, 0.28, 0.16],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-20 left-1/4 w-[620px] h-[620px] rounded-full bg-radial from-[#C25934]/22 via-[#D99B52]/8 to-transparent blur-3xl"
      />

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D99B52]">
              Guia de Extração Interativo
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#F7F3EE] leading-tight">
              Precisão artesanal da balança à xícara
            </h2>
            <p className="text-sm sm:text-base text-[#EFE8DF]/75 leading-relaxed">
              Escolha o método, ajuste o volume desejado e acompanhe proporções,
              moagem e tempos calculados em tempo real.
            </p>
          </div>

          {/* 4 Interactive Method Tabs with gliding layoutId indicator */}
          <div
            role="tablist"
            aria-label="Selecionar método de preparo"
            className="flex flex-wrap items-center gap-1 p-1.5 bg-[#2B201B] border border-[#F7F3EE]/10 rounded-xl self-start lg:self-auto"
          >
            {METHOD_ORDER.map((id) => {
              const method = BREWING_METHODS[id];
              const isActive = selectedMethod === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectMethod(id)}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52] ${
                    isActive
                      ? 'text-[#F7F3EE]'
                      : 'text-[#EFE8DF]/70 hover:text-[#F7F3EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="brew-method-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#C25934] rounded-lg shadow-[0_6px_18px_-4px_rgba(194,89,52,0.65)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{method.shortName}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Interactive Tool Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Panel: Parameters, Volume Control, Granulometry & Timer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Method Overview + Volume Controls */}
            <div className="bg-[#291E19]/95 backdrop-blur-sm border border-[#F7F3EE]/12 rounded-2xl p-6 space-y-6 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedMethod}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="space-y-1.5"
                  >
                    <h3 className="font-serif text-2xl font-semibold text-[#F7F3EE]">
                      {recipe.method.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#EFE8DF]/75 leading-relaxed">
                      {recipe.method.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
                <MethodSilhouette
                  methodId={selectedMethod}
                  timerRatio={timerRatio}
                  timerRunning={timerRunning}
                />
              </div>

              {/* Volume Preset Buttons + Slider */}
              <div className="pt-5 border-t border-[#F7F3EE]/10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="volume-slider"
                    className="text-xs font-semibold uppercase tracking-wider text-[#EFE8DF]/80"
                  >
                    Volume Desejado
                  </label>
                  <motion.span
                    key={volumeMl}
                    initial={{ opacity: 0.6, y: -3, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.18 }}
                    className="font-mono text-lg font-medium text-[#D99B52] tabular-nums"
                  >
                    {volumeMl} ml
                  </motion.span>
                </div>

                {/* Preset quick buttons */}
                <div className="grid grid-cols-3 gap-2">
                  {VOLUME_PRESETS.map((preset) => {
                    const active = volumeMl === preset;
                    return (
                      <motion.button
                        key={preset}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onChangeVolumeMl(preset)}
                        className={`py-2 px-3 rounded-lg text-xs font-mono font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52] ${
                          active
                            ? 'bg-[#F7F3EE] text-[#1F1713] shadow-sm'
                            : 'bg-[#1F1713] text-[#EFE8DF]/80 border border-[#F7F3EE]/10 hover:border-[#D99B52]/50'
                        }`}
                      >
                        {preset} ml
                      </motion.button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <input
                    id="volume-slider"
                    type="range"
                    min={100}
                    max={600}
                    step={10}
                    value={volumeMl}
                    onChange={(e) => onChangeVolumeMl(Number(e.target.value))}
                    className="w-full aurora-slider"
                    aria-label="Ajustar volume de água em mililitros"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#EFE8DF]/50 tabular-nums">
                    <span>100ml (1 dose)</span>
                    <span>350ml</span>
                    <span>600ml (jarra)</span>
                  </div>
                </div>
              </div>

              {/* Real-time Calculated Recipe Telemetry */}
              <div className="pt-5 border-t border-[#F7F3EE]/10 grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#1F1713] border border-[#F7F3EE]/8">
                  <div className="flex items-center gap-1.5 text-xs text-[#EFE8DF]/65">
                    <Scale
                      size={14}
                      className="text-[#D99B52]"
                      aria-hidden="true"
                    />
                    <span>Café Moído</span>
                  </div>
                  <motion.p
                    key={`g-${selectedMethod}-${recipe.coffeeGrams}`}
                    initial={{ color: '#D99B52', scale: 0.95 }}
                    animate={{ color: '#F7F3EE', scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="font-mono text-2xl font-medium mt-1 tabular-nums origin-left"
                  >
                    {recipe.coffeeGrams}g
                  </motion.p>
                  <p className="font-mono text-[11px] text-[#EFE8DF]/50 mt-0.5 tabular-nums">
                    Proporção {recipe.ratioText}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1F1713] border border-[#F7F3EE]/8">
                  <div className="flex items-center gap-1.5 text-xs text-[#EFE8DF]/65">
                    <Droplets
                      size={14}
                      className="text-[#D99B52]"
                      aria-hidden="true"
                    />
                    <span>Água Filtrada</span>
                  </div>
                  <motion.p
                    key={`ml-${selectedMethod}-${recipe.waterMl}`}
                    initial={{ color: '#D99B52', scale: 0.95 }}
                    animate={{ color: '#F7F3EE', scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="font-mono text-2xl font-medium mt-1 tabular-nums origin-left"
                  >
                    {recipe.waterMl}ml
                  </motion.p>
                  <p className="text-[11px] text-[#EFE8DF]/50 mt-0.5">
                    Mineralização leve
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1F1713] border border-[#F7F3EE]/8">
                  <div className="flex items-center gap-1.5 text-xs text-[#EFE8DF]/65">
                    <Thermometer
                      size={14}
                      className="text-[#C25934]"
                      aria-hidden="true"
                    />
                    <span>Temperatura</span>
                  </div>
                  <motion.p
                    key={`temp-${selectedMethod}-${recipe.method.waterTempC}`}
                    initial={{ color: '#D99B52', scale: 0.95 }}
                    animate={{ color: '#F7F3EE', scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="font-mono text-xl font-medium mt-1 tabular-nums origin-left"
                  >
                    {recipe.method.waterTempC}°C
                  </motion.p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#1F1713] border border-[#F7F3EE]/8">
                  <div className="flex items-center gap-1.5 text-xs text-[#EFE8DF]/65">
                    <Clock
                      size={14}
                      className="text-[#C25934]"
                      aria-hidden="true"
                    />
                    <span>Tempo Total</span>
                  </div>
                  <motion.p
                    key={`time-${selectedMethod}-${recipe.method.totalTimeFormatted}`}
                    initial={{ color: '#D99B52', scale: 0.95 }}
                    animate={{ color: '#F7F3EE', scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="font-mono text-xl font-medium mt-1 tabular-nums origin-left"
                  >
                    {recipe.method.totalTimeFormatted}
                  </motion.p>
                </div>
              </div>

              {/* Granulometry Visual Indicator with Coffee Grind Particle Texture */}
              <div className="pt-5 border-t border-[#F7F3EE]/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#EFE8DF]/80">
                    Moagem Recomendada
                  </span>
                  <span className="text-xs font-semibold text-[#D99B52]">
                    {recipe.method.grindLabel}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {GRIND_SCALE_LABELS.map((item) => {
                    const isSelected = item.level === recipe.method.grindLevel;
                    const particleColor = isSelected ? '#D99B52' : '#EFE8DF';
                    const particleOpacity = isSelected ? 0.95 : 0.42;

                    return (
                      <motion.div
                        key={item.level}
                        animate={
                          isSelected
                            ? {
                                scale: 1.04,
                                boxShadow: '0 0 16px -4px rgba(194,89,52,0.55)',
                              }
                            : { scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)' }
                        }
                        transition={{ duration: 0.24 }}
                        className={`p-2 rounded-lg border text-center transition-colors ${
                          isSelected
                            ? 'bg-[#C25934]/25 border-[#C25934] text-[#F7F3EE]'
                            : 'bg-[#1F1713]/70 border-[#F7F3EE]/8 text-[#EFE8DF]/45'
                        }`}
                      >
                        <div className="h-5 flex items-center justify-center mb-1">
                          <svg
                            viewBox="0 0 36 20"
                            className="w-8 h-4"
                            aria-hidden="true"
                          >
                            {item.level === 1 && (
                              <g fill={particleColor} fillOpacity={particleOpacity}>
                                <circle cx="8" cy="12" r="1" />
                                <circle cx="12" cy="9" r="0.9" />
                                <circle cx="15" cy="13" r="1" />
                                <circle cx="18" cy="10" r="0.9" />
                                <circle cx="21" cy="13" r="1" />
                                <circle cx="24" cy="9" r="0.9" />
                                <circle cx="27" cy="12" r="1" />
                                <circle cx="14" cy="7" r="0.8" />
                                <circle cx="22" cy="7" r="0.8" />
                              </g>
                            )}
                            {item.level === 2 && (
                              <g fill={particleColor} fillOpacity={particleOpacity}>
                                <circle cx="9" cy="12" r="1.4" />
                                <circle cx="14" cy="8" r="1.3" />
                                <circle cx="18" cy="13" r="1.4" />
                                <circle cx="23" cy="9" r="1.3" />
                                <circle cx="27" cy="12" r="1.4" />
                                <circle cx="19" cy="7" r="1.2" />
                              </g>
                            )}
                            {item.level === 3 && (
                              <g fill={particleColor} fillOpacity={particleOpacity}>
                                <circle cx="10" cy="12" r="1.9" />
                                <circle cx="16" cy="8" r="1.8" />
                                <circle cx="21" cy="13" r="1.9" />
                                <circle cx="26" cy="9" r="1.7" />
                              </g>
                            )}
                            {item.level === 4 && (
                              <g fill={particleColor} fillOpacity={particleOpacity}>
                                <rect x="8" y="9" width="4.2" height="3.8" rx="1.2" transform="rotate(-12 10 11)" />
                                <rect x="16" y="7" width="4.4" height="4" rx="1.3" transform="rotate(18 18 9)" />
                                <rect x="23" y="10" width="4.2" height="3.8" rx="1.2" transform="rotate(-8 25 12)" />
                              </g>
                            )}
                            {item.level === 5 && (
                              <g fill={particleColor} fillOpacity={particleOpacity}>
                                <rect x="7" y="8" width="5.5" height="5" rx="1.5" transform="rotate(-15 10 10)" />
                                <rect x="16" y="7" width="5.8" height="5.2" rx="1.6" transform="rotate(20 19 9)" />
                                <rect x="24" y="9" width="5.2" height="4.8" rx="1.4" transform="rotate(-10 26 11)" />
                              </g>
                            )}
                          </svg>
                        </div>
                        <span className="block text-[10px] font-medium leading-tight truncate">
                          {item.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
                <p className="text-xs text-[#EFE8DF]/65">
                  Referência tátil: {recipe.method.grindComparison}.
                </p>
              </div>
            </div>

            {/* Functional Extraction Timer with Live Copper Halo Glow */}
            <motion.div
              animate={
                timerRunning
                  ? {
                      borderColor: 'rgba(217, 155, 82, 0.7)',
                      boxShadow: '0 0 34px -10px rgba(217, 155, 82, 0.4)',
                    }
                  : {
                      borderColor: 'rgba(247, 243, 238, 0.12)',
                      boxShadow: '0 10px 30px -15px rgba(0, 0, 0, 0.3)',
                    }
              }
              transition={{ duration: 0.35 }}
              className="bg-[#291E19]/95 border rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B52]">
                      Cronômetro de Extração
                    </p>
                    {timerRunning && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#EFE8DF]">
                        <motion.span
                          animate={{ opacity: [1, 0.3, 1], scale: [1, 1.25, 1] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                          className="w-1.5 h-1.5 rounded-full bg-[#D99B52]"
                          aria-hidden="true"
                        />
                        <span>Extraindo</span>
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#EFE8DF]/65 mt-0.5">
                    Alvo: {recipe.method.totalTimeFormatted} ·{' '}
                    {recipe.method.shortName}
                  </p>
                </div>
                <div className="font-mono text-3xl font-medium text-[#F7F3EE] tabular-nums">
                  {formatClock(elapsedSeconds)}
                </div>
              </div>

              {/* GPU scaleX progress bar */}
              <div className="w-full h-1.5 rounded-full bg-[#1F1713] overflow-hidden">
                <motion.div
                  animate={{ scaleX: timerRatio }}
                  transition={{ duration: 0.4, ease: 'linear' }}
                  className="h-full w-full bg-gradient-to-r from-[#C25934] to-[#D99B52] origin-left"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1F1713] bg-[#D99B52] hover:bg-[#e5aa63] rounded-xl transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52]"
                >
                  {timerRunning ? (
                    <>
                      <Pause size={15} aria-hidden="true" />
                      <span>Pausar Timer</span>
                    </>
                  ) : (
                    <>
                      <Play size={15} aria-hidden="true" />
                      <span>
                        {elapsedSeconds > 0
                          ? 'Retomar Timer'
                          : 'Iniciar Timer de Extração'}
                      </span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setTimerRunning(false);
                    setElapsedSeconds(0);
                  }}
                  aria-label="Reiniciar cronômetro"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#EFE8DF]/80 hover:text-[#F7F3EE] bg-[#1F1713] border border-[#F7F3EE]/12 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52]"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Zerar</span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Panel: Numbered Step-by-Step Interactive Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 bg-[#291E19]/95 backdrop-blur-sm border border-[#F7F3EE]/12 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl"
          >
            <div className="pb-5 border-b border-[#F7F3EE]/10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F7F3EE]">
                    Passo a passo da extração
                  </h3>
                  <p className="text-xs sm:text-sm text-[#EFE8DF]/70 mt-1">
                    {recipe.method.sensoryResult}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#D99B52] tabular-nums">
                    {completedCount}/{recipe.method.steps.length} concluídos
                  </span>
                  {completedCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setCheckedSteps({})}
                      className="text-xs text-[#EFE8DF]/65 hover:text-[#F7F3EE] underline underline-offset-4 cursor-pointer"
                    >
                      Limpar
                    </button>
                  )}
                </div>
              </div>

              {/* Step completion visual progress bar */}
              <div
                className="w-full h-1.5 rounded-full bg-[#1F1713] overflow-hidden"
                role="progressbar"
                aria-label="Progresso das etapas de extração"
                aria-valuenow={completedCount}
                aria-valuemin={0}
                aria-valuemax={recipe.method.steps.length}
              >
                <motion.div
                  animate={{
                    scaleX: completedCount / recipe.method.steps.length,
                  }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="h-full w-full bg-gradient-to-r from-[#C25934] to-[#D99B52] origin-left"
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.ol
                key={selectedMethod}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="space-y-3.5"
              >
                {recipe.method.steps.map((step, index) => {
                  const isChecked = !!checkedSteps[step.id];
                  const isCurrentTimed = activeTimedStepIndex === index;

                  return (
                    <motion.li
                      key={step.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: index * 0.05,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <motion.button
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        aria-pressed={isChecked}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.15 }}
                        className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-150 flex items-start gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B52] ${
                          isChecked
                            ? 'bg-[#1F1713]/60 border-[#D99B52]/40 opacity-80'
                            : isCurrentTimed
                              ? 'bg-[#C25934]/18 border-[#C25934] shadow-[0_0_24px_-8px_rgba(194,89,52,0.65)]'
                              : 'bg-[#1F1713] border-[#F7F3EE]/10 hover:border-[#D99B52]/45'
                        }`}
                      >
                        {/* Interactive Check Indicator with Spring Pop */}
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#D99B52] border-[#D99B52] text-[#1F1713]'
                              : 'border-[#F7F3EE]/25 text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <AnimatePresence>
                            {isChecked && (
                              <motion.span
                                initial={{ scale: 0, rotate: -20 }}
                                animate={{ scale: 1, rotate: 0 }}
                                exit={{ scale: 0 }}
                                transition={{
                                  type: 'spring',
                                  stiffness: 500,
                                  damping: 25,
                                }}
                              >
                                <Check size={14} strokeWidth={2.5} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </span>

                        <div className="flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`text-sm sm:text-base font-semibold transition-colors ${
                                isChecked
                                  ? 'line-through text-[#EFE8DF]/60'
                                  : 'text-[#F7F3EE]'
                              }`}
                            >
                              {String(index + 1).padStart(2, '0')}. {step.title}
                            </span>
                            <span className="font-mono text-xs text-[#D99B52] tabular-nums shrink-0">
                              {step.timeMark}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#EFE8DF]/75 leading-relaxed">
                            {step.getInstruction(
                              recipe.coffeeGrams,
                              recipe.waterMl
                            )}
                          </p>
                        </div>
                      </motion.button>
                    </motion.li>
                  );
                })}
              </motion.ol>
            </AnimatePresence>

            <div className="pt-4 border-t border-[#F7F3EE]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#EFE8DF]/60">
              <span>
                Dica Aurora: utilize água filtrada com pH neutro próximo a 7.0.
              </span>
              <span className="font-mono tabular-nums">
                Rendimento: ~{Math.round(volumeMl * 0.88)}ml na xícara
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
