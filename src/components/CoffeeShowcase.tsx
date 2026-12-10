import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from 'motion/react';
import { ArrowUpRight, Flame, Mountain, X } from 'lucide-react';
import {
  BrewMethodId,
  COFFEE_LOTS,
  CoffeeLot,
  ROAST_SCALE,
  RoastTone,
  SENSORY_FILTERS,
  SensoryCategory,
} from '../data/coffees';
import { BREWING_METHODS } from '../data/brewingMethods';
import { CoffeeImage } from './CoffeeImage';

interface CoffeeShowcaseProps {
  onSelectLotForBrew: (methodId: BrewMethodId, volumeMl: number) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const RoastSpectrumIndicator: React.FC<{
  roastLevel: string;
  roastTone: RoastTone;
}> = ({ roastLevel, roastTone }) => {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 px-3 rounded-xl bg-[#F7F3EE]/80 border border-[#231915]/8">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[#6B584C]">Grau de Torra:</span>
        <span className="font-semibold text-[#231915]">
          {roastLevel.replace('Torra ', '')}
        </span>
      </div>
      <div
        className="flex items-center gap-1.5"
        aria-label={`Escala de torra: ${roastLevel}`}
      >
        {ROAST_SCALE.map((step) => {
          const isCurrent = step.tone === roastTone;
          return (
            <span
              key={step.tone}
              title={`Torra ${step.label}`}
              className={`inline-block rounded-full transition-transform duration-200 ${
                isCurrent
                  ? 'w-3.5 h-3.5 ring-2 ring-[#C25934]/45 ring-offset-1 ring-offset-[#F7F3EE] scale-110'
                  : 'w-2.5 h-2.5 opacity-45'
              }`}
              style={{ backgroundColor: step.color }}
              aria-hidden="true"
            />
          );
        })}
      </div>
    </div>
  );
};

const AttributeMeter: React.FC<{
  label: string;
  value: number;
  delayBase?: number;
}> = ({ label, value, delayBase = 0 }) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#6B584C] font-medium">{label}</span>
        <span className="font-mono text-[#231915] tabular-nums">
          {value}/5
        </span>
      </div>
      <div
        className="grid grid-cols-5 gap-1"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={1}
        aria-valuemax={5}
      >
        {[1, 2, 3, 4, 5].map((step) => {
          const filled = step <= value;
          return (
            <div
              key={step}
              className="h-1.5 rounded-full bg-[#231915]/12 overflow-hidden relative"
            >
              {filled && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.4,
                    delay: delayBase + step * 0.055,
                    ease: EASE_EDITORIAL,
                  }}
                  className="h-full w-full bg-gradient-to-r from-[#C25934] to-[#D99B52] origin-left rounded-full group-hover:brightness-110 transition-[filter] duration-200"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface CoffeeCardProps {
  lot: CoffeeLot;
  index: number;
  onOpenModal: (lot: CoffeeLot) => void;
}

const CoffeeCard: React.FC<CoffeeCardProps> = ({ lot, index, onOpenModal }) => {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(217, 155, 82, 0.2), rgba(194, 89, 52, 0.08) 45%, transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: EASE_EDITORIAL,
      }}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden bg-[#EFE8DF]/75 hover:bg-[#EFE8DF] border border-[#231915]/10 hover:border-[#C25934]/45 rounded-2xl p-5 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:shadow-[0_20px_44px_-18px_rgba(194,89,52,0.22)]"
    >
      {/* Interactive Copper-Honey Spotlight following mouse inside card */}
      <motion.div
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        aria-hidden="true"
      />

      {/* Studio Coffee Photography Frame */}
      <div className="relative z-10">
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#231915] border border-[#231915]/10 mb-5">
          <CoffeeImage
            src={lot.image}
            alt={lot.imageAlt}
            fallbackTitle={lot.title}
            fallbackSubtitle={`${lot.altitude} · ${lot.process}`}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
        </div>

        <div className="space-y-4">
          {/* Quiet Unboxed Metadata Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B584C]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#231915] font-medium">
                {lot.lotCode}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{lot.altitude}</span>
              <span aria-hidden="true">·</span>
              <span>{lot.process}</span>
            </div>
            <span className="font-mono font-medium text-[#C25934] tabular-nums">
              {lot.scaScore} pts SCA
            </span>
          </div>

          {/* Title & Sensory Tasting Notes */}
          <div className="space-y-1.5">
            <h3 className="font-serif text-2xl font-semibold text-[#231915] leading-snug group-hover:text-[#C25934] transition-colors duration-200">
              {lot.title}
            </h3>
            <p className="text-sm text-[#6B584C]">
              Notas: {lot.sensoryNotes.join(' · ')}
            </p>
          </div>

          {/* Visual Roast Degree Indicator */}
          <RoastSpectrumIndicator
            roastLevel={lot.roastLevel}
            roastTone={lot.roastTone}
          />

          {/* Sensory Attribute Meters with animated ripple fill */}
          <div className="pt-3 grid grid-cols-3 gap-4">
            <AttributeMeter
              label="Corpo"
              value={lot.attributes.body}
              delayBase={0.05}
            />
            <AttributeMeter
              label="Acidez"
              value={lot.attributes.acidity}
              delayBase={0.12}
            />
            <AttributeMeter
              label="Doçura"
              value={lot.attributes.sweetness}
              delayBase={0.19}
            />
          </div>
        </div>
      </div>

      {/* Card Action Footer */}
      <div className="relative z-10 mt-6 pt-5 border-t border-[#231915]/10 flex items-center justify-between gap-4">
        <div>
          <span className="font-mono text-lg font-medium text-[#231915] tabular-nums">
            R$ {lot.price250g},00
          </span>
          <span className="text-xs text-[#6B584C] ml-1.5">/ 250g</span>
        </div>

        <motion.button
          type="button"
          onClick={() => onOpenModal(lot)}
          whileTap={{ scale: 0.96 }}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#231915] bg-[#F7F3EE] group-hover:bg-[#231915] group-hover:text-[#F7F3EE] border border-[#231915]/15 group-hover:border-[#231915] rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
        >
          <span>Ver Ficha Técnica</span>
          <ArrowUpRight
            size={14}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </motion.button>
      </div>
    </motion.article>
  );
};

export const CoffeeShowcase: React.FC<CoffeeShowcaseProps> = ({
  onSelectLotForBrew,
}) => {
  const [activeFilter, setActiveFilter] = useState<SensoryCategory>('Todos');
  const [selectedLot, setSelectedLot] = useState<CoffeeLot | null>(null);

  const filteredLots =
    activeFilter === 'Todos'
      ? COFFEE_LOTS
      : COFFEE_LOTS.filter((lot) => lot.categories.includes(activeFilter));

  return (
    <section
      id="graos"
      className="py-20 sm:py-28 border-t border-[#231915]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Heading & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12"
        >
          <div className="space-y-3 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C25934]">
              Nossos Lotes
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231915] leading-tight">
              Microlotes sazonais de altitude elevada
            </h2>
            <p className="text-sm sm:text-base text-[#6B584C] leading-relaxed">
              Filtre pelo perfil sensorial desejado e explore o grau de torra,
              notas de xícara e ficha técnica completa de cada fazenda parceira.
            </p>
          </div>

          {/* Interactive Sensory Profile Segmented Filter with discreet lot counts */}
          <div className="flex flex-col items-start lg:items-end gap-2">
            <div
              role="tablist"
              aria-label="Filtrar lotes por perfil sensorial"
              className="flex flex-wrap items-center gap-1 p-1.5 bg-[#EFE8DF] border border-[#231915]/10 rounded-xl"
            >
              {SENSORY_FILTERS.map((category) => {
                const isActive = activeFilter === category;
                const count =
                  category === 'Todos'
                    ? COFFEE_LOTS.length
                    : COFFEE_LOTS.filter((lot) =>
                        lot.categories.includes(category)
                      ).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] ${
                      isActive
                        ? 'text-[#F7F3EE]'
                        : 'text-[#6B584C] hover:text-[#231915]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sensory-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 bg-[#231915] border border-[#C25934]/40 rounded-lg shadow-xs"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{category}</span>
                      <span
                        className={`font-mono text-[10px] tabular-nums ${
                          isActive ? 'text-[#D99B52]' : 'text-[#6B584C]/75'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] font-mono text-[#6B584C] tabular-nums">
              Exibindo {filteredLots.length} de {COFFEE_LOTS.length} microlotes
            </p>
          </div>
        </motion.div>

        {/* 4-lot Grid with smooth layout transitions */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredLots.map((lot, index) => (
              <CoffeeCard
                key={lot.id}
                lot={lot}
                index={index}
                onOpenModal={setSelectedLot}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Technical Sheet Modal / Drawer */}
      <AnimatePresence>
        {selectedLot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F1713]/75 backdrop-blur-sm"
            onClick={() => setSelectedLot(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lot-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F3EE] text-[#231915] border border-[#231915]/15 rounded-2xl shadow-2xl"
            >
              {/* Expanded Editorial Coffee Label Header Band */}
              <div className="bg-[#231915] text-[#F7F3EE] px-6 sm:px-8 py-3 flex items-center justify-between gap-4 text-[11px] font-mono tracking-wider uppercase">
                <span className="text-[#D99B52]">
                  Aurora Torrefação · Ficha Técnica do Lote
                </span>
                <span className="tabular-nums">
                  {selectedLot.lotCode} · {selectedLot.harvest}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#231915]/10">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B584C]">
                      <span>{selectedLot.process}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {selectedLot.altitude}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-[#C25934] tabular-nums">
                        {selectedLot.scaScore} pts SCA
                      </span>
                    </div>
                    <h3
                      id="lot-modal-title"
                      className="font-serif text-2xl sm:text-3xl font-semibold text-[#231915]"
                    >
                      {selectedLot.title}
                    </h3>
                  </div>

                  <motion.button
                    type="button"
                    onClick={() => setSelectedLot(null)}
                    whileHover={{ rotate: 90 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ duration: 0.18 }}
                    aria-label="Fechar ficha técnica"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#EFE8DF] hover:bg-[#e3d9cc] text-[#231915] transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
                  >
                    <X size={18} />
                  </motion.button>
                </div>

                <div className="py-6 space-y-6">
                  {/* Modal Coffee Visual + Story */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#231915]/10 bg-[#231915]">
                      <CoffeeImage
                        src={selectedLot.image}
                        alt={selectedLot.imageAlt}
                        fallbackTitle={selectedLot.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-base text-[#231915]/90 leading-relaxed">
                      {selectedLot.editorialDescription}
                    </p>
                  </div>

                  {/* Technical Specs Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-[#EFE8DF] border border-[#231915]/8">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B584C]">
                        Produtor
                      </p>
                      <p className="text-sm font-semibold text-[#231915] mt-1">
                        {selectedLot.producer}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B584C]">
                        Propriedade
                      </p>
                      <p className="text-sm font-semibold text-[#231915] mt-1">
                        {selectedLot.farm}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B584C] inline-flex items-center gap-1">
                        <Mountain size={12} aria-hidden="true" />
                        Altitude
                      </p>
                      <p className="font-mono text-sm font-semibold text-[#231915] mt-1 tabular-nums">
                        {selectedLot.altitude}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#6B584C] inline-flex items-center gap-1">
                        <Flame size={12} aria-hidden="true" />
                        Torra
                      </p>
                      <p className="text-sm font-semibold text-[#231915] mt-1 inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                          style={{ backgroundColor: selectedLot.roastColorHex }}
                          aria-hidden="true"
                        />
                        <span>
                          {selectedLot.roastLevel.replace('Torra ', '')}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Sensory Notes & Profile */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-serif text-lg font-semibold text-[#231915]">
                        Perfil Sensorial & Torra
                      </h4>
                      <span className="text-xs font-medium text-[#C25934]">
                        {selectedLot.sensoryNotes.join(' · ')}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <AttributeMeter
                        label="Corpo"
                        value={selectedLot.attributes.body}
                      />
                      <AttributeMeter
                        label="Acidez"
                        value={selectedLot.attributes.acidity}
                      />
                      <AttributeMeter
                        label="Doçura"
                        value={selectedLot.attributes.sweetness}
                      />
                    </div>
                    <p className="text-sm text-[#6B584C] leading-relaxed">
                      {selectedLot.roastProfileNotes}
                    </p>
                  </div>

                  {/* Brew & Pairing Recommendation */}
                  <div className="p-4 rounded-xl bg-[#EFE8DF]/70 border border-[#231915]/10 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B584C]">
                      <span className="font-semibold text-[#231915]">
                        Recomendação da Torrefação
                      </span>
                      <span className="font-mono text-[#C25934]">
                        Método ideal:{' '}
                        {BREWING_METHODS[selectedLot.recommendedMethod].name}
                      </span>
                    </div>
                    <p className="text-sm text-[#6B584C]">
                      Harmonização sugerida: {selectedLot.pairingSuggestion}
                    </p>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="pt-5 border-t border-[#231915]/10 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-xl font-medium text-[#231915] tabular-nums">
                      R$ {selectedLot.price250g},00
                    </span>
                    <span className="text-xs text-[#6B584C] ml-1.5">
                      / pacote 250g
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedLot(null)}
                      className="px-4 py-2.5 text-xs font-semibold text-[#6B584C] hover:text-[#231915] transition-colors cursor-pointer"
                    >
                      Fechar
                    </button>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        const method = selectedLot.recommendedMethod;
                        const vol = selectedLot.recommendedVolumeMl;
                        setSelectedLot(null);
                        onSelectLotForBrew(method, vol);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#F7F3EE] bg-[#C25934] hover:bg-[#a94927] rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
                    >
                      <span>Preparar este lote no Guia</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
