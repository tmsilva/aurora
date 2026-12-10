import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Coffee, X } from 'lucide-react';

type Frequency = 'Mensal' | 'Quinzenal';
type GrindOption =
  | 'Em Grãos'
  | 'Para Coado (V60/Filtro)'
  | 'Para Prensa Francesa'
  | 'Para Espresso';
type WeightOption = '250g' | '500g' | '1kg';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const FREQUENCIES: { value: Frequency; detail: string }[] = [
  { value: 'Mensal', detail: '1 remessa por mês' },
  { value: 'Quinzenal', detail: 'A cada 15 dias · 10% off' },
];

const GRIND_OPTIONS: GrindOption[] = [
  'Em Grãos',
  'Para Coado (V60/Filtro)',
  'Para Prensa Francesa',
  'Para Espresso',
];

const WEIGHT_OPTIONS: {
  value: WeightOption;
  basePrice: number;
  cups: string;
}[] = [
  { value: '250g', basePrice: 58, cups: '~16 xícaras' },
  { value: '500g', basePrice: 108, cups: '~33 xícaras' },
  { value: '1kg', basePrice: 198, cups: '~66 xícaras' },
];

const BURST_PARTICLES = [
  { angle: 0, distance: 34, color: '#C25934' },
  { angle: 45, distance: 40, color: '#D99B52' },
  { angle: 90, distance: 32, color: '#C25934' },
  { angle: 135, distance: 38, color: '#D99B52' },
  { angle: 180, distance: 34, color: '#C25934' },
  { angle: 225, distance: 40, color: '#D99B52' },
  { angle: 270, distance: 32, color: '#C25934' },
  { angle: 315, distance: 38, color: '#D99B52' },
];

