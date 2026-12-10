import React from 'react';
import { motion } from 'motion/react';
import { CoffeeImage } from './CoffeeImage';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface TerroirStage {
  number: string;
  title: string;
  metric: string;
  description: string;
  diagram: React.ReactNode;
}

const STAGES: TerroirStage[] = [
  {
    number: '01.',
    title: 'Altitude & Clima',
    metric: '1.150m – 1.300m · Amplitude 14°C',
    description:
      'Nas chapadas altas do Cerrado Mineiro, o inverno seco e as noites frias desaceleram a maturação do fruto, favorecendo maior densidade celular e acúmulo natural de açúcares complexos no grão.',
    diagram: (
      <svg
        viewBox="0 0 240 64"
        fill="none"
        className="w-full h-16"
        aria-hidden="true"
      >
        <motion.path
          d="M0 54 C40 48, 70 28, 118 22 C164 16, 195 32, 240 12"
          stroke="#C25934"
          strokeWidth="1.8"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
        />
        <motion.path
          d="M0 58 C55 55, 95 40, 145 36 C190 32, 215 44, 240 30"
          stroke="#231915"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeDasharray="3 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.95, delay: 0.15, ease: EASE_EDITORIAL }}
        />
        <motion.circle
          cx="118"
          cy="22"
          r="3.5"
          fill="#C25934"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            delay: 0.45,
            type: 'spring',
            stiffness: 400,
            damping: 20,
          }}
          style={{ transformOrigin: '118px 22px' }}
        />
        <motion.circle
          cx="234"
          cy="13"
          r="8"
          stroke="#D99B52"
          strokeWidth="1"
          animate={{ scale: [0.6, 1.5], opacity: [0.7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '234px 13px' }}
        />
        <motion.circle
          cx="234"
          cy="13"
          r="3.8"
          fill="#D99B52"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            delay: 0.7,
            type: 'spring',
            stiffness: 400,
            damping: 20,
          }}
          style={{ transformOrigin: '234px 13px' }}
        />
      </svg>
    ),
  },
  {
    number: '02.',
    title: 'Colheita Seletiva',
    metric: 'Brix 22° – 24° · Fruto Cereja',
    description:
      'Cada talhão é percorrido manualmente em múltiplas passadas. Colhemos apenas frutos no auge da maturação vermelha ou amarela, garantindo ausência de grãos verdes e uniformidade na secagem.',
    diagram: (
      <svg
        viewBox="0 0 240 64"
        fill="none"
        className="w-full h-16"
        aria-hidden="true"
      >
        {/* Coffee branch stem */}
        <motion.path
          d="M14 34 C72 28, 152 36, 226 28"
          stroke="#6B584C"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        />
        {/* Leaf + Green cherry */}
        <motion.ellipse
          cx="44"
          cy="20"
          rx="10"
          ry="4.5"
          transform="rotate(-24 44 20)"
          fill="#8A9A5B"
          fillOpacity="0.35"
          stroke="#6B584C"
          strokeOpacity="0.4"
          strokeWidth="1"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '44px 20px' }}
        />
        <motion.circle
          cx="52"
          cy="34"
          r="8.5"
          fill="#EFE8DF"
          stroke="#6B584C"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '52px 34px' }}
        />
        {/* Yellow Bourbon cherry */}
        <motion.circle
          cx="104"
          cy="33"
          r="10.5"
          fill="#D99B52"
          fillOpacity="0.7"
          stroke="#B57B34"
          strokeWidth="1.2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '104px 33px' }}
        />
        {/* Peak ripe red cherry with pulse */}
        <motion.circle
          cx="158"
          cy="32"
          r="20"
          stroke="#C25934"
          strokeWidth="1.2"
          animate={{ scale: [0.85, 1.25], opacity: [0.55, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '158px 32px' }}
        />
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.42, type: 'spring', stiffness: 360, damping: 18 }}
          style={{ transformOrigin: '158px 32px' }}
        >
          <circle cx="158" cy="32" r="14" fill="#C25934" />
          <path
            d="M158 22 C155 28, 161 36, 158 42"
            stroke="#F7F3EE"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </motion.g>
        {/* Roasted bean finale */}
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 360, damping: 20 }}
          style={{ transformOrigin: '208px 31px' }}
        >
          <ellipse
            cx="208"
            cy="31"
            rx="10"
            ry="13"
            transform="rotate(14 208 31)"
            fill="#3B2012"
          />
          <path
            d="M210 20 C206 27, 210 35, 206 42"
            stroke="#D99B52"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    ),
  },
  {
    number: '03.',
    title: 'Torra de Precisão',
    metric: 'Lotes de 12kg · Controle Térmico',
    description:
      'Desenvolvemos curvas individuais para cada variedade e processo pós-colheita. O resfriamento rápido preserva compostos voláteis florais, cítricos e de caramelo sem notas de queima.',
    diagram: (
      <svg
        viewBox="0 0 240 64"
        fill="none"
        className="w-full h-16"
        aria-hidden="true"
      >
        <motion.path
          d="M12 52 C48 52, 74 44, 110 26 C140 11, 178 14, 228 24"
          stroke="#231915"
          strokeWidth="1.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
        />
        <motion.line
          x1="158"
          y1="8"
          x2="158"
          y2="56"
          stroke="#C25934"
          strokeOpacity="0.5"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.55, duration: 0.35 }}
        />
        <motion.circle
          cx="158"
          cy="16"
          r="9"
          stroke="#C25934"
          strokeWidth="1"
          animate={{ scale: [0.6, 1.5], opacity: [0.65, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '158px 16px' }}
        />
        <motion.circle
          cx="158"
          cy="16"
          r="4"
          fill="#C25934"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            delay: 0.6,
            type: 'spring',
            stiffness: 400,
            damping: 20,
          }}
          style={{ transformOrigin: '158px 16px' }}
        />
        <motion.circle
          cx="228"
          cy="24"
          r="3.5"
          fill="#231915"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{
            delay: 0.85,
            type: 'spring',
            stiffness: 400,
            damping: 20,
          }}
          style={{ transformOrigin: '228px 24px' }}
        />
      </svg>
    ),
  },
];

