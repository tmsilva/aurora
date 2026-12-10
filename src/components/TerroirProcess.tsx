import React from 'react';
import { motion } from 'motion/react';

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
          transition={{ delay: 0.45, type: 'spring', stiffness: 400, damping: 20 }}
          style={{ transformOrigin: '118px 22px' }}
        />
        {/* Beacon ring at 1.300m peak */}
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
          transition={{ delay: 0.7, type: 'spring', stiffness: 400, damping: 20 }}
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
        <motion.line
          x1="12"
          y1="32"
          x2="228"
          y2="32"
          stroke="#231915"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
        />
        <motion.circle
          cx="48"
          cy="32"
          r="10"
          fill="#EFE8DF"
          stroke="#231915"
          strokeOpacity="0.28"
          strokeWidth="1.2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '48px 32px' }}
        />
        <motion.circle
          cx="100"
          cy="32"
          r="12"
          fill="#D99B52"
          fillOpacity="0.55"
          stroke="#D99B52"
          strokeWidth="1.3"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.28, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '100px 32px' }}
        />
        {/* Ripening cherry halo pulse */}
        <motion.circle
          cx="160"
          cy="32"
          r="20"
          stroke="#C25934"
          strokeWidth="1.2"
          animate={{ scale: [0.85, 1.25], opacity: [0.55, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          style={{ transformOrigin: '160px 32px' }}
        />
        <motion.g
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.42, type: 'spring', stiffness: 360, damping: 18 }}
          style={{ transformOrigin: '160px 32px' }}
        >
          <circle cx="160" cy="32" r="15" fill="#C25934" />
          <path
            d="M160 22 C157 28, 163 36, 160 42"
            stroke="#F7F3EE"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.g>
        <motion.circle
          cx="212"
          cy="32"
          r="8"
          fill="#EFE8DF"
          stroke="#231915"
          strokeOpacity="0.2"
          strokeWidth="1.2"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 360, damping: 22 }}
          style={{ transformOrigin: '212px 32px' }}
        />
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
        {/* First-crack thermal spark */}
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
          transition={{ delay: 0.6, type: 'spring', stiffness: 400, damping: 20 }}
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
          transition={{ delay: 0.85, type: 'spring', stiffness: 400, damping: 20 }}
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
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-14 items-end"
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