export const SubscriptionConfigurator: React.FC = () => {
  const [frequency, setFrequency] = useState<Frequency>('Mensal');
  const [grind, setGrind] = useState<GrindOption>('Em Grãos');
  const [weight, setWeight] = useState<WeightOption>('500g');
  const [showConfirmation, setShowConfirmation] = useState(false);

  const summary = useMemo(() => {
    const selectedWeight =
      WEIGHT_OPTIONS.find((w) => w.value === weight) || WEIGHT_OPTIONS[1];
    const discountRate = frequency === 'Quinzenal' ? 0.1 : 0;
    const rawPrice = selectedWeight.basePrice;
    const finalPrice = Math.round(rawPrice * (1 - discountRate));
    const savings = rawPrice - finalPrice;
    const freeShipping = weight !== '250g' || frequency === 'Quinzenal';

    return {
      finalPrice,
      rawPrice,
      savings,
      cups: selectedWeight.cups,
      freeShipping,
    };
  }, [frequency, weight]);

  return (
    <section
      id="assinatura"
      className="py-20 sm:py-28 bg-[#EFE8DF]/55 border-t border-[#231915]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Configurator Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C25934]">
                Clube Aurora
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231915] leading-tight">
                Torra fresca na sua rotina, no seu ritmo
              </h2>
              <p className="text-sm sm:text-base text-[#6B584C] leading-relaxed max-w-xl">
                Receba microlotes recém-saídos do torrador em até 48 horas após a
                torra, ajustados exatamente para o seu método favorito.
              </p>
            </div>

            <div className="space-y-6">
              {/* 1. Frequência */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B584C]">
                  1. Frequência de Entrega
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {FREQUENCIES.map((item) => {
                    const active = frequency === item.value;
                    return (
                      <motion.button
                        key={item.value}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFrequency(item.value)}
                        aria-pressed={active}
                        className={`p-4 rounded-xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] ${
                          active
                            ? 'bg-[#231915] text-[#F7F3EE] border-[#231915] shadow-md'
                            : 'bg-[#F7F3EE] text-[#231915] border-[#231915]/12 hover:border-[#C25934]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">
                            {item.value}
                          </span>
                          <span
                            className={`text-[11px] font-mono ${
                              active ? 'text-[#D99B52]' : 'text-[#6B584C]'
                            }`}
                          >
                            {item.detail}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Moagem */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B584C]">
                  2. Tipo de Moagem
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {GRIND_OPTIONS.map((option) => {
                    const active = grind === option;
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setGrind(option)}
                        aria-pressed={active}
                        className={`px-4 py-3 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] ${
                          active
                            ? 'bg-[#231915] text-[#F7F3EE] border-[#231915] shadow-md'
                            : 'bg-[#F7F3EE] text-[#231915] border-[#231915]/12 hover:border-[#C25934]'
                        }`}
                      >
                        <span className="truncate">{option}</span>
                        <AnimatePresence>
                          {active && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              exit={{ scale: 0 }}
                              transition={{
                                type: 'spring',
                                stiffness: 450,
                                damping: 24,
                              }}
                              className="shrink-0"
                            >
                              <Check
                                size={15}
                                className="text-[#D99B52]"
                                aria-hidden="true"
                              />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Quantidade */}
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B584C]">
                  3. Quantidade por Remessa
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {WEIGHT_OPTIONS.map((item) => {
                    const active = weight === item.value;
                    return (
                      <motion.button
                        key={item.value}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setWeight(item.value)}
                        aria-pressed={active}
                        className={`p-3.5 rounded-xl border text-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] ${
                          active
                            ? 'bg-[#231915] text-[#F7F3EE] border-[#231915] shadow-md'
                            : 'bg-[#F7F3EE] text-[#231915] border-[#231915]/12 hover:border-[#C25934]'
                        }`}
                      >
                        <span className="block font-mono text-base font-medium">
                          {item.value}
                        </span>
                        <span
                          className={`block text-[11px] mt-0.5 ${
                            active ? 'text-[#EFE8DF]/75' : 'text-[#6B584C]'
                          }`}
                        >
                          {item.cups}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Live Dynamic Summary Card (sticky on desktop, prominent on mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="relative overflow-hidden bg-[#F7F3EE] border border-[#231915]/15 rounded-2xl p-6 sm:p-8 space-y-6 shadow-[0_18px_42px_-20px_rgba(35,25,21,0.24)]">
              {/* Sweeping golden light highlight across summary card whenever configuration updates */}
              <motion.div
                key={`shimmer-${frequency}-${grind}-${weight}`}
                initial={{ x: '-110%', opacity: 0.85 }}
                animate={{ x: '130%', opacity: 0 }}
                transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#D99B52]/18 to-transparent skew-x-[-18deg]"
                aria-hidden="true"
              />

              <div className="relative z-10 flex items-center justify-between gap-4 pb-5 border-b border-[#231915]/10">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C25934]">
                    Resumo da Seleção
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#231915] mt-1">
                    Assinatura Aurora
                  </h3>
                </div>

                {/* Miniature Craft Coffee Bag Visual Preview */}
                <motion.div
                  key={`bag-${weight}-${frequency}`}
                  initial={{ rotate: -6, scale: 0.92 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  className="shrink-0 w-16 h-20 rounded-lg bg-[#231915] p-1.5 flex flex-col justify-between shadow-md border border-[#D99B52]/30"
                  aria-hidden="true"
                >
                  <div className="h-2.5 w-full rounded-[2px] bg-[#C25934] flex items-center justify-center">
                    <span className="text-[5.5px] font-bold tracking-widest text-[#F7F3EE]">
                      AURORA
                    </span>
                  </div>
                  <div className="bg-[#F7F3EE] rounded-[3px] px-1 py-1.5 text-center space-y-0.5">
                    <span className="block font-serif text-[7px] font-semibold text-[#231915] leading-none">
                      Cerrado
                    </span>
                    <span className="block font-mono text-[8px] font-semibold text-[#C25934] leading-none tabular-nums">
                      {weight}
                    </span>
                  </div>
                </motion.div>
              </div>

              <dl className="relative z-10 space-y-3.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#6B584C]">Frequência</dt>
                  <dd className="font-semibold text-[#231915]">{frequency}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#6B584C]">Moagem</dt>
                  <dd className="font-semibold text-[#231915] text-right">
                    {grind}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#6B584C]">Quantidade</dt>
                  <dd className="font-mono font-medium text-[#231915] tabular-nums">
                    {weight} ({summary.cups})
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#6B584C]">Frete Cerrado Express</dt>
                  <dd className="font-medium text-[#231915]">
                    {summary.freeShipping ? 'Cortesia' : 'R$ 14,00'}
                  </dd>
                </div>
              </dl>

              <div className="relative z-10 pt-5 border-t border-[#231915]/10 space-y-5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#6B584C] block">
                      Valor por entrega
                    </span>
                    <AnimatePresence mode="wait">
                      {summary.savings > 0 && (
                        <motion.span
                          key={summary.savings}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="text-xs text-[#C25934] font-medium block"
                        >
                          Economia de R$ {summary.savings},00 por remessa
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="text-right overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={summary.finalPrice}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                        className="font-mono text-3xl font-medium text-[#231915] tabular-nums block"
                      >
                        R$ {summary.finalPrice},00
                      </motion.span>
                    </AnimatePresence>
                    <span className="text-xs text-[#6B584C] block">
                      / {frequency === 'Mensal' ? 'mês' : 'quinzena'}
                    </span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{
                    y: -2,
                    boxShadow: '0 14px 28px -10px rgba(194, 89, 52, 0.55)',
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowConfirmation(true)}
                  className="group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#F7F3EE] bg-[#C25934] hover:bg-[#a94927] rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EE]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="relative z-10">Simular Assinatura</span>
                </motion.button>

                <p className="text-[11px] text-[#6B584C] text-center">
                  Sem fidelidade · Pause, troque a moagem ou cancele quando
                  quiser.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Confirmation Modal with Festive Particle Burst */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F1713]/75 backdrop-blur-sm"
            onClick={() => setShowConfirmation(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sub-confirm-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#F7F3EE] text-[#231915] border border-[#231915]/15 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="relative">
                  {/* Celebratory radiating dots */}
                  {BURST_PARTICLES.map((p, idx) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const tx = Math.cos(rad) * p.distance;
                    const ty = Math.sin(rad) * p.distance;
                    return (
                      <motion.span
                        key={idx}
                        aria-hidden="true"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{ x: tx, y: ty, scale: [0, 1.3, 0], opacity: [1, 1, 0] }}
                        transition={{ duration: 0.75, delay: 0.08, ease: EASE_EDITORIAL }}
                        style={{ backgroundColor: p.color }}
                        className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full pointer-events-none"
                      />
                    );
                  })}
                  <motion.div
                    initial={{ scale: 0.6, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                    className="w-11 h-11 rounded-xl bg-[#C25934]/12 text-[#C25934] flex items-center justify-center relative z-10"
                  >
                    <Coffee size={20} aria-hidden="true" />
                  </motion.div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowConfirmation(false)}
                  aria-label="Fechar confirmação"
                  className="w-9 h-9 rounded-lg bg-[#EFE8DF] hover:bg-[#e4dacd] flex items-center justify-center text-[#231915] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C25934]">
                  Simulação Concluída
                </p>
                <h3
                  id="sub-confirm-title"
                  className="font-serif text-2xl font-semibold text-[#231915]"
                >
                  Seu plano Aurora está pronto
                </h3>
                <p className="text-sm text-[#6B584C] leading-relaxed">
                  Selecionamos o microlote{' '}
                  <strong className="text-[#231915]">
                    Serra do Salitre — Catuaí Vermelho
                  </strong>{' '}
                  para inaugurar sua primeira remessa recém-torrada.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#EFE8DF] border border-[#231915]/10 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B584C]">Frequência</span>
                  <span className="font-semibold text-[#231915]">
                    {frequency}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B584C]">Peso por remessa</span>
                  <span className="font-mono font-medium text-[#231915] tabular-nums">
                    {weight} ({summary.cups})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B584C]">Moagem</span>
                  <span className="font-semibold text-[#231915]">{grind}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B584C]">Frete Cerrado Express</span>
                  <span className="font-medium text-[#231915]">
                    {summary.freeShipping ? 'Cortesia' : 'R$ 14,00'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#231915]/10">
                  <span className="text-[#6B584C]">Total por entrega</span>
                  <span className="font-mono font-semibold text-[#C25934] tabular-nums">
                    R$ {summary.finalPrice},00
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowConfirmation(false)}
                  className="py-3 px-4 rounded-xl bg-[#231915] hover:bg-[#C25934] text-[#F7F3EE] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
                >
                  Editar Configuração
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setFrequency('Mensal');
                    setGrind('Em Grãos');
                    setWeight('500g');
                    setShowConfirmation(false);
                  }}
                  className="py-3 px-4 rounded-xl bg-[#EFE8DF] hover:bg-[#e4dacd] text-[#231915] border border-[#231915]/12 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
                >
                  Recomeçar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