export const TerroirProcess: React.FC = () => {
  return (
    <section
      id="origem"
      className="py-20 sm:py-28 bg-[#F7F3EE] border-t border-[#231915]/10"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C25934]">
              Terroir & Processo
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231915] leading-tight">
              A jornada silenciosa até o ponto ideal de torra
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#6B584C] leading-relaxed">
              Cada decisão na lavoura e no tambor da torrefação respeita o ritmo
              natural do Cerrado Mineiro, sem atalhos industriais.
            </p>
          </div>
        </motion.div>

        {/* Roastery Craft Editorial Visual */}
        <motion.figure
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="relative aspect-[16/9] max-h-[420px] w-full rounded-2xl overflow-hidden bg-[#1F1713] border border-[#231915]/12 mb-14 shadow-[0_22px_50px_-24px_rgba(35,25,21,0.35)]"
        >
          <CoffeeImage
            src="/src/assets/images/roastery_cooling_tray_1796872267364.jpg"
            alt="Grãos de café especial recém-torrados resfriando na bandeja de cobre e tambor artesanal de torrefação sob luz dourada da manhã"
            fallbackTitle="Torrefação Artesanal Aurora"
            fallbackSubtitle="Lotes de 12kg · Resfriamento rápido em bandeja de cobre"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1F1713]/85 via-[#1F1713]/20 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#F7F3EE]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#D99B52]">
                Torrefação de Pequenos Lotes · 12 kg
              </p>
              <p className="font-serif text-lg sm:text-2xl font-medium mt-1">
                Do tambor em ferro fundido à bandeja de cobre
              </p>
            </div>
            <p className="text-xs text-[#EFE8DF]/80 max-w-xs sm:text-right leading-relaxed">
              Resfriamento rápido em até 4 minutos preserva os açúcares
              caramelizados e óleos aromáticos de cada grão.
            </p>
          </figcaption>
        </motion.figure>

        {/* Animated Copper Horizon Thread above 3-Column Timeline */}
        <div className="relative">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
            className="h-[2px] w-full bg-gradient-to-r from-[#C25934] via-[#D99B52] to-[#231915]/20 origin-left"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3">
            {STAGES.map((stage, idx) => (
              <motion.article
                key={stage.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -3 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className={`group py-8 md:py-10 flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-[#EFE8DF]/35 ${
                  idx < STAGES.length - 1
                    ? 'border-b md:border-b-0 md:border-r border-[#231915]/12 md:pr-8'
                    : ''
                } ${idx > 0 ? 'md:pl-8' : ''}`}
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-3xl font-semibold text-[#C25934] tabular-nums group-hover:scale-105 transition-transform origin-left">
                      {stage.number}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B584C] tabular-nums">
                      {stage.metric}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-[#231915] group-hover:text-[#C25934] transition-colors">
                    {stage.title}
                  </h3>

                  <p className="text-sm text-[#6B584C] leading-relaxed">
                    {stage.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#231915]/8">
                  {stage.diagram}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
